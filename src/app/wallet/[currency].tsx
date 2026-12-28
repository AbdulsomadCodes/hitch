import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { Stack, router, useLocalSearchParams, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowDownLeft,
  ArrowRightLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  Landmark,
  MoreHorizontal,
  Plus,
  RefreshCw,
  type LucideIcon,
} from "lucide-react-native";
import { formatMoney, wallets, type Currency } from "../../libs/homeData";
import { goBack } from "../../libs/navigation";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

// Set to true to preview the empty USD wallet from your design.
const DEMO_EMPTY_USD = false;

type Tx = {
  id: string;
  name: string;
  initials?: string;
  bg?: string;
  text?: string;
  icon?: "convert" | "card" | "topup";
  time: string;
  amount: string;
  note: string;
  tone: "in" | "out" | "failed";
};

const WALLET_CONFIG: Record<
  Currency,
  {
    title: string;
    subtitle: string;
    flag: number;
    cardClass: string;
    textClass: string;
    decoClass: string;
    rateLine: string;
    bankName: string;
    bankNumber: string;
    inAmount: string;
    outAmount: string;
    transactions: Tx[];
  }
> = {
  NGN: {
    title: "Naira wallet",
    subtitle: "Your money in naira",
    flag: ngFlag,
    cardClass: "bg-[#EAF8E3] border-[#CDEFC0]",
    textClass: "text-ink",
    decoClass: "bg-black/5",
    rateLine: "Nigerian Naira · No conversion needed",
    bankName: "Hitch Partner Bank · Account number",
    bankNumber: "8124 5609 37",
    inAmount: "+₦475,000.00",
    outAmount: "−₦75,000.00",
    transactions: [
      { id: "1", name: "Tunde Salako", initials: "TA", bg: "#B5F93E", text: "#030805", time: "Today · 09:12", amount: "+₦120,000.00", note: "Received", tone: "in" },
      { id: "2", name: "Chioma Eze", initials: "CE", bg: "#38BDF8", text: "#FFFFFF", time: "Today · 08:40", amount: "−₦50,000.00", note: "For Friday's dinner", tone: "out" },
      { id: "3", name: "Converted from USD", icon: "convert", time: "Yesterday · 18:40", amount: "+₦155,000.00", note: "$100.00 → ₦155,000", tone: "in" },
      { id: "4", name: "Emeka Okonkwo", initials: "EO", bg: "#FFE4DC", text: "#C2410C", time: "Mon · 14:22", amount: "−₦25,000.00", note: "Sent", tone: "out" },
    ],
  },
  USD: {
    title: "Dollar wallet",
    subtitle: "Your money in US dollars",
    flag: usFlag,
    cardClass: "bg-white border-line",
    textClass: "text-ink",
    decoClass: "bg-black/5",
    rateLine: "$1 = ₦1,550 · Rates as of 09:41 today",
    bankName: "Lead Bank · US account (ACH & wire)",
    bankNumber: "2199 0677 6188",
    inAmount: "+$1,454.00",
    outAmount: "−$120.00",
    transactions: [
      { id: "1", name: "Lumen Studio", initials: "LS", bg: "#DBEAFE", text: "#1D4ED8", time: "Yesterday · 15:20", amount: "+$1,200.00", note: "≈ ₦1,860,000 · Received", tone: "in" },
      { id: "2", name: "Converted to NGN", icon: "convert", time: "Yesterday · 18:40", amount: "−$100.00", note: "$100.00 → ₦155,000", tone: "out" },
      { id: "3", name: "Card top up · USD card", icon: "card", time: "Sat · 20:11", amount: "−$20.00", note: "Virtual card", tone: "out" },
      { id: "4", name: "Converted from GBP", icon: "convert", time: "Mon · 10:30", amount: "+$254.00", note: "£200.00 → USD", tone: "in" },
    ],
  },
  GBP: {
    title: "Pound wallet",
    subtitle: "Your money in British pounds",
    flag: gbFlag,
    cardClass: "bg-[#4FC3F7] border-transparent",
    textClass: "text-white",
    decoClass: "bg-white/20",
    rateLine: "≈ ₦6,310,112 · £1 = ₦1,984",
    bankName: "Hitch Partner Bank UK · Sort code 12-34-56",
    bankNumber: "12345678",
    inAmount: "+£1,350.00",
    outAmount: "−£200.00",
    transactions: [
      { id: "1", name: "Ifeoma Nwosu", initials: "IN", bg: "#FDE68A", text: "#92400E", time: "Thu · 11:05", amount: "−£40.00", note: "Failed · Not charged", tone: "failed" },
      { id: "2", name: "Top up · Bank transfer", icon: "topup", time: "Tue · 10:02", amount: "+£500.00", note: "≈ ₦992,000 · Top up", tone: "in" },
      { id: "3", name: "Converted to USD", icon: "convert", time: "Mon · 10:30", amount: "−£200.00", note: "£200.00 → $254.00", tone: "out" },
      { id: "4", name: "Northbridge Ltd", initials: "NL", bg: "#DCFCE7", text: "#15803D", time: "2 Dec · 16:45", amount: "+£850.00", note: "≈ ₦1,686,400 · Received", tone: "in" },
    ],
  },
};

// Each quick action routes to its flow, using this wallet's currency.
const quickActions = (currency: Currency): { label: string; Icon: LucideIcon; route: Href }[] => [
  { label: "Top up", Icon: Plus, route: "/topup" },
  { label: "Send", Icon: ArrowUpRight, route: "/send" },
  {
    label: "Receive",
    Icon: ArrowDownLeft,
    route: { pathname: "/receive/[currency]", params: { currency } },
  },
  {
    label: "Convert",
    Icon: RefreshCw,
    route: { pathname: "/topup/convert", params: { from: currency } },
  },
];

const comingSoon = () => {};

export default function WalletDetail() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ currency?: string }>();
  const code = (params.currency?.toUpperCase() ?? "NGN") as Currency;
  const currency: Currency = code in WALLET_CONFIG ? code : "NGN";
  const config = WALLET_CONFIG[currency];

  const wallet = wallets.find((w) => w.currency === currency);
  const isEmptyDemo = currency === "USD" && DEMO_EMPTY_USD;
  const balance = isEmptyDemo ? 0 : wallet?.balance ?? 0;
  const transactions = isEmptyDemo ? [] : config.transactions;

  const [hidden, setHidden] = useState(false);
  const mask = (value: string) => (hidden ? "••••••" : value);

  return (
    <View className="flex-1 bg-surface">
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 32,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack("/dashboard")}
            className="h-12 w-12 items-center justify-center rounded-full bg-white"
          >
            <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
          </Pressable>
          <Pressable onPress={comingSoon} className="h-12 w-12 items-center justify-center rounded-full bg-white">
            <MoreHorizontal size={22} color={INK} strokeWidth={1.75} />
          </Pressable>
        </View>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">{config.title}</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">{config.subtitle}</Text>

        {/* Balance card */}
        <View className={`mt-5 overflow-hidden rounded-3xl border p-5 ${config.cardClass}`}>
          <View className={`absolute -right-12 -top-12 h-48 w-48 rounded-full ${config.decoClass}`} />
          <View className={`absolute -bottom-16 right-10 h-40 w-40 rounded-full ${config.decoClass}`} />

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Image source={config.flag} style={{ width: 22, height: 22, borderRadius: 11 }} />
              <Text className={`font-manrope-medium text-sm ${config.textClass}`}>
                {currency} balance
              </Text>
            </View>
            <Pressable
              onPress={() => setHidden((h) => !h)}
              className="h-9 w-9 items-center justify-center rounded-full bg-black/10"
            >
              {hidden ? (
                <EyeOff size={18} color={currency === "GBP" ? "#FFFFFF" : INK} strokeWidth={1.75} />
              ) : (
                <Eye size={18} color={currency === "GBP" ? "#FFFFFF" : INK} strokeWidth={1.75} />
              )}
            </Pressable>
          </View>

          <Text className={`mt-6 font-manrope-bold text-4xl ${config.textClass}`}>
            {mask(formatMoney(balance, currency))}
          </Text>
          <Text className={`mt-2 font-manrope text-xs ${config.textClass} opacity-80`}>
            {config.rateLine}
          </Text>
        </View>

        {/* Quick actions */}
        <View className="mt-6 flex-row justify-between">
          {quickActions(currency).map(({ label, Icon, route }) => (
            <Pressable
              key={label}
              onPress={() => router.push(route)}
              className="items-center gap-2"
            >
              <View className="h-16 w-16 items-center justify-center rounded-full bg-[#E9ECE7]">
                <Icon size={22} color={FOREST} strokeWidth={1.75} />
              </View>
              <Text className="font-manrope text-sm text-ink">{label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Account details */}
        <Pressable
          onPress={comingSoon}
          className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#E9ECE7]">
            <Landmark size={18} color={FOREST} strokeWidth={1.75} />
          </View>
          <View className="flex-1">
            <Text className="font-manrope text-xs text-muted">{config.bankName}</Text>
            <Text className="mt-1 font-manrope-semibold text-base text-ink">
              {mask(config.bankNumber)}
            </Text>
          </View>
          <View className="h-9 w-9 items-center justify-center rounded-full bg-[#E9ECE7]">
            <Copy size={16} color={FOREST} strokeWidth={1.75} />
          </View>
          <ChevronRight size={18} color={MUTED} strokeWidth={1.75} />
        </Pressable>

        {/* In / Out */}
        <View className="mt-4 flex-row gap-3">
          <View className="flex-1 rounded-2xl border border-line bg-white p-4">
            <Text className="font-manrope text-xs text-muted">↙ In · December</Text>
            <Text className="mt-1 font-manrope-semibold text-base text-[#15803D]">
              {mask(isEmptyDemo ? formatMoney(0, currency) : config.inAmount)}
            </Text>
          </View>
          <View className="flex-1 rounded-2xl border border-line bg-white p-4">
            <Text className="font-manrope text-xs text-muted">↗ Out · December</Text>
            <Text className="mt-1 font-manrope-semibold text-base text-ink">
              {mask(isEmptyDemo ? formatMoney(0, currency) : config.outAmount)}
            </Text>
          </View>
        </View>

        {/* Transactions */}
        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">{currency} transactions</Text>
          {transactions.length > 0 ? (
            <Text className="font-manrope text-sm text-muted">See all</Text>
          ) : null}
        </View>

        {transactions.length === 0 ? (
          <View className="mt-4 items-center rounded-3xl border border-line bg-white px-6 py-10">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-[#DDF5E6]">
              <ArrowDownLeft size={22} color={FOREST} strokeWidth={1.75} />
            </View>
            <Text className="mt-4 font-manrope-semibold text-base text-ink">
              No {currency === "USD" ? "dollar" : currency === "GBP" ? "pound" : "naira"} transactions yet
            </Text>
            <Text className="mt-2 text-center font-manrope text-sm text-muted">
              Share your US account details to get paid, or convert from naira or pounds.
            </Text>
            <Pressable onPress={comingSoon} className="mt-6 rounded-full bg-forest px-6 py-4">
              <Text className="font-manrope-semibold text-sm text-white">Get account details</Text>
            </Pressable>
          </View>
        ) : (
          <View className="mt-4 rounded-3xl border border-line bg-white p-4">
            {transactions.map((tx, index) => (
              <View key={tx.id}>
                {index > 0 ? <View className="my-4 h-px bg-line" /> : null}
                <TransactionRow tx={tx} mask={mask} />
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function TransactionRow({ tx, mask }: { tx: Tx; mask: (value: string) => string }) {
  const Icon = tx.icon === "card" ? CreditCard : tx.icon === "topup" ? Plus : ArrowRightLeft;
  const amountClass =
    tx.tone === "in"
      ? "text-[#15803D]"
      : tx.tone === "failed"
      ? "text-muted line-through"
      : "text-ink";
  const noteClass = tx.tone === "failed" ? "text-danger" : "text-muted";

  return (
    <View className="flex-row items-center gap-3">
      {tx.initials ? (
        <View
          className="h-12 w-12 items-center justify-center rounded-full"
          style={{ backgroundColor: tx.bg }}
        >
          <Text className="font-manrope-medium text-sm" style={{ color: tx.text }}>
            {tx.initials}
          </Text>
        </View>
      ) : (
        <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
          <Icon size={18} color={FOREST} strokeWidth={1.75} />
        </View>
      )}
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{tx.name}</Text>
        <Text className="mt-1 font-manrope text-xs text-muted">{tx.time}</Text>
      </View>
      <View className="items-end">
        <Text className={`font-manrope-medium text-sm ${amountClass}`}>{mask(tx.amount)}</Text>
        <Text className={`mt-1 font-manrope text-xs ${noteClass}`}>{tx.note}</Text>
      </View>
    </View>
  );
}