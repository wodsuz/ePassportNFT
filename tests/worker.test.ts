import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "../worker/index.ts";

const env = { ASSETS: { fetch: async () => new Response("page") } };

test("http is redirected to the same https address", async () => {
  const response = await worker.fetch(
    new Request("http://example.com/privacy?utm_source=x"),
    env
  );
  assert.equal(response.status, 301);
  assert.equal(
    response.headers.get("location"),
    "https://example.com/privacy?utm_source=x"
  );
});

test("https and local pages are served", async () => {
  for (const url of ["https://example.com/", "http://localhost:8787/"]) {
    const response = await worker.fetch(new Request(url), env);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "page");
  }
});

test("policy reports are accepted by POST only", async (t) => {
  const log = t.mock.method(console, "log", () => {});
  const url = "https://example.com/csp-report";

  const posted = await worker.fetch(
    new Request(url, { method: "POST", body: "x".repeat(10000) }),
    env
  );
  assert.equal(posted.status, 204);
  assert.equal(log.mock.calls[0].arguments[1].length, 4000);

  const read = await worker.fetch(new Request(url), env);
  assert.equal(read.status, 405);
});
