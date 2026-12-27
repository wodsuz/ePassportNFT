import assert from "node:assert/strict";
import { test } from "node:test";
import { languages } from "../lib/language.ts";
import { printNames, printPath } from "../lib/print.ts";
import { printDrawing } from "../lib/printDrawings.ts";
import { correction, formatBits, qrCode } from "../lib/qrCode.ts";
import { absoluteUrl } from "../lib/site.ts";

// A small reader that shares no code with lib/qrCode.ts.
const powers = [1];
for (let i = 1; i < 255; i++) {
  const next = powers[i - 1] * 2;
  powers.push(next > 255 ? next ^ 0x11d : next);
}
const times = (a: number, b: number) =>
  a && b ? powers[(powers.indexOf(a) + powers.indexOf(b)) % 255] : 0;

const masks = [
  "(r + c) % 2",
  "r % 2",
  "c % 3",
  "(r + c) % 3",
  "((r >> 1) + Math.floor(c / 3)) % 2",
  "(r * c) % 2 + (r * c) % 3",
  "((r * c) % 2 + (r * c) % 3) % 2",
  "((r + c) % 2 + (r * c) % 3) % 2",
].map((rule) => new Function("r", "c", `return (${rule}) === 0`));

const fixed = (r: number, c: number) =>
  (r < 9 && (c < 9 || c > 24)) ||
  (r > 24 && c < 9) ||
  r === 6 ||
  c === 6 ||
  (Math.abs(r - 26) < 3 && Math.abs(c - 26) < 3);

const readCode = (grid: boolean[][]) => {
  assert.equal(grid.length, 33);
  const row8 = [0, 1, 2, 3, 4, 5, 7, 8].map((c) => grid[8][c]);
  const column8 = [7, 5, 4, 3, 2, 1, 0].map((r) => grid[r][8]);
  const format = parseInt([...row8, ...column8].map(Number).join(""), 2);
  const mask = masks.findIndex((_, number) => formatBits(number) === format);
  assert.ok(mask >= 0, "unknown format");

  let bits = "";
  let upwards = true;
  for (const right of [32, 30, 28, 26, 24, 22, 20, 18, 16, 14, 12, 10, 8, 5, 3, 1]) {
    for (let i = 0; i < 33; i++) {
      const r = upwards ? 32 - i : i;
      for (const c of [right, right - 1]) {
        if (!fixed(r, c)) bits += Number(grid[r][c] !== masks[mask](r, c));
      }
    }
    upwards = !upwards;
  }
  assert.equal(bits.length, 807);

  const bytes = bits.match(/.{8}/g)!.map((byte) => parseInt(byte, 2));
  const blocks = [0, 1].map((block) => bytes.filter((_, i) => i % 2 === block));
  for (const block of blocks) {
    assert.equal(block.length, 50);
    for (let power = 0; power < 18; power++) {
      const sum = block.reduce((total, byte) => times(total, powers[power]) ^ byte, 0);
      assert.equal(sum, 0, "damaged");
    }
  }
  const data = blocks
    .flatMap((block) => block.slice(0, 32))
    .map((byte) => byte.toString(2).padStart(8, "0"))
    .join("");
  assert.equal(data.slice(0, 4), "0100");
  const length = parseInt(data.slice(4, 12), 2);
  const text = data.slice(12, 12 + length * 8).match(/.{8}/g)!;
  return String.fromCharCode(...text.map((byte) => parseInt(byte, 2)));
};

test("the repair bytes match a published example", () => {
  // "HELLO WORLD" as version 1 with error correction M.
  const data = [32, 91, 11, 120, 209, 114, 220, 77, 67, 64, 236, 17, 236, 17, 236, 17];
  assert.deepEqual(correction(data, 10), [196, 35, 39, 119, 235, 215, 231, 226, 93, 23]);
});

test("the format bits match the table of the standard", () => {
  assert.equal(formatBits(0).toString(2), "101010000010010");
  assert.equal(formatBits(5).toString(2), "100000011001110");
});

test("every printed code reads back as its own address of this site", () => {
  const seen = new Set<string>();
  for (const language of languages) {
    for (const name of printNames) {
      const address = absoluteUrl(printPath(name, language));
      assert.equal(readCode(qrCode(address)), address);
      seen.add(address);
    }
  }
  assert.equal(seen.size, languages.length * printNames.length);
});

test("the drawings hold the right code and keep their texts on the paper", () => {
  for (const language of languages) {
    for (const name of printNames) {
      const svg = printDrawing(name, language);
      const [, width, height] = svg.match(/viewBox="0 0 (\d+) (\d+)"/)!.map(Number);
      const address = absoluteUrl(printPath(name, language));

      const path = svg.match(/<path transform="translate\((\S+) \S+\) scale\((\S+)\)".* d="(.*?)"/)!;
      const [left, scale] = [Number(path[1]), Number(path[2])];
      const grid = Array.from({ length: 33 }, () => new Array(33).fill(false));
      for (const [, c, r] of path[3].matchAll(/M(\d+) (\d+)h/g)) grid[+r][+c] = true;
      assert.equal(readCode(grid), address);
      // A phone needs an empty edge of four squares next to the code.
      assert.ok(left >= 4 * scale && left + 37 * scale <= width, `${name}: edge`);

      const texts = Array.from(
        svg.matchAll(/<text x="(\S+)" y="(\S+)" font-size="(\S+)"(.*?)>(.*?)<\/text>/g)
      );
      assert.ok(texts.length >= 2);
      for (const [, x, y, size, extra, content] of texts) {
        // A letter is about 0.55 of the font size wide.
        const length = content.length * 0.55 * Number(size);
        const end = Number(x) + (extra.includes("middle") ? length / 2 : length);
        assert.ok(end <= width - 2 && Number(y) <= height - 2, `${name}: ${content}`);
      }
    }
  }
});

test("an address that does not fit is refused", () => {
  assert.throws(() => qrCode("x".repeat(63)), /Too long/);
  assert.equal(readCode(qrCode("x".repeat(62))), "x".repeat(62));
});
