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

test("the IndexNow key is shown at its own address once it is set", async () => {
  const request = () => new Request("https://example.com/abcd1234.txt");
  const without = await worker.fetch(request(), env);
  assert.equal(await without.text(), "page");

  const withKey = { ...env, INDEXNOW_KEY: "abcd1234" };
  const shown = await worker.fetch(request(), withKey);
  assert.equal(await shown.text(), "abcd1234");
  const other = await worker.fetch(new Request("https://example.com/"), withKey);
  assert.equal(await other.text(), "page");
});

test("the live number of members comes from Discord", async (t) => {
  const fetched = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ approximate_member_count: 42 })
  );
  const response = await worker.fetch(
    new Request("https://example.com/numbers"),
    env
  );
  assert.deepEqual(await response.json(), { members: 42 });
  assert.match(response.headers.get("cache-control")!, /max-age=3600/);
  assert.match(
    String(fetched.mock.calls[0].arguments.at(0)),
    /^https:\/\/discord\.com\/api\/v10\/invites\/\w+\?with_counts=true$/
  );
});

test("without an answer of Discord there is no number", async (t) => {
  t.mock.method(console, "log", () => {});
  const answers = [
    async () => new Response("", { status: 404 }),
    async () => new Response("not json"),
    async () => Response.json({ approximate_member_count: "42" }),
    async () => {
      throw new Error("offline");
    },
  ];
  for (const answer of answers) {
    t.mock.method(globalThis, "fetch", answer);
    const response = await worker.fetch(
      new Request("https://example.com/numbers"),
      env
    );
    assert.deepEqual(await response.json(), { members: null });
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
});

test("each printed QR code is counted and leads to its page", async (t) => {
  const log = t.mock.method(console, "log", () => {});
  const expected = {
    "/card": "/?utm_source=card&utm_medium=print",
    "/tr/card": "/tr?utm_source=card&utm_medium=print",
    "/flyer": "/nft-checklist?utm_source=flyer&utm_medium=print",
    "/tr/flyer": "/tr/nft-checklist?utm_source=flyer&utm_medium=print",
    "/sticker": "/?utm_source=sticker&utm_medium=print",
  };
  for (const [path, location] of Object.entries(expected)) {
    const response = await worker.fetch(
      new Request(`https://example.com${path}`),
      env
    );
    assert.equal(response.status, 302);
    assert.equal(response.headers.get("location"), location);
  }
  assert.deepEqual(
    log.mock.calls.map((call) => call.arguments),
    ["card", "card", "flyer", "flyer", "sticker"].map((name) => ["print-visit", name])
  );
  const other = await worker.fetch(new Request("https://example.com/cards"), env);
  assert.equal(await other.text(), "page");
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
