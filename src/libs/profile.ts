import { useSyncExternalStore } from "react";
import type { ImageSourcePropType } from "react-native";

export type Prefs = {
  hideBalances: boolean;
  faceIdUnlock: boolean;
  lockAfter: "Immediately" | "1 minute" | "5 minutes";
  appearance: "Light" | "Dark" | "System";
  language: "English" | "Yoruba" | "Hausa";
  totalsIn: "Naira (₦)" | "US dollar ($)";
  rateAlerts: boolean;
  notifMoneyInOut: boolean;
  notifCardPayments: boolean;
  emailMonthly: boolean;
  emailNews: boolean;
  faceIdSignIn: boolean;
  twoStep: boolean;
};

export type Bank = {
  id: string;
  name: string;
  last4: string;
  holder: string;
  isDefault: boolean;
  color: string;
  text: string;
  logo?: ImageSourcePropType;
};

export type ProfileState = {
  prefs: Prefs;
  banks: Bank[];
  google: boolean;
  apple: boolean;
  phone: string;
  email: string;
  address: string;
};

// TEMPORARY: sample user data. Replace with your profile API.
export const USER = {
  name: "Ademola Tiwatope",
  handle: "@ademola.t",
  initials: "AT",
  tier: 2,
  dob: "14 March 1996",
  bvnLast4: "4821",
  dailyLimit: 5000000,
  sentToday: 65000,
};

let state: ProfileState = {
  prefs: {
    hideBalances: false,
    faceIdUnlock: true,
    lockAfter: "1 minute",
    appearance: "Light",
    language: "English",
    totalsIn: "Naira (₦)",
    rateAlerts: true,
    notifMoneyInOut: true,
    notifCardPayments: true,
    emailMonthly: true,
    emailNews: false,
    faceIdSignIn: true,
    twoStep: true,
  },
 banks: [
  {
    id: "fcmb",
    name: "FCMB",
    last4: "2045",
    holder: USER.name,
    isDefault: true,
    color: "#5B2A86",
    text: "#FFFFFF",
    logo: require("../../assets/images/fcmb.png"),
  },
  {
    id: "zenith",
    name: "Zenith Bank",
    last4: "7781",
    holder: USER.name,
    isDefault: false,
    color: "#FFFFFF",
    text: "#C8102E",
    logo: require("../../assets/images/zenith.png"),
  },
],
  google: true,
  apple: false,
  phone: "+234 81• ••• 2290",
  email: "ademola.t@example.com",
  address: "12 Admiralty Way, Lekki, Lagos",
};

const listeners = new Set<() => void>();
function notify() {
  listeners.forEach((l) => l());
}
function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useProfile() {
  return useSyncExternalStore(subscribe, () => state);
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]) {
  state = { ...state, prefs: { ...state.prefs, [key]: value } };
  notify();
}

export function patchProfile(patch: Partial<ProfileState>) {
  state = { ...state, ...patch };
  notify();
}

export function addBank(bank: Omit<Bank, "isDefault" | "holder" | "color" | "text"> & Partial<Bank>) {
  const full: Bank = {
    holder: USER.name,
    isDefault: false,
    color: "#E9ECE7",
    text: "#0B0F0C",
    ...bank,
  };
  state = { ...state, banks: [...state.banks, full] };
  notify();
}

export function setDefaultBank(id: string) {
  state = { ...state, banks: state.banks.map((b) => ({ ...b, isDefault: b.id === id })) };
  notify();
}