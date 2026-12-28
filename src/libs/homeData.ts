export type Currency = "NGN" | "USD" | "GBP";

export type Wallet = {
  currency: Currency;
  balance: number;
  last4: string;
  label: string;
};

// Mock rates: naira per 1 unit of each currency. Replace with live rates.
export const RATES: Record<Currency, number> = { NGN: 1, USD: 1550, GBP: 1984 };

export const SYMBOLS: Record<Currency, string> = { NGN: "₦", USD: "$", GBP: "£" };

export const wallets: Wallet[] = [
  { currency: "NGN", balance: 658200, last4: "4412", label: "Nigerian Naira" },
  { currency: "USD", balance: 4820, last4: "6789", label: "US Dollar" },
  { currency: "GBP", balance: 3180.5, last4: "2210", label: "British Pound" },
];

export function toNaira(wallet: Wallet) {
  return wallet.balance * RATES[wallet.currency];
}

export function formatMoney(value: number, currency: Currency, decimals = 2) {
  const formatted = value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${SYMBOLS[currency]}${formatted}`;
}

export type Contact = {
  id: string;
  name: string;
  initials: string;
  bg: string;
  text: string;
};

export const contacts: Contact[] = [
  { id: "tunde", name: "Tunde", initials: "TA", bg: "#B5F93E", text: "#030805" },
  { id: "chioma", name: "Chioma", initials: "CE", bg: "#38BDF8", text: "#FFFFFF" },
  { id: "emeka", name: "Emeka", initials: "EO", bg: "#EDE9FE", text: "#6D28D9" },
  { id: "fatima", name: "Fatima", initials: "FA", bg: "#FFE4DC", text: "#C2410C" },
];

export type Activity = {
  id: string;
  name: string;
  initials: string;
  bg: string;
  text: string;
  subtitle: string;
  amount: string;
  tone: "in" | "out" | "neutral";
  note: string;
};

export const recentActivity: Activity[] = [
  {
    id: "tunde",
    name: "Tunde Salako",
    initials: "TA",
    bg: "#B5F93E",
    text: "#030805",
    subtitle: "Today · 09:12",
    amount: "+₦120,000.00",
    tone: "in",
    note: "Received",
  },
  {
    id: "chioma",
    name: "Chioma Eze",
    initials: "CE",
    bg: "#38BDF8",
    text: "#FFFFFF",
    subtitle: "Today · 08:40",
    amount: "−₦50,000.00",
    tone: "out",
    note: "Sent",
  },
];