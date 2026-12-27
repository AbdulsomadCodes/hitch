import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Plus, Receipt, RefreshCw, WifiOff } from "lucide-react-native";
import { Button } from "../../components/Button";
import { TRANSACTIONS, type Tx } from "../../libs/transactions";

const INK = "#0B0F0C";
const FOREST = "#06231B";

type ScreenState = "loaded" | "loading" | "empty" | "error";
// Switch to "loading", "empty", or "error" to preview each design state.
const DEMO_STATE: ScreenState = "loaded";

type Filter = "All" | "NGN" | "USD" | "GBP";
const FILTERS: Filter[] = ["All", "NGN", "USD", "GBP"];
const GROUPS = ["Today", "Yesterday", "This week"] as const;

const STATUS_TEXT = {
  green: "text-[#15803D]",
  amber: "text-[#B7791F]",
  red: "text-danger",
  muted: "text-muted",
  ink: "text-ink",
};

function Skel({ className }: { className: string }) {
  return <View className={`rounded-xl bg-[#E4EAE2] ${className}`} />;
}

function TxAvatar({ tx }: { tx: Tx }) {
  if (tx.initials) {
    return (
      <View className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: tx.bg }}>
        <Text className="font-manrope-medium text-sm" style={{ color: tx.text }}>
          {tx.initials}
        </Text>
      </View>
    );
  }
  return (
    <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
      {tx.icon === "convert" ? (
        <RefreshCw size={18} color={FOREST} strokeWidth={1.75} />
      ) : (
        <Plus size={18} color={FOREST} strokeWidth={1.75} />
      )}
    </View>
  );
}

function TxRow({ tx }: { tx: Tx }) {
  const amountClass =
    tx.amountTone === "in"
      ? "text-[#15803D]"
      : tx.amountTone === "failed"
      ? "text-muted line-through"
      : "text-ink";

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/activity/[id]", params: { id: tx.id } })}
      className="flex-row items-center gap-3 py-3"
    >
      <TxAvatar tx={tx} />
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{tx.title}</Text>
        <Text className="mt-1 font-manrope text-xs text-muted">{tx.time}</Text>
      </View>
      <View className="items-end">
        <Text className={`font-manrope-medium text-sm ${amountClass}`}>{tx.amount}</Text>
        <Text className={`mt-1 font-manrope text-xs ${STATUS_TEXT[tx.statusTone]}`}>{tx.status}</Text>
      </View>
    </Pressable>
  );
}

export default function ActivityIndex() {
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<ScreenState>(DEMO_STATE);
  const [filter, setFilter] = useState<Filter>("All");

  const visible = TRANSACTIONS.filter((t) => filter === "All" || t.currency === filter);

  return (
    <View className="flex-1 bg-surface">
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

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Recent activity</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">All wallets · last 30 days</Text>

        <View className="mt-5 flex-row gap-2">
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
                <Text className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}>
                  {f === "All" ? "All wallets" : f}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {state === "loading" ? (
          <View className="mt-6 rounded-3xl border border-line bg-white p-4">
            {[0, 1, 2].map((i) => (
              <View key={i} className="mb-4 flex-row items-center gap-3">
                <Skel className="h-12 w-12 rounded-full" />
                <View className="flex-1 gap-2">
                  <Skel className="h-4 w-40" />
                  <Skel className="h-3 w-24" />
                </View>
                <Skel className="h-4 w-16" />
              </View>
            ))}
          </View>
        ) : null}

        {state === "error" ? (
          <View className="mt-16 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
              <WifiOff size={32} color="#D92D20" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-xl text-ink">
              We couldn't load your activity
            </Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              Your money is safe. Check your connection and try again.
            </Text>
            <View className="mt-10 w-full gap-3">
              <Button title="Try again" variant="forest" onPress={() => setState("loaded")} />
              <Button title="Go to home" variant="secondary" onPress={() => router.replace("/dashboard")} />
            </View>
          </View>
        ) : null}

        {state === "empty" ? (
          <View className="mt-16 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#DDF5E6]">
              <Receipt size={32} color={FOREST} strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-xl text-ink">No activity yet</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              When you top up, send, receive or convert money, it'll show up here.
            </Text>
            <View className="mt-10 w-full gap-3">
              <Button title="Top up a wallet" variant="forest" onPress={() => router.push("/topup")} />
              <Button title="Get account details" variant="secondary" onPress={() => router.push("/receive")} />
            </View>
          </View>
        ) : null}

        {state === "loaded" ? (
          <>
            <View className="mt-6 rounded-3xl border border-line bg-white px-4 py-2">
              {visible.length === 0 ? (
                <Text className="py-10 text-center font-manrope text-sm text-muted">
                  No {filter} activity in the last 30 days.
                </Text>
              ) : (
                GROUPS.map((group) => {
                  const items = visible.filter((t) => t.group === group);
                  if (items.length === 0) return null;
                  return (
                    <View key={group} className="pt-3">
                      <Text className="font-manrope-medium text-xs uppercase tracking-widest text-muted">
                        {group}
                      </Text>
                      {items.map((tx) => (
                        <TxRow key={tx.id} tx={tx} />
                      ))}
                    </View>
                  );
                })
              )}
            </View>

            {visible.length > 0 ? (
              <Pressable className="mt-6 items-center" onPress={() => {}}>
                <Text className="font-manrope-medium text-sm text-ink">See full history</Text>
              </Pressable>
            ) : null}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}