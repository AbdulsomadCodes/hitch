import { Image, Text, View } from "react-native";
import { formatMoney } from "../libs/homeData";
import type { CardCurrency } from "../libs/cards";

const logo = require("../../assets/images/HITCH.2 1.png");
const usFlag = require("../../assets/images/us.png");
const gbFlag = require("../../assets/images/uk.png");
const chip = require("../../assets/images/chip.png");

type Props = {
  currency: CardCurrency;
  last4?: string;
  balance?: number;
  frozen?: boolean;
  numberText?: string;
};

export function VirtualCard({ currency, last4 = "", balance, frozen = false, numberText }: Props) {
  const isGbp = currency === "GBP";
  const number = numberText ?? `•••• •••• •••• ${last4}`;

  return (
    <View
      className={`overflow-hidden rounded-3xl p-5 ${isGbp ? "bg-[#4FC3F7]" : "bg-forest"}`}
      style={{ aspectRatio: 1.6 }}
    >
      <View className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
      <View className="absolute -bottom-16 right-10 h-40 w-40 rounded-full bg-white/10" />

       {/* Chip */}
      <Image
        source={chip}
        resizeMode="contain"
        style={{ position: "absolute", right: 20, top: 64, width: 38, height: 30 }}
      />

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Image source={logo} style={{ width: 22, height: 22 }} resizeMode="contain" />
          <Text className="font-manrope-bold text-base text-white">Hitch.</Text>
        </View>
        <View className="flex-row items-center gap-2 rounded-full bg-white/90 px-3 py-1">
          <Image source={isGbp ? gbFlag : usFlag} style={{ width: 16, height: 16, borderRadius: 8 }} />
          <Text className="font-manrope-medium text-xs text-ink">{currency}</Text>
        </View>
      </View>

      {balance !== undefined ? (
        <View className="mt-4">
          <Text className="font-manrope text-xs text-white/70">Card balance</Text>
          <Text className="font-manrope-bold text-xl text-white">{formatMoney(balance, currency)}</Text>
        </View>
      ) : null}

      <View className="flex-1" />

      <Text className="font-manrope text-base tracking-widest text-white">{number}</Text>
      <View className="mt-3 flex-row items-center justify-between">
        <Text className="font-manrope text-xs text-white/70">ADEMOLA TIWATOPE   EXP 12/29</Text>
        <View className="flex-row">
          <View className="h-6 w-6 rounded-full bg-[#EB001B]" />
          <View className="-ml-2 h-6 w-6 rounded-full bg-[#F79E1B]" />
        </View>
      </View>

      {frozen ? (
        <View className="absolute inset-0 items-center justify-center bg-[#1F2A24]/60">
          <View className="rounded-full bg-white px-4 py-2">
            <Text className="font-manrope-medium text-sm text-ink">Frozen</Text>
          </View>
        </View>
      ) : null}
    </View>
  );
}