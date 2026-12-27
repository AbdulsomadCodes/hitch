import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronLeft } from "lucide-react-native";
import { Button } from "../../components/Button";
import { VirtualCard } from "../../components/VirtualCard";
import type { CardCurrency } from "../../libs/cards";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");

const OPTIONS: { code: CardCurrency; title: string; body: string; flag: number }[] = [
  { code: "USD", title: "US Dollar card", body: "Best for most online stores", flag: usFlag },
  { code: "GBP", title: "British Pound card", body: "For UK stores and subscriptions", flag: gbFlag },
];

export default function ChooseCard() {
  const insets = useSafeAreaInsets();
  const [currency, setCurrency] = useState<CardCurrency>("USD");

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 120 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color="#0B0F0C" strokeWidth={1.75} />
        </Pressable>
        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Choose your card</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Swipe or pick a currency</Text>

        <View className="mt-6">
          <VirtualCard currency={currency} numberText="•••• •••• •••• ••••" />
        </View>

        <Text className="mt-8 mb-3 font-manrope-medium text-sm text-ink">Card currency</Text>
        <View className="gap-3">
          {OPTIONS.map((o) => {
            const selected = currency === o.code;
            return (
              <Pressable
                key={o.code}
                onPress={() => setCurrency(o.code)}
                className={`flex-row items-center gap-4 rounded-2xl border bg-white p-4 ${selected ? "border-ink" : "border-line"}`}
              >
                <Image source={o.flag} style={{ width: 36, height: 36, borderRadius: 18 }} />
                <View className="flex-1">
                  <Text className="font-manrope-medium text-base text-ink">{o.title}</Text>
                  <Text className="mt-1 font-manrope text-xs text-muted">{o.body}</Text>
                </View>
                <View className={`h-6 w-6 items-center justify-center rounded-full border ${selected ? "border-forest bg-forest" : "border-line"}`}>
                  {selected ? <Check size={14} color="#FFFFFF" strokeWidth={2} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
        <Text className="mt-4 font-manrope text-xs text-muted">
          You can have one dollar card and one pound card. Each has its own balance.
        </Text>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 24 }}>
        <Button
          title="Continue"
          variant="forest"
          onPress={() => router.push({ pathname: "/cards/fund", params: { currency } })}
        />
      </View>
    </View>
  );
}