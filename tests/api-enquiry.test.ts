import { Readable } from "node:stream";
import type { ServerResponse } from "node:http";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { emptyDraft } from "../src/enquiry";

const { sendMail, createTransport } = vi.hoisted(() => {
  const sendMail = vi.fn();
  return { sendMail, createTransport: vi.fn(() => ({ sendMail })) };
});
vi.mock("nodemailer", () => ({ default: { createTransport } }));
import handler from "../api/enquiry";

const valid = {
  ...emptyDraft,
  name: "Demo Buyer",
  business: "Demo Parts",
  email: "buyer@example.com",
  message: "Please discuss a wholesale chain supply enquiry.",
  website: "",
};
let requestId = 0;
async function submit(
  body: unknown = valid,
  options: {
    method?: string;
    origin?: string;
    contentType?: string;
    ip?: string;
    contentLength?: string;
    raw?: string;
  } = {},
) {
  const request = Readable.from(
    options.raw === undefined ? [] : [options.raw],
  ) as Parameters<typeof handler>[0];
  request.method = options.method ?? "POST";
  request.headers = {
    origin: options.origin ?? "https://kayson-wheels-india.vercel.app",
    "content-type": options.contentType ?? "application/json",
    "x-forwarded-for": options.ip ?? `test-${requestId++}`,
    ...(options.contentLength
      ? { "content-length": options.contentLength }
      : {}),
  };
  if (options.raw === undefined) request.body = body;
  const headers = new Map<string, unknown>();
  let result = "";
  const response = {
    statusCode: 200,
    setHeader(key: string, value: unknown) {
      headers.set(key, value);
    },
    end(value: string) {
      result = value;
    },
  };
  await handler(request, response as unknown as ServerResponse);
  return { status: response.statusCode, body: JSON.parse(result), headers };
}

describe("enquiry delivery boundary", () => {
  beforeEach(() => {
    vi.stubEnv("GMAIL_APP_PASSWORD", "test-app-password");
    vi.stubEnv("SMTP_USER", "kaysoncycles@gmail.com");
    vi.clearAllMocks();
    sendMail.mockResolvedValue({ accepted: ["kaysoncycles@gmail.com"] });
  });
  afterEach(() => vi.unstubAllEnvs());

  it("sends only to Kayson with a fixed sender, visitor Reply-To and selected product context", async () => {
    const result = await submit({
      ...valid,
      product: "motorcycle-chains",
      source: "exhibition",
      to: "attacker@example.com",
    });
    expect(result.status).toBe(200);
    expect(result.body).toEqual({ ok: true });
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "kaysoncycles@gmail.com",
        replyTo: valid.email,
        from: {
          name: "Kayson Wheels India",
          address: "kaysoncycles@gmail.com",
        },
        text: expect.stringContaining("Product interest: Chains"),
      }),
    );
    expect(sendMail.mock.calls[0][0].text).toContain(
      "February exhibition conversation",
    );
    expect(result.headers.get("Cache-Control")).toBe("no-store");
  });
  it("returns unavailable when SMTP is unconfigured and never claims success", async () => {
    vi.stubEnv("GMAIL_APP_PASSWORD", "");
    const result = await submit();
    expect(result.status).toBe(503);
    expect(result.body.ok).toBeUndefined();
    expect(createTransport).not.toHaveBeenCalled();
  });
  it("validates contacts, product/type choices, field types and payload size before sending", async () => {
    expect(
      (await submit({ ...valid, email: "bad\r\nBcc: attacker@example.com" }))
        .status,
    ).toBe(400);
    expect((await submit({ ...valid, product: "unknown" })).status).toBe(400);
    expect((await submit({ ...valid, route: "unknown" })).status).toBe(400);
    expect((await submit({ ...valid, name: {} })).status).toBe(400);
    expect((await submit({ ...valid, message: "x".repeat(4001) })).status).toBe(
      400,
    );
    expect((await submit(valid, { contentLength: "20000" })).status).toBe(413);
    expect(sendMail).not.toHaveBeenCalled();
  });
  it("rejects cross-site posts, honeypots, unsupported methods and malformed JSON", async () => {
    expect(
      (await submit(valid, { origin: "https://other.example" })).status,
    ).toBe(403);
    expect((await submit({ ...valid, website: "spam.example" })).status).toBe(
      400,
    );
    expect((await submit(valid, { method: "GET" })).status).toBe(405);
    expect((await submit(valid, { contentType: "text/plain" })).status).toBe(
      415,
    );
    expect((await submit(undefined, { raw: "{" })).status).toBe(400);
    expect(sendMail).not.toHaveBeenCalled();
  });
  it("limits repeat submissions from the same address within a warm instance", async () => {
    for (let count = 0; count < 5; count++)
      expect((await submit(valid, { ip: "repeat-test" })).status).toBe(200);
    const result = await submit(valid, { ip: "repeat-test" });
    expect(result.status).toBe(429);
    expect(sendMail).toHaveBeenCalledTimes(5);
  });
  it("handles SMTP failure without leaking credentials or provider diagnostics", async () => {
    sendMail.mockRejectedValue(new Error("private-provider-diagnostic"));
    const result = await submit();
    expect(result.status).toBe(503);
    expect(JSON.stringify(result.body)).not.toContain(
      "private-provider-diagnostic",
    );
    expect(result.body.ok).toBeUndefined();
  });
  it("does not report success if the SMTP server accepts no recipients", async () => {
    sendMail.mockResolvedValue({
      accepted: [],
      rejected: ["kaysoncycles@gmail.com"],
    });
    expect((await submit()).status).toBe(503);
  });
});
