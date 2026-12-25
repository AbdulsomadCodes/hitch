import { RATES, type Currency } from "./homeData";

export const FEE = 0.5;
export const RATE_SECONDS = 30;
// TEMPORARY: simulated rate movement until live rates are connected.
export const RATE_DROP = 0.01;

// Rate symbols follow the designs (US$ for dollars in rate lines).
export const RATE_SYMBOL: Record<Currency, string> = { NGN: "₦", USD: "US$", GBP: "£" };

export function baseRate(from: Currency, to: Currency) {
  return RATES[from] / RATES[to];
}

export function formatRate(from: Currency, to: Currency, rate: number) {
  return `${RATE_SYMBOL[from]}1 = ${RATE_SYMBOL[to]}${rate.toFixed(2)}`;
}