import { goBack } from "../../libs/navigation";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, Copy, Zap } from "lucide-react-native";
import { formatMoney, wallets, type Currency } from "../../libs/homeData";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };
const NAMES: Record<Currency, string> = {
  NGN: "Nigerian Naira",
  USD: "US dollar",
  GBP: "British Pound",
};

const INK = "#0B0F0C";
const FOREST = "#06231B";

export default function ReceiveIndex() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-surface"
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

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">Receive money</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">Which wallet do you want to receive into?</Text>

      <View className="mt-6 gap-3">
        {wallets.map((w) => (
          <Pressable
            key={w.currency}
            onPress={() =>
              router.push({ pathname: "/receive/[currency]", params: { currency: w.currency } })
            }
            className="flex-row items-center gap-4 rounded-2xl border border-line bg-white p-4"
          >
            <Image source={FLAGS[w.currency]} style={{ width: 40, height: 40, borderRadius: 20 }} />
            <View className="flex-1">
              <Text className="font-manrope-medium text-base text-ink">{w.currency} wallet</Text>
              <Text className="mt-1 font-manrope text-xs text-muted">
                {NAMES[w.currency]} · {formatMoney(w.balance, w.currency)}
              </Text>
            </View>
            <ChevronRight size={18} color={INK} strokeWidth={1.75} />
          </Pressable>
        ))}
      </View>

      <View className="mt-6 flex-row items-center gap-3 rounded-2xl bg-[#EEF2EC] p-4">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
          <Zap size={18} color={FOREST} strokeWidth={1.75} />
        </View>
        <View className="flex-1">
          <Text className="font-manrope-medium text-sm text-ink">Getting paid by a Hitch user?</Text>
          <Text className="mt-1 font-manrope text-xs text-muted">
            They can send to @ademola.t instantly, for free.
          </Text>
        </View>
        <Copy size={18} color={INK} strokeWidth={1.75} />
      </View>
    </ScrollView>
  );
}