import { TRANSACTIONS } from "./transactions";
import { CARD_ACTIVITY } from "./cards";
import type { Currency } from "./homeData";

export type HistoryKind = "money" | "card" | "convert" | "topup";
export type HistoryStatus = "completed" | "pending" | "failed";

export type HistoryItem = {
  id: string;
  group: string;
  currency: Currency;
  title: string;
  time: string;
  amount: string;
  amountIn: boolean;
  kind: HistoryKind;
  status: HistoryStatus;
  statusLabel: string;
  initials?: string;
  bg?: string;
  text?: string;
};

// Combines money transactions and card activity into one list, newest group first.
export function buildHistory(): HistoryItem[] {
  const money: HistoryItem[] = TRANSACTIONS.map((tx) => ({
    id: tx.id,
    group: tx.group,
    currency: tx.currency,
    title: tx.title,
    time: tx.time,
    amount: tx.amount,
    amountIn: tx.amountTone === "in",
    kind: tx.icon === "convert" ? "convert" : tx.icon === "topup" ? "topup" : "money",
    status:
      tx.statusTone === "amber" ? "pending" : tx.statusTone === "red" ? "failed" : "completed",
    statusLabel: tx.status,
    initials: tx.initials,
    bg: tx.bg,
    text: tx.text,
  }));

  const cards: HistoryItem[] = CARD_ACTIVITY.map((tx) => ({
    id: `card-${tx.id}`,
    group: tx.group,
    currency: tx.amount.includes("£") ? "GBP" : "USD",
    title: tx.title,
    time: tx.sub,
    amount: tx.amount,
    amountIn: tx.tone === "in",
    kind: "card",
    status: tx.kind === "declined" ? "failed" : "completed",
    statusLabel:
      tx.kind === "declined" ? "Declined" : tx.kind === "funding" ? "Card funded" : "Card payment",
    initials: tx.initials,
    bg: tx.bg,
    text: tx.text,
  }));

  return [...money, ...cards];
}