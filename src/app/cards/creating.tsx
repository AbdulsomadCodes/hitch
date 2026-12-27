import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check } from "lucide-react-native";
import { createCard, type CardCurrency } from "../../libs/cards";
import { formatMoney } from "../../libs/homeData";

// TEMPORARY: card issuing is simulated for a few seconds
const ISSUE_MS = 2500;

export default function CreatingCard() {
  const insets = useSafeAreaInsets();
  const { currency, amount, paid } = useLocalSearchParams<{ currency?: string; amount?: string; paid?: string }>();
  const cur: CardCurrency = currency === "GBP" ? "GBP" : "USD";
  const value = Number(amount ?? 0);

  useEffect(() => {
    const timer = setTimeout(() => {
      createCard(cur, value);
      router.replace({ pathname: "/cards/ready", params: { paid: paid ?? "0" } });
    }, ISSUE_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-surface px-6" style={{ paddingTop: insets.top }}>
      <View className="h-16 w-16 items-center justify-center rounded-full bg-[#DDF5E6]">
        <ActivityIndicator size="large" color="#06231B" />
      </View>
      <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Creating your card</Text>
      <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
        Please keep the app open. We'll take you to your card as soon as it's ready.
      </Text>

      <View className="mt-10 w-full rounded-3xl border border-line bg-white p-5">
        <View className="flex-row items-center gap-3">
          <View className="h-7 w-7 items-center justify-center rounded-full bg-[#15803D]">
            <Check size={14} color="#FFFFFF" strokeWidth={2} />
          </View>
          <View>
            <Text className="font-manrope-medium text-base text-ink">Payment received</Text>
            <Text className="font-manrope text-xs text-muted">{formatMoney(Number(paid ?? 0), "NGN")} from your NGN wallet</Text>
          </View>
        </View>
        <View className="mt-5 flex-row items-center gap-3">
          <ActivityIndicator size="small" color="#06231B" />
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">Issuing your card</Text>
            <Text className="font-manrope text-xs text-muted">This usually takes a few seconds</Text>
          </View>
        </View>
        <Text className="mt-4 border-l-2 border-line pl-3 font-manrope text-sm text-muted">
          Adding {formatMoney(value, cur)} to your card
        </Text>
      </View>
    </View>
  );
}