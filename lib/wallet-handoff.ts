import { createHmac } from "node:crypto";

export type WalletHandoffInput = {
  baseUrl: string;
  projectId: string;
  orderId: string;
  amountMinor: number;
  currency: string;
  secret: string;
  nowSeconds?: number;
  ttlSeconds?: number;
};

export function formatMinorUnits(amountMinor: number, currency: string): string {
  if (!Number.isSafeInteger(amountMinor) || amountMinor <= 0) {
    throw new TypeError("amountMinor must be a positive safe integer");
  }
  const decimals = currency === "IRR" ? 0 : 2;
  const value = BigInt(amountMinor);
  const divisor = BigInt(10) ** BigInt(decimals);
  const whole = value / divisor;
  if (decimals === 0) return whole.toString();
  const fraction = (value % divisor).toString().padStart(decimals, "0");
  return whole.toString() + "." + fraction;
}

export function buildSignedWalletUrl(input: WalletHandoffInput): string {
  const {
    baseUrl, projectId, orderId, amountMinor, currency, secret,
    nowSeconds = Math.floor(Date.now() / 1000), ttlSeconds = 300
  } = input;

  if (typeof secret !== "string" || Buffer.byteLength(secret, "utf8") < 32) {
    throw new TypeError("A server-side project secret of at least 32 bytes is required");
  }
  if (!/^[A-Za-z0-9_-]{2,40}$/.test(projectId)) {
    throw new TypeError("Invalid project ID");
  }
  if (!/^[A-Za-z0-9_.:-]{1,80}$/.test(orderId)) {
    throw new TypeError("Invalid order ID");
  }
  if (!/^[A-Z]{3}$/.test(currency)) {
    throw new TypeError("Currency must be a three-letter ISO code");
  }
  if (!Number.isInteger(nowSeconds) || !Number.isInteger(ttlSeconds) || ttlSeconds < 60 || ttlSeconds > 600) {
    throw new TypeError("Invalid handoff expiry");
  }

  const target = new URL(baseUrl);
  if (
    target.protocol !== "https:" ||
    target.pathname !== "/wallet/" ||
    target.search !== "" ||
    target.hash !== "" ||
    target.username !== "" ||
    target.password !== ""
  ) {
    throw new TypeError("Wallet hub URL must be an HTTPS /wallet/ endpoint");
  }

  const amount = formatMinorUnits(amountMinor, currency);
  if (!/^(0|[1-9][0-9]{0,8})([.][0-9]{1,2})?$/.test(amount)) {
    throw new TypeError("Amount exceeds the central wallet's supported precision or range");
  }
  const expires = String(nowSeconds + ttlSeconds);
  const payload = [projectId, orderId, amount, currency, expires].join("|");
  const signature = createHmac("sha256", secret).update(payload, "utf8").digest("hex");

  target.searchParams.set("project", projectId);
  target.searchParams.set("order", orderId);
  target.searchParams.set("amount", amount);
  target.searchParams.set("currency", currency);
  target.searchParams.set("exp", expires);
  target.searchParams.set("sig", signature);
  return target.toString();
}
