import { goBack } from "../../libs/navigation";
import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Check } from "lucide-react-native";
import { wallets, formatMoney, type Currency } from "../../libs/homeData";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };
const NAMES: Record<Currency, string> = {
  NGN: "Nigerian Naira",
  USD: "United States Dollar",
  GBP: "British Pound",
};

export default function ChooseWallet() {
  const choose = (currency: Currency) => {
    if (currency === "NGN") {
      router.replace("/topup/bank");
      return;
    }
    router.replace({ pathname: "/topup/convert", params: { from: currency } });
  };

  return (
    <View className="flex-1 justify-end bg-black/50">
      <Pressable className="flex-1" onPress={() => goBack()} />
      <View className="rounded-t-[32px] bg-white px-6 pb-12 pt-4">
        <View className="mb-6 h-1 w-10 self-center rounded-full bg-line" />
        <Text className="font-manrope-medium text-lg text-ink">Choose wallet</Text>

        <View className="mt-6 gap-6">
          {wallets.map((w) => (
            <Pressable
              key={w.currency}
              onPress={() => choose(w.currency)}
              className="flex-row items-center gap-3"
            >
              <Image source={FLAGS[w.currency]} style={{ width: 32, height: 32, borderRadius: 16 }} />
              <View className="flex-1">
                <Text className="font-manrope-medium text-base text-ink">{NAMES[w.currency]}</Text>
                <Text className="font-manrope text-xs text-muted">
                  Balance {formatMoney(w.balance, w.currency)}
                </Text>
              </View>
              <View className="h-6 w-6 rounded-full border border-line" />
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}