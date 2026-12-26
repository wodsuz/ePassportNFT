import assert from "node:assert/strict";
import { test } from "node:test";
import { checklists, checklistText, costLog } from "../lib/checklist.ts";
import { languages } from "../lib/language.ts";

test("both languages have the same checks", () => {
  const shape = (language: "en" | "tr") =>
    checklists[language].groups.map(({ items }) => items.length);
  assert.deepEqual(shape("tr"), shape("en"));
});

test("the text file holds every check with an empty box", () => {
  for (const language of languages) {
    const text = checklistText(language);
    for (const { heading, items } of checklists[language].groups) {
      assert.ok(text.includes(`\r\n${heading}\r\n`), heading);
      for (const item of items) assert.ok(text.includes(`\r\n[ ] ${item}\r\n`), item);
    }
  }
});

test("the cost log opens with full columns in both languages", () => {
  const rows = (language: "en" | "tr", separator: string) =>
    costLog(language)
      .slice(1)
      .trimEnd()
      .split("\r\n")
      .map((row) => row.slice(1, -1).split(`"${separator}"`));

  const [columns, example] = rows("en", ",");
  assert.equal(columns.length, example.length);
  assert.deepEqual(example.slice(4, 8), ["0.05", "0.0015", "0.0515", "0.055676"]);

  const [turkishColumns, turkishExample] = rows("tr", ";");
  assert.equal(turkishColumns.length, columns.length);
  assert.equal(turkishExample.length, columns.length);
  assert.equal(turkishExample[6], "0,0515");
});
