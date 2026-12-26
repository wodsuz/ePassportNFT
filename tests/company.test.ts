import assert from "node:assert/strict";
import { test } from "node:test";

const load = async (name?: string, address?: string) => {
  delete process.env.NEXT_PUBLIC_COMPANY_NAME;
  delete process.env.NEXT_PUBLIC_COMPANY_ADDRESS;
  if (name) process.env.NEXT_PUBLIC_COMPANY_NAME = name;
  if (address) process.env.NEXT_PUBLIC_COMPANY_ADDRESS = address;
  const settings = await import(
    `../lib/company.ts?${name ?? ""}|${address ?? ""}`
  );
  return settings.companyEnabled as boolean;
};

test("company details need a name and an address", async () => {
  assert.equal(await load(), false);
  assert.equal(await load("Name"), false);
  assert.equal(await load(undefined, "Address"), false);
  assert.equal(await load("Name", "Address"), true);
});
