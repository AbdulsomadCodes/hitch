import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { Stack, router, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Clock,
  Eye,
  EyeOff,
  Plus,
  RefreshCw,
  type LucideIcon,
} from "lucide-react-native";
import { BottomNav } from "../components/BottomNav";
import {
  contacts,
  formatMoney,
  recentActivity,
  toNaira,
  wallets,
  type Currency,
  type Wallet,
} from "../libs/homeData";

const usFlag = require("../../assets/images/us.png");
const gbFlag = require("../../assets/images/uk.png");
const ngFlag = require("../../assets/images/svg.png");

type HomeState = "loaded" | "loading" | "empty" | "error";

// Switch to "loading", "empty", or "error" to preview each design state.
const DEMO_STATE: HomeState = "loaded";

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

const quickActions: { label: string; Icon: LucideIcon; route: Href | null }[] = [
  { label: "Top up", Icon: Plus, route: "/topup" },
  { label: "Send", Icon: ArrowUpRight, route: "/send" },
  { label: "Receive", Icon: ArrowDownLeft, route: "/receive" },
  { label: "Convert", Icon: RefreshCw, route: "/topup/convert" },
];

const comingSoon = () => {};

export default function Dashboard() {
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<HomeState>(DEMO_STATE);
  const [hidden, setHidden] = useState(false);

  const isLoading = state === "loading";
  const isEmpty = state === "empty";

  const shownWallets: Wallet[] = isEmpty
    ? wallets.map((w) => ({ ...w, balance: 0 }))
    : wallets;
  const total = shownWallets.reduce((sum, w) => sum + toNaira(w), 0);

  const mask = (value: string) => (hidden ? "••••••" : value);
  const money = (value: number, currency: Currency, decimals = 2) =>
    mask(formatMoney(value, currency, decimals));

  return (
    <View className="flex-1 bg-surface">
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 120,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
         <Pressable
     onPress={() => router.push("/profile")}
       className="flex-row items-center gap-3"
>
  <View className="h-12 w-12 items-center justify-center rounded-full bg-lime">
    <Text className="font-manrope-semibold text-base text-night">A</Text>
  </View>
  <View>
    <Text className="font-manrope text-sm text-muted">Good morning,</Text>
    <Text className="font-manrope-medium text-lg text-ink">Ademola</Text>
  </View>
</Pressable>

          <View className="flex-row items-center gap-2">
            <Pressable onPress={() => router.push("/help")} className="rounded-full bg-forest px-4 py-3">
              <Text className="font-manrope-medium text-sm text-white">Help</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push("/notification")}
              className="h-12 w-12 items-center justify-center rounded-full border border-line bg-white"
            >
              <Bell size={20} color={INK} strokeWidth={1.75} />
              <View className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-danger" />
            </Pressable>
          </View>
        </View>

        {/* Error banner */}
        {state === "error" ? (
          <View className="mt-6 flex-row items-center gap-3 rounded-2xl bg-[#FDE4E4] p-4">
            <View className="h-7 w-7 items-center justify-center rounded-full bg-danger">
              <Text className="font-manrope-bold text-xs text-white">!</Text>
            </View>
            <View className="flex-1">
              <Text className="font-manrope-semibold text-sm text-ink">
                Couldn't refresh your balances
              </Text>
              <Text className="mt-1 font-manrope text-xs text-muted">
                Showing balances from 09:12. Check your connection.
              </Text>
            </View>
            <Pressable onPress={() => setState("loaded")} className="rounded-full bg-white px-4 py-2">
              <Text className="font-manrope-semibold text-sm text-ink">Retry</Text>
            </Pressable>
          </View>
        ) : null}

        {/* Total balance */}
        <View className="mt-6">
          {isLoading ? (
            <>
              <Skel className="h-4 w-40" />
              <Skel className="mt-4 h-12 w-56" />
            </>
          ) : (
            <>
              <View className="flex-row items-center gap-3">
                <View className="flex-row items-center">
                  <Image source={usFlag} style={flagStyle} />
                  <Image source={gbFlag} style={[flagStyle, { marginLeft: -6 }]} />
                  <Image source={ngFlag} style={[flagStyle, { marginLeft: -6 }]} />
                </View>
                <Text className="font-manrope text-sm text-muted">Total balance</Text>
                <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
                  {hidden ? (
                    <EyeOff size={18} color={MUTED} strokeWidth={1.75} />
                  ) : (
                    <Eye size={18} color={MUTED} strokeWidth={1.75} />
                  )}
                </Pressable>
              </View>
              <View className="mt-2 flex-row items-center gap-3">
                <Text className="font-manrope-bold text-4xl text-ink">
                  {mask(formatMoney(total, "NGN", 0))}
                </Text>
                <Pressable
                  onPress={() => router.push("/wallet")}
                  className="rounded-full bg-[#DDF5E6] px-3 py-1"
                >
                  <Text className="font-manrope-medium text-xs text-[#15803D]">
                    {wallets.length} wallets ›
                  </Text>
                </Pressable>
              </View>
            </>
          )}
        </View>

        {/* Quick actions */}
        <View className="mt-6 flex-row justify-between">
          {quickActions.map(({ label, Icon, route }) => (
            <Pressable
              key={label}
              onPress={() => (route ? router.push(route) : comingSoon())}
              className="items-center gap-2"
            >
              <View className="h-16 w-16 items-center justify-center rounded-full bg-[#E9ECE7]">
                <Icon size={22} color={FOREST} strokeWidth={1.75} />
              </View>
              <Text className="font-manrope text-sm text-ink">{label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Wallets */}
        <Text className="mt-8 font-manrope-medium text-lg text-ink">My wallets</Text>
        {isLoading ? (
          <View className="mt-4 flex-row gap-3">
            <Skel className="h-36 w-56 rounded-3xl" />
            <Skel className="h-36 w-56 rounded-3xl" />
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 12, paddingTop: 16 }}
          >
            {shownWallets.map((wallet) => (
              <WalletCard key={wallet.currency} wallet={wallet} money={money} />
            ))}
          </ScrollView>
        )}

        {/* Contacts */}
        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">Contacts</Text>
          <Pressable onPress={() => router.push("/contact")}>
            <Text className="font-manrope text-sm text-muted">All contacts</Text>
          </Pressable>
        </View>
        {isLoading ? (
          <View className="mt-4 flex-row gap-4">
            {[0, 1, 2, 3, 4].map((i) => (
              <Skel key={i} className="h-14 w-14 rounded-full" />
            ))}
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 16, paddingTop: 16 }}
          >
            <Pressable onPress={() => router.push("/contact/add")} className="items-center gap-2">
              <View
                className="h-14 w-14 items-center justify-center rounded-full"
                style={{ borderWidth: 1, borderStyle: "dashed", borderColor: "#9CA3AF" }}
              >
                <Plus size={20} color={MUTED} strokeWidth={1.75} />
              </View>
              <Text className="font-manrope text-xs text-muted">Add new</Text>
            </Pressable>

            {contacts.map((c) => (
              <Pressable
                key={c.id}
                onPress={() => router.push({ pathname: "/contact/[id]", params: { id: c.id } })}
                className="items-center gap-2"
              >
                <View
                  className="h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: c.bg }}
                >
                  <Text className="font-manrope-medium text-base" style={{ color: c.text }}>
                    {c.initials}
                  </Text>
                </View>
                <Text className="font-manrope text-xs text-ink">{c.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Recent activity */}
        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">Recent activity</Text>
          <Pressable onPress={() => router.push("/activity")}>
            <Text className="font-manrope text-sm text-muted">View all</Text>
          </Pressable>
        </View>
        <View className="mt-4 rounded-3xl border border-line bg-white p-4">
          {isLoading ? (
            [0, 1].map((i) => (
              <View key={i} className="mb-4 flex-row items-center gap-3">
                <Skel className="h-12 w-12 rounded-full" />
                <View className="flex-1 gap-2">
                  <Skel className="h-4 w-40" />
                  <Skel className="h-3 w-24" />
                </View>
              </View>
            ))
          ) : isEmpty || recentActivity.length === 0 ? (
            <View className="items-center py-8">
              <View className="h-14 w-14 items-center justify-center rounded-full bg-[#DDF5E6]">
                <Clock size={22} color={FOREST} strokeWidth={1.75} />
              </View>
              <Text className="mt-4 font-manrope-semibold text-base text-ink">No activity yet</Text>
              <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
                Top up any wallet and your payments, transfers and conversions will show here.
              </Text>
              <Pressable onPress={() => router.push("/topup")} className="mt-6 rounded-full bg-forest px-6 py-3">
                <Text className="font-manrope-semibold text-sm text-white">Top up wallet</Text>
              </Pressable>
            </View>
          ) : (
            recentActivity.map((item, index) => (
              <View key={item.id}>
                {index > 0 ? <View className="my-4 h-px bg-line" /> : null}
                <Pressable
                  onPress={() => router.push({ pathname: "/activity/[id]", params: { id: item.id } })}
                  className="flex-row items-center gap-3"
                >
                  <View
                    className="h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: item.bg }}
                  >
                    <Text className="font-manrope-medium text-sm" style={{ color: item.text }}>
                      {item.initials}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-manrope-medium text-base text-ink">{item.name}</Text>
                    <Text className="mt-1 font-manrope text-xs text-muted">{item.subtitle}</Text>
                  </View>
                  <View className="items-end">
                    <Text
                      className={`font-manrope-medium text-sm ${
                        item.tone === "in" ? "text-[#15803D]" : "text-ink"
                      }`}
                    >
                      {mask(item.amount)}
                    </Text>
                    <Text className="mt-1 font-manrope text-xs text-muted">{item.note}</Text>
                  </View>
                </Pressable>
              </View>
            ))
          )}
        </View>
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const flagStyle = { width: 22, height: 22, borderRadius: 11 };

function WalletCard({
  wallet,
  money,
}: {
  wallet: Wallet;
  money: (value: number, currency: Currency, decimals?: number) => string;
}) {
  const isNaira = wallet.currency === "NGN";
  const isUsd = wallet.currency === "USD";
  const bg = isNaira ? "bg-[#EAF8E3]" : isUsd ? "bg-white" : "bg-[#E0F2FE]";

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/wallet/[currency]", params: { currency: wallet.currency } })}
      className={`h-40 w-60 justify-between rounded-3xl border border-line p-5 ${bg}`}
    >
      <View className="flex-row items-center gap-2">
        <Image source={isNaira ? ngFlag : isUsd ? usFlag : gbFlag} style={flagStyle} />
        <Text className="font-manrope-semibold text-sm text-ink">{wallet.currency}</Text>
      </View>
      <Text className="font-manrope text-xs tracking-widest text-muted">•••• {wallet.last4}</Text>
      <View>
        <Text className="font-manrope-bold text-2xl text-ink">
          {money(wallet.balance, wallet.currency)}
        </Text>
        <Text className="mt-1 font-manrope text-xs text-muted">{wallet.label}</Text>
      </View>
    </Pressable>
  );
}

function Skel({ className }: { className: string }) {
  return <View className={`rounded-xl bg-[#E4EAE2] ${className}`} />;
}