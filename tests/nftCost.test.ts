import assert from "node:assert/strict";
import { test } from "node:test";
import { exampleCosts, nftCost, readNumber } from "../lib/nftCost.ts";

const near = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} is not ${expected}`);

test("the network fee is added to the price", () => {
  const cost = nftCost({ ...exampleCosts, price: "1", gas: "100000", gasPrice: "20" })!;
  near(cost.networkFee, 0.002);
  near(cost.total, 1.002);
});

test("a sale at the break-even price returns the full cost", () => {
  const cost = nftCost(exampleCosts)!;
  near(cost.breakEven * (1 - 0.025 - 0.05), cost.total);
  near(cost.breakEven - cost.saleFees, cost.total);
});

test("without fees the break-even price is the cost", () => {
  const cost = nftCost({ ...exampleCosts, marketplaceFee: "0", royalty: "0" })!;
  near(cost.breakEven, cost.total);
});

test("wrong or missing numbers give no result", () => {
  for (const price of ["", " ", "abc", "-1", "1.2.3", "Infinity"]) {
    assert.equal(nftCost({ ...exampleCosts, price }), null, price);
  }
  assert.equal(nftCost({ ...exampleCosts, marketplaceFee: "60", royalty: "40" }), null);
});

test("a decimal comma is understood", () => {
  assert.equal(readNumber(" 0,05 "), 0.05);
});
