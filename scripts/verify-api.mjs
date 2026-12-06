import assert from "node:assert/strict";
import { Readable } from "node:stream";
import handler from "../.server-check/api/enquiry.js";

// Run the compiled API in real Node ESM, outside Vite/Vitest resolution.
// Invalid contact data must return before SMTP; this check never sends email.
const request = Readable.from([]);
request.method = "POST";
request.headers = {
  origin: "https://kayson-wheels-india.vercel.app",
  "content-type": "application/json",
};
request.body = {
  route: "dealer",
  product: "all",
  source: "",
  name: "Build Test",
  business: "Build Test",
  email: "invalid",
  phone: "",
  city: "",
  message: "Build validation only. No email is sent.",
  website: "",
};
let body;
const response = {
  statusCode: 200,
  setHeader() {},
  end(value) {
    body = JSON.parse(value);
  },
};
await handler(request, response);
assert.equal(response.statusCode, 400);
assert.ok(body.errors.email);
console.log(
  "Verified compiled enquiry API starts in Node ESM and rejects invalid contact data without sending mail.",
);
