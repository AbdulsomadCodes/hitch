import { useSyncExternalStore } from "react";

export type CardCurrency = "USD" | "GBP";

export type CardState = {
  exists: boolean;
  currency: CardCurrency;
  last4: string;
  balance: number;
  frozen: boolean;
  nickname: string;
  monthlyLimit: number;
  spent: number;
  online: boolean;
  subscriptions: boolean;
  outsideNigeria: boolean;
};

// TEMPORARY: in-memory card until the backend is connected.
const initial: CardState = {
  exists: true,
  currency: "USD",
  last4: "4821",
  balance: 37.02,
  frozen: false,
  nickname: "Online shopping",
  monthlyLimit: 500,
  spent: 212.4,
  online: true,
  subscriptions: true,
  outsideNigeria: true,
};

let state: CardState = initial;
const listeners = new Set<() => void>();

function update(patch: Partial<CardState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useCard() {
  return useSyncExternalStore(subscribe, () => state);
}

export const toggleFrozen = () => update({ frozen: !state.frozen });
export const freezeCard = () => update({ frozen: true });
export const deleteCard = () => update({ exists: false, balance: 0, frozen: false });
export const fundCard = (amount: number) => update({ balance: state.balance + amount });
export const setSetting = (
  key: "online" | "subscriptions" | "outsideNigeria",
  value: boolean
) => update({ [key]: value } as Partial<CardState>);
export const createCard = (currency: CardCurrency, amount: number) =>
  update({
    exists: true,
    currency,
    last4: currency === "USD" ? "4821" : "7390",
    balance: amount,
    frozen: false,
    spent: 0,
  });

export type CardTx = {
  id: string;
  group: "Today" | "Yesterday" | "Earlier this month";
  kind: "payment" | "funding" | "declined";
  title: string;
  sub: string;
  amount: string;
  tone: "out" | "in" | "declined";
  initials?: string;
  bg?: string;
  text?: string;
  merchant?: string;
};

// TEMPORARY: mock card activity. Replace with your card transactions API.
export const CARD_ACTIVITY: CardTx[] = [
  { id: "streamly", group: "Today", kind: "payment", title: "Streamly", sub: "Subscription · 9:12am", amount: "−$9.99", tone: "out", initials: "S", bg: "#EDE9FE", text: "#6D28D9" },
  { id: "amzone", group: "Today", kind: "payment", title: "Amzone Market", sub: "Online store · 8:40am", amount: "−$64.20", tone: "out", initials: "AM", bg: "#FEF3C7", text: "#92400E" },
  { id: "cloudbox", group: "Yesterday", kind: "payment", title: "Cloudbox", sub: "Subscription · 6:05pm", amount: "−$2.99", tone: "out", initials: "C", bg: "#DBEAFE", text: "#1D4ED8" },
  { id: "triperide", group: "Yesterday", kind: "payment", title: "TripRide", sub: "Transport · 1:30pm", amount: "−$18.75", tone: "out", initials: "TR", bg: "#E9ECE7", text: "#0B0F0C" },
  { id: "fund1", group: "Earlier this month", kind: "funding", title: "Card funded", sub: "From NGN wallet · 5 Dec", amount: "+$50.00", tone: "in" },
  { id: "shopnow", group: "Earlier this month", kind: "declined", title: "ShopNow", sub: "Declined · 4 Dec", amount: "$120.00", tone: "declined", initials: "SN", bg: "#FDE4E4", text: "#D92D20", merchant: "ShopNow" },
  { id: "pixel", group: "Earlier this month", kind: "payment", title: "PixelPro Apps", sub: "App store · 3 Dec", amount: "−$116.47", tone: "out", initials: "PX", bg: "#F3E8FF", text: "#7E22CE" },
  { id: "fund2", group: "Earlier this month", kind: "funding", title: "Card funded", sub: "From NGN wallet · 1 Dec", amount: "+$200.00", tone: "in" },
];