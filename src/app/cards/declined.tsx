import { goBack } from "../../libs/navigation";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, RotateCcw } from "lucide-react-native";
import { Button } from "../../components/Button";
import { useCard } from "../../libs/cards";
import { formatMoney } from "../../libs/homeData";

const DEFAULT_TIME = "4:18pm · 4 Dec 2026";

export default function DeclinedPayment() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const { merchant = "ShopNow", amount = "120" } = useLocalSearchParams<{ merchant?: string; amount?: string }>();
  const price = Number(amount);
  const shortfall = Math.max(price - card.balance, 0);

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color="#0B0F0C" strokeWidth={1.75} />
        </Pressable>

        <View className="mt-8 items-center">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
            <RotateCcw size={34} color="#D92D20" strokeWidth={1.75} />
          </View>
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Payment declined</Text>
          <Text className="mt-2 font-manrope-bold text-3xl text-muted line-through">{formatMoney(price, card.currency)}</Text>
          <Text className="mt-3 px-6 text-center font-manrope text-sm text-muted">
            There wasn't enough money on your card. You weren't charged.
          </Text>
        </View>

        <View className="mt-8 rounded-3xl border border-line bg-white px-5 py-2">
          <Row label="Status" value="Declined" tone="danger" />
          <Row label="Merchant" value={merchant} />
          <Row label="Card" value={`${card.currency} · ending ${card.last4}`} />
          <Row label="Card balance then" value={formatMoney(card.balance, card.currency)} />
          <Row label="Time & Date" value={DEFAULT_TIME} last />
        </View>

        {shortfall > 0 ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              Add at least {formatMoney(shortfall, card.currency)} to your card, then try the payment again on {merchant}.
            </Text>
          </View>
        ) : null}

        <View className="mt-8 gap-3">
          <Button title="Fund card" variant="forest" onPress={() => router.push("/cards/fund")} />
          <Button title="Back to card" variant="secondary" onPress={() => router.replace("/cards")} />
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ label, value, tone = "default", last = false }: { label: string; value: string; tone?: "default" | "danger"; last?: boolean }) {
  return (
    <View className={`flex-row items-center justify-between py-4 ${last ? "" : "border-b border-line"}`}>
      <Text className="font-manrope text-sm text-muted">{label}</Text>
      <Text className={`font-manrope-medium text-sm ${tone === "danger" ? "text-danger" : "text-ink"}`}>{value}</Text>
    </View>
  );
}