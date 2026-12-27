import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fakeBrowser } from "./browser.ts";

const ID = "01234567-89ab-cdef-0123-456789abcdef";
const handlers = { onReady: () => {}, onError: () => {} };

const load = (id: string) => {
  process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID = id;
  return import(`../lib/chat.ts?${id}`);
};

test("without a valid ID there is no chat", async () => {
  for (const id of ["", "not-an-id"]) {
    const { scripts } = fakeBrowser();
    const { chatEnabled, openChat } = await load(id);
    assert.ok(!chatEnabled);
    openChat("en", handlers);
    assert.equal(scripts.length, 0);
  }
});

test("the chat loads only when it is opened, in the language of the page", async () => {
  const { window, scripts } = fakeBrowser();
  const { chatEnabled, openChat } = await load(ID);
  assert.ok(chatEnabled);
  assert.equal(scripts.length, 0);

  openChat("tr", handlers);
  assert.deepEqual(scripts.map(({ src }) => src), ["https://client.crisp.chat/l.js"]);
  assert.equal(window.CRISP_WEBSITE_ID, ID);
  assert.equal(window.CRISP_RUNTIME_CONFIG.locale, "tr");
  assert.deepEqual(window.$crisp.at(-1), ["do", "chat:open"]);
});

test("the security policy lists the chat", () => {
  const headers = readFileSync(new URL("../public/_headers", import.meta.url), "utf8");
  for (const directive of ["script-src", "style-src", "font-src", "connect-src"]) {
    assert.match(headers, new RegExp(`${directive} [^;]*https://client\\.crisp\\.chat`));
  }
});
