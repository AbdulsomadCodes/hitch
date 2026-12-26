import type { Currency } from "./homeData";

export type Row = { label: string; value: string; tone?: "default" | "danger" };

export type Tx = {
  id: string;
  group: "Today" | "Yesterday" | "This week";
  currency: Currency;
  title: string;
  time: string;
  amount: string;
  amountTone: "in" | "out" | "failed";
  status: string;
  statusTone: "green" | "amber" | "red" | "muted" | "ink";
  initials?: string;
  bg?: string;
  text?: string;
  icon?: "convert" | "topup";
  headline: string;
  subhead: string;
  rows: Row[];
  footnote?: string;
  primary: string;
  secondary: string;
};

// TEMPORARY: mock transactions. Replace with your transactions API.
export const TRANSACTIONS: Tx[] = [
  {
    id: "tunde",
    group: "Today",
    currency: "NGN",
    title: "Tunde Salako",
    time: "Today · 09:12",
    amount: "+₦120,000.00",
    amountTone: "in",
    status: "Received",
    statusTone: "green",
    initials: "TA",
    bg: "#B5F93E",
    text: "#030805",
    headline: "Received from Tunde Salako",
    subhead: "Paid into your NGN wallet",
    rows: [
      { label: "From", value: "Tunde Salako" },
      { label: "Sent via", value: "Hitch · @tunde.salako" },
      { label: "Added to", value: "NGN wallet" },
      { label: "Time & Date", value: "9:12am · 26 Dec 2026" },
      { label: "Transaction ID", value: "HTR12093371…" },
    ],
    primary: "Share receipt",
    secondary: "View wallet",
  },
  {
    id: "chioma",
    group: "Today",
    currency: "NGN",
    title: "Chioma Eze",
    time: "Today · 08:40",
    amount: "−₦50,000.00",
    amountTone: "out",
    status: "Sent",
    statusTone: "muted",
    initials: "CE",
    bg: "#38BDF8",
    text: "#FFFFFF",
    headline: "Sent to Chioma Eze",
    subhead: "Sent from your NGN wallet",
    rows: [
      { label: "Recipient", value: "Chioma Eze" },
      { label: "Hitch tag", value: "@chioma.eze" },
      { label: "From", value: "NGN wallet" },
      { label: "Note", value: "For Friday's dinner" },
      { label: "Amount", value: "₦50,000.00" },
      { label: "Fee", value: "₦0.00" },
      { label: "Time & Date", value: "8:40am · 26 Dec 2026" },
      { label: "Transaction ID", value: "HTS40281…" },
    ],
    primary: "Share receipt",
    secondary: "Send again",
  },
  {
    id: "emeka",
    group: "Today",
    currency: "NGN",
    title: "Emeka Okonkwo",
    time: "Today · 07:55",
    amount: "−₦15,000.00",
    amountTone: "out",
    status: "Pending",
    statusTone: "amber",
    initials: "EO",
    bg: "#EDE9FE",
    text: "#6D28D9",
    headline: "Sent to Emeka Okonkwo",
    subhead: "Sent from your NGN wallet",
    rows: [
      { label: "Recipient", value: "Emeka Okonkwo" },
      { label: "Hitch tag", value: "@emeka.o" },
      { label: "From", value: "NGN wallet" },
      { label: "Amount", value: "₦15,000.00" },
      { label: "Fee", value: "₦0.00" },
      { label: "Time & Date", value: "7:55am · 26 Dec 2026" },
      { label: "Transaction ID", value: "HTS55102…" },
    ],
    footnote: "Do not send again. Check the transaction for updates before starting another transfer.",
    primary: "View transaction",
    secondary: "Go to home",
  },
  {
    id: "conversion",
    group: "Yesterday",
    currency: "USD",
    title: "USD → NGN",
    time: "Yesterday · 18:40",
    amount: "−$100.00",
    amountTone: "out",
    status: "Converted",
    statusTone: "muted",
    icon: "convert",
    headline: "You converted $100.00",
    subhead: "Converted between your wallets",
    rows: [
      { label: "From", value: "USD wallet" },
      { label: "To", value: "NGN wallet" },
      { label: "Rate", value: "$1 = ₦1,550.00" },
      { label: "Fee", value: "$0.00" },
      { label: "You paid", value: "$100.00" },
      { label: "You received", value: "₦155,000.00" },
      { label: "Time & Date", value: "6:40pm · 25 Dec 2026" },
      { label: "Transaction ID", value: "HTC91736…" },
    ],
    primary: "Convert again",
    secondary: "Share receipt",
  },
  {
    id: "lumen",
    group: "Yesterday",
    currency: "USD",
    title: "Lumen Studio",
    time: "Yesterday · 15:20",
    amount: "+$1,200.00",
    amountTone: "in",
    status: "Received",
    statusTone: "green",
    initials: "LS",
    bg: "#DBEAFE",
    text: "#1D4ED8",
    headline: "Received from Lumen Studio",
    subhead: "Paid into your USD wallet",
    rows: [
      { label: "From", value: "Lumen Studio" },
      { label: "Added to", value: "USD wallet" },
      { label: "Approx. value", value: "₦1,860,000.00" },
      { label: "Time & Date", value: "3:20pm · 25 Dec 2026" },
      { label: "Transaction ID", value: "HTR88412…" },
    ],
    primary: "Share receipt",
    secondary: "Go to home",
  },
  {
    id: "ifeoma",
    group: "This week",
    currency: "GBP",
    title: "Ifeoma Nwosu",
    time: "Thu · 11:05",
    amount: "−£40.00",
    amountTone: "failed",
    status: "Failed",
    statusTone: "red",
    initials: "IN",
    bg: "#FDE68A",
    text: "#92400E",
    headline: "Sent to Ifeoma Nwosu",
    subhead: "Sent from your GBP wallet",
    rows: [
      { label: "Recipient", value: "Ifeoma Nwosu" },
      { label: "From", value: "GBP wallet" },
      { label: "Reason", value: "Recipient's account couldn't accept GBP", tone: "danger" },
      { label: "Time & Date", value: "11:05am · 24 Dec 2026" },
      { label: "Transaction ID", value: "HTS77310…" },
    ],
    footnote: "No money left your GBP wallet. Your balance wasn't charged, so you can try again safely.",
    primary: "Try again",
    secondary: "Get help",
  },
  {
    id: "topup",
    group: "This week",
    currency: "NGN",
    title: "Bank transfer",
    time: "Tue · 10:02",
    amount: "+₦250,000.00",
    amountTone: "in",
    status: "Top up",
    statusTone: "muted",
    icon: "topup",
    headline: "Bank transfer top up",
    subhead: "Added to your NGN wallet",
    rows: [
      { label: "Method", value: "Bank transfer" },
      { label: "Added to", value: "NGN wallet" },
      { label: "Amount", value: "₦250,000.00" },
      { label: "Time & Date", value: "10:02am · 22 Dec 2026" },
      { label: "Transaction ID", value: "HTB82709134…" },
    ],
    primary: "View wallet",
    secondary: "Done",
  },
];