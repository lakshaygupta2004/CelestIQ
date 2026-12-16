import test from "node:test";
import assert from "node:assert/strict";
import { createChatHandler } from "../api/chat.js";

const env = { GEMINI_API_KEY: "test-only", GEMINI_MODEL: "test-model" };
const invoke = async (handler, body, overrides = {}) => {
  const result = { headers: {} };
  const res = {
    setHeader(name, value) { result.headers[name] = value; },
    status(code) { result.status = code; return this; },
    json(value) { result.body = value; return this; },
  };
  await handler({ method: "POST", body, headers: {}, ...overrides }, res);
  return result;
};

test("invalid input and missing configuration fail closed", async () => {
  const handler = createChatHandler({ env: {} });
  assert.equal((await invoke(handler, {})).status, 400);
  assert.equal((await invoke(handler, { prompt: "x".repeat(4001) })).status, 400);
  assert.equal((await invoke(handler, { prompt: "hello" })).status, 503);
  assert.equal((await invoke(handler, { prompt: "hi" }, { method: "GET" })).status, 405);
  assert.equal((await invoke(handler, { prompt: "hi" }, { headers: { "sec-fetch-site": "cross-site" } })).status, 403);
});
test("provider key stays server-side and response contains only text", async () => {
  const handler = createChatHandler({ env, fetchImpl: async (url, options) => {
    assert.match(url, /test-model:generateContent$/);
    assert.equal(options.headers["x-goog-api-key"], "test-only");
    return { ok: true, json: async () => ({ candidates: [{ content: { parts: [{ text: "Hello" }] } }] }) };
  }});
  const response = await invoke(handler, { prompt: "hello" });
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { text: "Hello" });
  assert.equal(response.headers["Cache-Control"], "no-store");
});
test("upstream failures and rate limits do not expose provider secrets", async () => {
  const handler = createChatHandler({ env, fetchImpl: async () => ({ ok: false, status: 403 }) });
  const response = await invoke(handler, { prompt: "hello" });
  assert.equal(response.status, 502);
  assert.doesNotMatch(JSON.stringify(response.body), /test-only/);
  for (let i = 0; i < 9; i++) await invoke(handler, { prompt: "hello" });
  assert.equal((await invoke(handler, { prompt: "hello" })).status, 429);
});
