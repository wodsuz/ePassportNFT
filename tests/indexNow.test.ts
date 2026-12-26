import assert from "node:assert/strict";
import { test } from "node:test";
import {
  changedUrls,
  fingerprint,
  indexNowMessage,
  isKey,
} from "../lib/indexNow.ts";
import { siteUrl } from "../lib/site.ts";

const page = (text: string, script: string) =>
  `<html><head><title>T</title><script src="/${script}.js"></script></head><body><p>${text}</p><script>${script}</script></body></html>`;

test("only a change of the text counts as a change", () => {
  assert.equal(fingerprint(page("a", "1")), fingerprint(page("a", "2")));
  assert.notEqual(fingerprint(page("a", "1")), fingerprint(page("b", "1")));
});

test("new, changed and removed pages are sent, others are not", () => {
  assert.deepEqual(
    changedUrls(
      { same: "1", changed: "1", gone: "1" },
      { same: "1", changed: "2", added: "1" }
    ),
    ["changed", "gone", "added"]
  );
});

test("the message names this site and the place of the key", () => {
  const message = indexNowMessage("abcd1234", [`${siteUrl}/help`]);
  assert.equal(message.host, new URL(siteUrl).host);
  assert.equal(message.keyLocation, `${siteUrl}/abcd1234.txt`);
});

test("a key that search engines would refuse is not used", () => {
  assert.ok(isKey("abcd1234"));
  for (const key of [undefined, "", "short", "with space 123", "a/b/c/d/e"]) {
    assert.ok(!isKey(key), key);
  }
});
