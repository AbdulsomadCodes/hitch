import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertCircle,
  ArrowDownLeft,
  Bell,
  ChevronLeft,
  Clock,
  RefreshCw,
  ShieldCheck,
  TrendingUp,
} from "lucide-react-native";
import { Button } from "../../components/Button";

const INK = "#0B0F0C";
const FOREST = "#06231B";

type ScreenState = "loaded" | "empty";
// Switch to "empty" to preview the empty inbox.
const DEMO_STATE: ScreenState = "loaded";

type Category = "All" | "Transactions" | "Security & updates";
const CATEGORIES: Category[] = ["All", "Transactions", "Security & updates"];

type Kind = "in" | "pending" | "security" | "convert" | "rate" | "failed";

type Item = {
  id: string;
  group: "Today" | "Earlier";
  category: "Transactions" | "Security & updates";
  kind: Kind;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  // TEMPORARY: routes link to the mock transaction detail screens.
  route: Href;
};

// TEMPORARY: mock notifications. Replace with your notifications API.
const INITIAL_ITEMS: Item[] = [
  { id: "n1", group: "Today", category: "Transactions", kind: "in", title: "₦120,000.00 received", body: "Tunde Salako sent money to your NGN wallet.", time: "9:12am", unread: true, route: { pathname: "/activity/[id]", params: { id: "tunde" } } },
  { id: "n2", group: "Today", category: "Transactions", kind: "pending", title: "Transfer still processing", body: "₦15,000.00 to Emeka Okonkwo is pending. You don't need to send it again.", time: "7:55am", unread: true, route: { pathname: "/activity/[id]", params: { id: "emeka" } } },
  { id: "n3", group: "Today", category: "Security & updates", kind: "security", title: "New sign-in on iPhone 15", body: "Was this you? Check it now to keep your account safe.", time: "6:30am", unread: true, route: "/security" },
  { id: "n4", group: "Earlier", category: "Transactions", kind: "convert", title: "Conversion complete", body: "$100.00 converted to ₦155,000.00.", time: "Yesterday", unread: false, route: { pathname: "/activity/[id]", params: { id: "conversion" } } },
  { id: "n5", group: "Earlier", category: "Security & updates", kind: "rate", title: "Rate update: $1 = ₦1,550", body: "The USD to NGN rate has changed. See today's rates.", time: "Yesterday", unread: false, route: "/dashboard" },
  { id: "n6", group: "Earlier", category: "Transactions", kind: "failed", title: "Payment didn't go through", body: "Your £40.00 to Ifeoma Nwosu failed. No money left your wallet.", time: "Thu", unread: false, route: { pathname: "/activity/[id]", params: { id: "ifeoma" } } },
];

const KIND_STYLE: Record<Kind, { bg: string; Icon: typeof Bell; color: string }> = {
  in: { bg: "bg-[#DDF5E6]", Icon: ArrowDownLeft, color: FOREST },
  pending: { bg: "bg-[#FFF4DB]", Icon: Clock, color: "#B7791F" },
  security: { bg: "bg-[#FDE4E4]", Icon: ShieldCheck, color: "#D92D20" },
  convert: { bg: "bg-[#DDF5E6]", Icon: RefreshCw, color: FOREST },
  rate: { bg: "bg-[#DDF5E6]", Icon: TrendingUp, color: FOREST },
  failed: { bg: "bg-[#FDE4E4]", Icon: AlertCircle, color: "#D92D20" },
};

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const [state] = useState<ScreenState>(DEMO_STATE);
  const [items, setItems] = useState<Item[]>(INITIAL_ITEMS);
  const [category, setCategory] = useState<Category>("All");

  const unread = items.filter((i) => i.unread).length;
  const visible = items.filter((i) => category === "All" || i.category === category);

  const markAllRead = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));

  const open = (item: Item) => {
    setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, unread: false } : i)));
    router.push(item.route);
  };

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
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack()}
            className="h-12 w-12 items-center justify-center rounded-full bg-white"
          >
            <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
          </Pressable>
          {state === "loaded" && unread > 0 ? (
            <Pressable onPress={markAllRead} hitSlop={8}>
              <Text className="font-manrope-medium text-sm text-ink">Mark all as read</Text>
            </Pressable>
          ) : null}
        </View>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Notifications</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          {state === "empty" ? "You're all caught up" : unread > 0 ? `${unread} unread` : "You're all caught up"}
        </Text>

        {state === "empty" ? (
          <View className="mt-16 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#DDF5E6]">
              <Bell size={30} color={FOREST} strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-xl text-ink">No notifications yet</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              We'll let you know when money moves in or out of your wallets, or when something needs your attention.
            </Text>
            <View className="mt-16 w-full">
              <Button title="Go to home" variant="forest" onPress={() => router.replace("/dashboard")} />
            </View>
          </View>
        ) : (
          <>
            <View className="mt-5 flex-row gap-2">
              {CATEGORIES.map((c) => {
                const active = category === c;
                return (
                  <Pressable
                    key={c}
                    onPress={() => setCategory(c)}
                    className={`rounded-full border px-4 py-2 ${
                      active ? "border-forest bg-forest" : "border-line bg-white"
                    }`}
                  >
                    <Text className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}>{c}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View className="mt-6 rounded-3xl border border-line bg-white px-4 py-2">
              {visible.length === 0 ? (
                <Text className="py-10 text-center font-manrope text-sm text-muted">No notifications here.</Text>
              ) : (
                (["Today", "Earlier"] as const).map((group) => {
                  const rows = visible.filter((i) => i.group === group);
                  if (rows.length === 0) return null;
                  return (
                    <View key={group} className="pt-3">
                      <Text className="font-manrope-medium text-xs uppercase tracking-widest text-muted">{group}</Text>
                      {rows.map((item) => {
                        const { bg, Icon, color } = KIND_STYLE[item.kind];
                        return (
                          <Pressable
                            key={item.id}
                            onPress={() => open(item)}
                            className="flex-row gap-3 border-b border-line py-4"
                          >
                            <View className={`h-12 w-12 items-center justify-center rounded-full ${bg}`}>
                              <Icon size={18} color={color} strokeWidth={1.75} />
                            </View>
                            <View className="flex-1">
                              <View className="flex-row items-center justify-between gap-2">
                                <Text className="flex-1 font-manrope-medium text-base text-ink">{item.title}</Text>
                                <Text className="font-manrope text-xs text-muted">{item.time}</Text>
                              </View>
                              <Text className="mt-1 font-manrope text-xs leading-4 text-muted">{item.body}</Text>
                            </View>
                            {item.unread ? <View className="mt-2 h-2 w-2 rounded-full bg-forest" /> : null}
                          </Pressable>
                        );
                      })}
                    </View>
                  );
                })
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}