import { Image, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../components/Button";
import { VirtualCard } from "../../components/VirtualCard";
import { useCard } from "../../libs/cards";
import { formatMoney } from "../../libs/homeData";

const successBadge = require("../../../assets/images/Component 1.png");

export default function CardReady() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const { paid } = useLocalSearchParams<{ paid?: string }>();

  return (
    <View className="flex-1 justify-between bg-surface px-6" style={{ paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }}>
      <View>
        <View className="items-center">
          <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Your card is ready</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm leading-5 text-muted">
            Your {card.currency} card has {formatMoney(card.balance, card.currency)} on it. Use it anywhere online that accepts cards.
          </Text>
        </View>

        <View className="mt-8">
          <VirtualCard currency={card.currency} last4={card.last4} balance={card.balance} />
        </View>

        <View className="mt-6 rounded-3xl border border-line bg-white px-5 py-2">
          <View className="flex-row justify-between py-4">
            <Text className="font-manrope text-sm text-muted">Card</Text>
            <Text className="font-manrope-medium text-sm text-ink">{card.currency} · ending {card.last4}</Text>
          </View>
          <View className="flex-row justify-between border-t border-line py-4">
            <Text className="font-manrope text-sm text-muted">Paid</Text>
            <Text className="font-manrope-medium text-sm text-ink">
              {formatMoney(Number(paid ?? 0), "NGN")} incl. $2.00 fee
            </Text>
          </View>
        </View>
      </View>

      <View className="gap-3">
        <Button title="Go to my card" variant="forest" onPress={() => router.replace("/cards")} />
        <Button title="See card details" variant="secondary" onPress={() => router.replace("/cards/details")} />
      </View>
    </View>
  );
}