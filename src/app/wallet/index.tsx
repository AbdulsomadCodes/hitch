import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { Stack, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Eye, EyeOff } from "lucide-react-native";
import { formatMoney, toNaira, wallets, type Currency } from "../../libs/homeData";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };
const NAMES: Record<Currency, string> = {
  NGN: "Nigerian Naira",
  USD: "US Dollar",
  GBP: "British Pound",
};
const SEGMENT_COLORS: Record<Currency, string> = {
  NGN: "#B5F93E",
  USD: "#06231B",
  GBP: "#38BDF8",
};
const SUBTITLES: Record<Currency, string> = {
  NGN: "No conversion needed",
  USD: "",
  GBP: "",
};

type WalletState = "loaded" | "loading" | "empty" | "error";

// Switch to "loading", "empty", or "error" to preview each design state.
const DEMO_STATE: WalletState = "loaded";

const INK = "#0B0F0C";
const MUTED = "#6B7280";

// TEMPORARY: transactions are mock data. Replace with your transactions API.
const TRANSACTIONS: {
  id: string;
  name: string;
  initials: string;
  bg: string;
  text: string;
  time: string;
  amount: string;
  note: string;
  currency: Currency;
  tone: "in" | "out";
}[] = [
  { id: "1", name: "Tunde Salako", initials: "TA", bg: "#B5F93E", text: "#030805", time: "Today · 09:12", amount: "+₦120,000.00", note: "Received", currency: "NGN", tone: "in" },
  { id: "2", name: "Chioma Eze", initials: "CE", bg: "#38BDF8", text: "#FFFFFF", time: "Today · 08:40", amount: "−₦50,000.00", note: "Sent", currency: "NGN", tone: "out" },
  { id: "3", name: "Lumen Studio", initials: "LS", bg: "#DBEAFE", text: "#1D4ED8", time: "Yesterday · 15:20", amount: "+$1,200.00", note: "≈ ₦1,860,000 · Received", currency: "USD", tone: "in" },
];

const FILTERS: ("All" | Currency)[] = ["All", "NGN", "USD", "GBP"];

function Skel({ className }: { className: string }) {
  return <View className={`rounded-xl bg-[#E4EAE2] ${className}`} />;
}

export default function WalletDetails() {
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<WalletState>(DEMO_STATE);
  const [hidden, setHidden] = useState(false);
  const [filter, setFilter] = useState<"All" | Currency>("All");

  const isLoading = state === "loading";
  const isEmpty = state === "empty";
  const isError = state === "error";

  const shownWallets = isEmpty ? wallets.map((w) => ({ ...w, balance: 0 })) : wallets;
  const total = shownWallets.reduce((sum, w) => sum + toNaira(w), 0);

  const mask = (value: string) => (hidden ? "••••••" : value);

  const shownTransactions = isEmpty
    ? []
    : TRANSACTIONS.filter((t) => filter === "All" || t.currency === filter);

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
        <Pressable
          onPress={() => goBack()}
          className="h-12 w-12 items-center justify-center rounded-full bg-white"
        >
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Wallet details</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          All your wallets, added up in naira
        </Text>

        {/* Error banner */}
        {isError ? (
          <View className="mt-6 flex-row items-center gap-3 rounded-2xl bg-[#FDE4E4] p-4">
            <View className="h-7 w-7 items-center justify-center rounded-full bg-danger">
              <Text className="font-manrope-bold text-xs text-white">!</Text>
            </View>
            <View className="flex-1">
              <Text className="font-manrope-semibold text-sm text-ink">
                Couldn't update exchange rates
              </Text>
              <Text className="mt-1 font-manrope text-xs text-muted">
                Your money is safe. The naira total uses rates from 08:15, so it may be slightly off.
              </Text>
            </View>
            <Pressable onPress={() => setState("loaded")} className="rounded-full bg-white px-4 py-2">
              <Text className="font-manrope-semibold text-sm text-ink">Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Total card */}
        {isLoading ? (
          <View className="mt-6 h-40 rounded-3xl bg-[#E4EAE2] p-5" />
        ) : (
          <View className="mt-6 overflow-hidden rounded-3xl bg-forest p-5">
            <View className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/5" />
            <View className="absolute -bottom-16 right-10 h-40 w-40 rounded-full bg-white/5" />

            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <View className="flex-row items-center">
                  <Image source={ngFlag} style={flagStyle} />
                  <Image source={usFlag} style={[flagStyle, { marginLeft: -6 }]} />
                  <Image source={gbFlag} style={[flagStyle, { marginLeft: -6 }]} />
                </View>
                <Text className="font-manrope text-sm text-white/80">Total balance in naira</Text>
              </View>
              <Pressable
                onPress={() => setHidden((h) => !h)}
                className="h-9 w-9 items-center justify-center rounded-full bg-white/10"
              >
                {hidden ? (
                  <EyeOff size={18} color="#FFFFFF" strokeWidth={1.75} />
                ) : (
                  <Eye size={18} color="#FFFFFF" strokeWidth={1.75} />
                )}
              </Pressable>
            </View>

            <Text className="mt-6 font-manrope-bold text-4xl text-white">
              {mask(formatMoney(total, "NGN"))}
            </Text>
            <Text className="mt-2 font-manrope text-xs text-white/70">
              {isError
                ? "Rates from 08:15 · not up to date"
                : `${shownWallets.length} wallets · Rates as of ${new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} today`}
            </Text>
          </View>
        )}

        {/* Share bar */}
        {isLoading ? (
          <View className="mt-4 h-1.5 rounded-full bg-[#E4EAE2]" />
        ) : (
          <View className="mt-4 h-1.5 flex-row overflow-hidden rounded-full bg-line">
            {shownWallets.map((w) => {
              const share = total > 0 ? toNaira(w) / total : 0;
              return (
                <View
                  key={w.currency}
                  style={{ flex: share, backgroundColor: SEGMENT_COLORS[w.currency] }}
                />
              );
            })}
          </View>
        )}

        {/* Wallet breakdown */}
        {isLoading ? (
          <View className="mt-4 rounded-3xl border border-line bg-white p-4">
            {[0, 1, 2].map((i) => (
              <View key={i} className="mb-4 flex-row items-center gap-3">
                <Skel className="h-12 w-12 rounded-full" />
                <View className="flex-1 gap-2">
                  <Skel className="h-4 w-40" />
                  <Skel className="h-3 w-24" />
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View className="mt-4 rounded-3xl border border-line bg-white px-4">
            {shownWallets.map((w, index) => {
              const naira = toNaira(w);
              const share = total > 0 ? (naira / total) * 100 : 0;
              const sub =
                w.currency === "NGN"
                  ? SUBTITLES.NGN
                  : `${formatMoney(w.balance, w.currency)} · ${w.currency === "USD" ? "$1" : "£1"} = ₦${
                      w.currency === "USD" ? "1,550" : "1,984"
                    }`;
              return (
                <View key={w.currency}>
                  {index > 0 ? <View className="h-px bg-line" /> : null}
                  <View className="flex-row items-center gap-3 py-4">
                    <Image source={FLAGS[w.currency]} style={{ width: 40, height: 40, borderRadius: 20 }} />
                    <View className="flex-1">
                      <Text className="font-manrope-medium text-base text-ink">{NAMES[w.currency]}</Text>
                      <Text className="mt-1 font-manrope text-xs text-muted">{sub}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="font-manrope-medium text-base text-ink">
                        {mask(formatMoney(naira, "NGN"))}
                      </Text>
                      <View className="mt-1 flex-row items-center gap-2">
                        <View
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: SEGMENT_COLORS[w.currency] }}
                        />
                        <Text className="font-manrope text-xs text-muted">{share.toFixed(1)}%</Text>
                      </View>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Transactions */}
        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">Transactions</Text>
          {!isEmpty ? <Text className="font-manrope text-sm text-muted">See all</Text> : null}
        </View>

        {isEmpty ? (
          <View className="mt-4 items-center rounded-3xl border border-line bg-white px-6 py-10">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-[#DDF5E6]">
              <Text className="text-xl text-forest">◷</Text>
            </View>
            <Text className="mt-4 font-manrope-semibold text-base text-ink">No transactions yet</Text>
            <Text className="mt-2 text-center font-manrope text-sm text-muted">
              Top up any wallet. Your total here updates as money comes in.
            </Text>
            <Pressable
              onPress={() => router.push("/topup")}
              className="mt-6 w-full items-center rounded-full bg-forest py-4"
            >
              <Text className="font-manrope-semibold text-base text-white">Top up a wallet</Text>
            </Pressable>
          </View>
        ) : (
          <>
            <View className="mt-4 flex-row gap-2">
              {FILTERS.map((f) => {
                const active = filter === f;
                return (
                  <Pressable
                    key={f}
                    onPress={() => setFilter(f)}
                    className={`rounded-full border px-4 py-2 ${
                      active ? "border-forest bg-forest" : "border-line bg-white"
                    }`}
                  >
                    <Text
                      className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}
                    >
                      {f}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View className="mt-4 rounded-3xl border border-line bg-white p-4">
              {shownTransactions.length === 0 ? (
                <Text className="py-6 text-center font-manrope text-sm text-muted">
                  No {filter} transactions yet.
                </Text>
              ) : (
                shownTransactions.map((tx, index) => (
                  <View key={tx.id}>
                    {index > 0 ? <View className="my-4 h-px bg-line" /> : null}
                    <View className="flex-row items-center gap-3">
                      <View
                        className="h-12 w-12 items-center justify-center rounded-full"
                        style={{ backgroundColor: tx.bg }}
                      >
                        <Text className="font-manrope-medium text-sm" style={{ color: tx.text }}>
                          {tx.initials}
                        </Text>
                      </View>
                      <View className="flex-1">
                        <Text className="font-manrope-medium text-base text-ink">{tx.name}</Text>
                        <Text className="mt-1 font-manrope text-xs text-muted">{tx.time}</Text>
                      </View>
                      <View className="items-end">
                        <Text
                          className={`font-manrope-medium text-sm ${
                            tx.tone === "in" ? "text-[#15803D]" : "text-ink"
                          }`}
                        >
                          {mask(tx.amount)}
                        </Text>
                        <Text
                          className={`mt-1 font-manrope text-xs ${
                            tx.tone === "in" ? "text-[#15803D]" : "text-muted"
                          }`}
                        >
                          {tx.note}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

const flagStyle = { width: 26, height: 26, borderRadius: 13 };