import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { CardTxRow } from "../../components/CardTxRow";
import { CARD_ACTIVITY, useCard, type CardTx } from "../../libs/cards";
import { formatMoney } from "../../libs/homeData";

const INK = "#0B0F0C";
const FILTERS = ["All", "Payments", "Funding", "Declined"] as const;
type Filter = (typeof FILTERS)[number];
const KIND_FOR: Record<Filter, CardTx["kind"] | null> = {
  All: null,
  Payments: "payment",
  Funding: "funding",
  Declined: "declined",
};
const GROUPS = ["Today", "Yesterday", "Earlier this month"] as const;

export default function CardActivity() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const [filter, setFilter] = useState<Filter>("All");

  const kind = KIND_FOR[filter];
  const visible = CARD_ACTIVITY.filter((t) => !kind || t.kind === kind);
  const added = CARD_ACTIVITY.filter((t) => t.kind === "funding").reduce(
    (sum, t) => sum + Number(t.amount.replace(/[^0-9.]/g, "")),
    0
  );

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}
    >
      <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
        <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
      </Pressable>

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">Card activity</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">{card.currency} card · ending {card.last4}</Text>

      <View className="mt-5 flex-row gap-2">
        {FILTERS.map((f) => {
          const active = filter === f;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 ${active ? "border-forest bg-forest" : "border-line bg-white"}`}
            >
              <Text className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}>{f}</Text>
            </Pressable>
          );
        })}
      </View>

      <View className="mt-5 flex-row rounded-3xl bg-forest p-5">
        <View className="flex-1">
          <Text className="font-manrope text-xs text-white/70">December · spent</Text>
          <Text className="mt-1 font-manrope-bold text-xl text-white">{formatMoney(card.spent, card.currency)}</Text>
        </View>
        <View className="w-px bg-white/20" />
        <View className="flex-1 pl-5">
          <Text className="font-manrope text-xs text-white/70">December · added</Text>
          <Text className="mt-1 font-manrope-bold text-xl text-lime">{formatMoney(added, card.currency)}</Text>
        </View>
      </View>

      <View className="mt-5 rounded-3xl border border-line bg-white px-4 py-2">
        {visible.length === 0 ? (
          <Text className="py-10 text-center font-manrope text-sm text-muted">No {filter.toLowerCase()} activity.</Text>
        ) : (
          GROUPS.map((group) => {
            const rows = visible.filter((t) => t.group === group);
            if (rows.length === 0) return null;
            return (
              <View key={group} className="pt-3">
                <Text className="font-manrope-medium text-xs uppercase tracking-widest text-muted">{group}</Text>
                {rows.map((tx) => (
                  <CardTxRow
                    key={tx.id}
                    tx={tx}
                    onPress={
                      tx.kind === "declined"
                        ? () => router.push({ pathname: "/cards/declined", params: { merchant: tx.merchant ?? tx.title, amount: "120" } })
                        : undefined
                    }
                  />
                ))}
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}