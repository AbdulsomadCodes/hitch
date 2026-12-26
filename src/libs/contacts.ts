import { useSyncExternalStore } from "react";

export type Contact = {
  id: string;
  name: string;
  handle: string;
  phoneLast4: string;
  initials: string;
  bg: string;
  text: string;
  favourite: boolean;
  verified: boolean;
};

// TEMPORARY: in-memory contacts until the backend is connected.
let contacts: Contact[] = [
  { id: "ayo", name: "Ayo Balogun", handle: "@ayo.b", phoneLast4: "1138", initials: "AB", bg: "#DBEAFE", text: "#1D4ED8", favourite: false, verified: true },
  { id: "chioma", name: "Chioma Eze", handle: "@chioma.eze", phoneLast4: "2210", initials: "CE", bg: "#38BDF8", text: "#FFFFFF", favourite: true, verified: true },
  { id: "emeka", name: "Emeka Okonkwo", handle: "@emeka.o", phoneLast4: "7742", initials: "EO", bg: "#EDE9FE", text: "#6D28D9", favourite: true, verified: true },
  { id: "fatima", name: "Fatima Bello", handle: "@fatimab", phoneLast4: "3095", initials: "FA", bg: "#FFE4DC", text: "#C2410C", favourite: true, verified: true },
  { id: "ifeoma", name: "Ifeoma Nwosu", handle: "@ifeoma", phoneLast4: "6018", initials: "IN", bg: "#FDE68A", text: "#92400E", favourite: false, verified: false },
  { id: "tunde", name: "Tunde Salako", handle: "@tunde.salako", phoneLast4: "5521", initials: "TA", bg: "#B5F93E", text: "#030805", favourite: true, verified: true },
];

// TEMPORARY: a Hitch user directory to search against. Replace with your search API.
export const directory: Contact[] = [
  { id: "kemi", name: "Kemi Adebayo", handle: "@kemi.adebayo", phoneLast4: "4471", initials: "KA", bg: "#DDF5E6", text: "#15803D", favourite: false, verified: true },
];

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useContacts() {
  return useSyncExternalStore(subscribe, () => contacts);
}

export function toggleFavourite(id: string) {
  contacts = contacts.map((c) => (c.id === id ? { ...c, favourite: !c.favourite } : c));
  notify();
}

export function removeContact(id: string) {
  contacts = contacts.filter((c) => c.id !== id);
  notify();
}

export function addContact(contact: Contact) {
  if (!contacts.some((c) => c.id === contact.id)) {
    contacts = [...contacts, { ...contact, favourite: false }];
    notify();
  }
}