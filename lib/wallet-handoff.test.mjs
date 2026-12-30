import assert from "node:assert/strict";
import test from "node:test";
import { createHmac } from "node:crypto";
import { buildSignedWalletUrl, formatMinorUnits } from "./wallet-handoff.ts";

const secret = "s".repeat(32);
const base = {
  baseUrl: "https://wallet.example.test/wallet/",
  projectId: "daramadsazan-space",
  orderId: "order_123456",
  amountMinor: 125099,
  currency: "EUR",
  secret,
  nowSeconds: 1798600000,
  ttlSeconds: 300
};

test("formats minor units without floating point rounding", () => {
  assert.equal(formatMinorUnits(125099, "EUR"), "1250.99");
  assert.equal(formatMinorUnits(1250, "IRR"), "1250");
});

test("creates a signed HTTPS handoff with only the required invoice fields", () => {
  const url = new URL(buildSignedWalletUrl(base));
  assert.equal(url.origin, "https://wallet.example.test");
  assert.equal(url.pathname, "/wallet/");
  assert.equal(url.searchParams.get("project"), base.projectId);
  assert.equal(url.searchParams.get("order"), base.orderId);
  assert.equal(url.searchParams.get("amount"), "1250.99");
  assert.equal(url.searchParams.get("currency"), "EUR");
  assert.equal(url.searchParams.get("exp"), String(base.nowSeconds + 300));
  const payload = [base.projectId, base.orderId, "1250.99", "EUR", String(base.nowSeconds + 300)].join("|");
  assert.equal(url.searchParams.get("sig"), createHmac("sha256", secret).update(payload).digest("hex"));
  assert.equal([...url.searchParams.keys()].length, 6);
});

test("rejects non-HTTPS or wrong wallet paths", () => {
  assert.throws(() => buildSignedWalletUrl({ ...base, baseUrl: "http://wallet.example.test/wallet/" }));
  assert.throws(() => buildSignedWalletUrl({ ...base, baseUrl: "https://wallet.example.test/" }));
});

test("rejects weak secrets, invalid amount, currency, and expiry", () => {
  assert.throws(() => buildSignedWalletUrl({ ...base, secret: "short" }));
  assert.throws(() => buildSignedWalletUrl({ ...base, amountMinor: 0 }));
  assert.throws(() => buildSignedWalletUrl({ ...base, currency: "USDT" }));
  assert.throws(() => buildSignedWalletUrl({ ...base, ttlSeconds: 601 }));
  assert.throws(() => buildSignedWalletUrl({ ...base, amountMinor: Number.MAX_SAFE_INTEGER }));
});
