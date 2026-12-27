import { goBack } from "../../libs/navigation";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { CardActions } from "../../components/CardActions";
import { CardTxRow } from "../../components/CardTxRow";
import { VirtualCard } from "../../components/VirtualCard";
import { CARD_ACTIVITY, useCard } from "../../libs/cards";

export default function CardDetail() {
  const insets = useSafeAreaInsets();
  const card = useCard();

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}
    >
      <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
        <ChevronLeft size={22} color="#0B0F0C" strokeWidth={1.75} />
      </Pressable>

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">Virtual card</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">{card.currency} card · ending {card.last4}</Text>

      <View className="mt-6">
        <VirtualCard currency={card.currency} last4={card.last4} balance={card.balance} frozen={card.frozen} />
      </View>

      <CardActions />

      {card.frozen ? (
        <View className="mt-6 rounded-2xl bg-[#E9ECE7] p-4">
          <Text className="font-manrope text-sm leading-5 text-ink">
            Your card is frozen. Payments and subscriptions on it will be declined until you unfreeze it.
          </Text>
        </View>
      ) : null}

      <View className="mt-8 rounded-3xl border border-line bg-white p-4">
        <View className="flex-row items-center justify-between pb-2">
          <Text className="font-manrope-medium text-lg text-ink">Card activity</Text>
          <Pressable onPress={() => router.push("/cards/activity")}>
            <Text className="font-manrope text-sm text-muted">See all</Text>
          </Pressable>
        </View>
        {CARD_ACTIVITY.slice(0, 2).map((tx) => (
          <CardTxRow key={tx.id} tx={tx} />
        ))}
      </View>
    </ScrollView>
  );
}