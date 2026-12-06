import type { IncomingMessage, ServerResponse } from "node:http";
import { createHash, randomUUID } from "node:crypto";
import nodemailer from "nodemailer";
import { company, products } from "../src/data.js";
import {
  emptyDraft,
  enquiryText,
  routeLabels,
  routes,
  validateEnquiry,
} from "../src/enquiry.js";
import type { EnquiryDraft, EnquiryRoute } from "../src/enquiry.js";

type Request = IncomingMessage & { body?: unknown };
const maxBytes = 16_384;
const unavailable =
  "We couldn’t send your enquiry. Please email our team directly or call us.";
const attempts = new Map<string, { count: number; expires: number }>();
const salt = randomUUID();

class RequestError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

async function readBody(req: Request) {
  if (Number(req.headers["content-length"]) > maxBytes)
    throw new RequestError(413, "Your enquiry is too long. Please shorten it.");
  if (!req.headers["content-type"]?.startsWith("application/json"))
    throw new RequestError(415, "Please submit the enquiry using this form.");
  let body = req.body;
  if (body === undefined) {
    let size = 0;
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      size += buffer.length;
      if (size > maxBytes)
        throw new RequestError(
          413,
          "Your enquiry is too long. Please shorten it.",
        );
      chunks.push(buffer);
    }
    body = Buffer.concat(chunks).toString("utf8");
  }
  if (
    Buffer.byteLength(typeof body === "string" ? body : JSON.stringify(body)) >
    maxBytes
  )
    throw new RequestError(413, "Your enquiry is too long. Please shorten it.");
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      throw new RequestError(400, "Please check your enquiry and try again.");
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new RequestError(400, "Please check your enquiry and try again.");
  return body as Record<string, unknown>;
}

export default async function handler(req: Request, res: ServerResponse) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex");
  const reply = (status: number, body: Record<string, unknown>) => {
    res.statusCode = status;
    res.end(JSON.stringify(body));
  };
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    reply(405, { error: "Use the enquiry form to submit a request." });
    return;
  }
  try {
    const allowedOrigins = new Set([
      "https://kayson-wheels-india.vercel.app",
      ...(process.env.SITE_URL ? [new URL(process.env.SITE_URL).origin] : []),
      ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ]);
    const origin = req.headers.origin;
    const local =
      process.env.NODE_ENV === "development" &&
      origin &&
      /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(origin);
    if (!origin || (!allowedOrigins.has(origin) && !local))
      throw new RequestError(
        403,
        "Please submit the enquiry from our website.",
      );
    const body = await readBody(req);
    if (body.website)
      throw new RequestError(400, "Please check your enquiry and try again.");
    if (
      !routes.includes(body.route as EnquiryRoute) ||
      (body.product !== "all" &&
        !products.some((product) => product.id === body.product))
    )
      throw new RequestError(
        400,
        "Choose an enquiry type and product from the form.",
      );
    const draft = { ...emptyDraft };
    for (const key of Object.keys(emptyDraft) as (keyof EnquiryDraft)[]) {
      const value = body[key];
      if (
        typeof value !== "string" ||
        value.length > (key === "message" ? 4000 : 200) ||
        Array.from(value).some((character) => {
          const code = character.charCodeAt(0);
          return code < 32 && code !== 9 && code !== 10 && code !== 13;
        })
      )
        throw new RequestError(
          400,
          "Please check your enquiry fields and message length.",
        );
      Object.assign(draft, { [key]: value.trim() });
    }
    draft.source = draft.source === "exhibition" ? "exhibition" : "";
    const errors = validateEnquiry(draft);
    if (Object.keys(errors).length) {
      reply(400, { error: "Please check the highlighted fields.", errors });
      return;
    }

    // Best-effort protection per warm function instance; not a distributed quota.
    const now = Date.now();
    for (const [key, entry] of attempts)
      if (entry.expires <= now) attempts.delete(key);
    const ip = String(
      req.headers["x-forwarded-for"] ?? req.socket.remoteAddress ?? "unknown",
    ).split(",")[0];
    const key = createHash("sha256")
      .update(salt + ip)
      .digest("hex");
    const entry = attempts.get(key) ?? {
      count: 0,
      expires: now + 10 * 60 * 1000,
    };
    if (entry.count >= 5 || (!attempts.has(key) && attempts.size >= 1000)) {
      res.setHeader("Retry-After", "600");
      throw new RequestError(
        429,
        "Too many requests. Please try later or contact us directly.",
      );
    }
    entry.count += 1;
    attempts.set(key, entry);

    const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
    if (!password) {
      reply(503, { error: unavailable });
      return;
    }
    const user = process.env.SMTP_USER || company.email;
    const transport = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
      auth: { user, pass: password },
    });
    const result = await transport.sendMail({
      from: { name: "Kayson Wheels India", address: user },
      to: company.email,
      replyTo: draft.email,
      subject: `K-TECH ${routeLabels[draft.route]} enquiry`,
      text: enquiryText(draft),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (!result.accepted?.length) throw new Error("Email not accepted");
    reply(200, { ok: true });
  } catch (error) {
    // Never log the enquiry, credentials or provider response containing personal data.
    if (error instanceof RequestError)
      reply(error.status, { error: error.message });
    else reply(503, { error: unavailable });
  }
}
