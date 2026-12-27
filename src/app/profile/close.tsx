import { Image, Text, View } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/Button";
import { SettingsScaffold } from "../../components/SettingsScaffold";
import { useCard } from "../../libs/cards";
import { formatMoney, wallets } from "../../libs/homeData";
import { Pressable } from "react-native";
import { X } from "lucide-react-native";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAG = { NGN: ngFlag, USD: usFlag, GBP: gbFlag } as const;

export default function CloseAccount() {
  const card = useCard();

  const rows = [
    ...wallets.map((w) => ({ label: `${w.currency} wallet`, amount: w.balance, text: formatMoney(w.balance, w.currency), flag: FLAG[w.currency] })),
    ...(card.exists ? [{ label: `${card.currency} card`, amount: card.balance, text: formatMoney(card.balance, card.currency), flag: FLAG[card.currency] }] : []),
  ];
  const hasMoney = rows.some((r) => r.amount > 0);

  return (
    <SettingsScaffold
      title="Close your account"
      subtitle="We're sorry to see you go"
      footer={
        <View className="gap-3">
          <Button title="Move my money" variant="forest" onPress={() => router.push("/send")} />
          <Button
            title="Close account"
            variant="secondary"
            disabled={hasMoney}
            onPress={() => router.replace("/(auth)/sign-in")}
          />
          <Pressable onPress={() => router.push("/help/chat")} className="items-center py-2">
            <Text className="font-manrope-medium text-sm text-ink">Talk to support instead</Text>
          </Pressable>
        </View>
      }
    >
      <View className="mt-6 rounded-2xl bg-[#FDF3D6] p-4">
        <Text className="font-manrope text-sm leading-5 text-ink">
          <Text className="font-manrope-semibold">Move your money first.</Text> Your wallets and cards must be empty before we can close your account.
        </Text>
      </View>

      <View className="mt-6 rounded-3xl border border-line bg-white px-5 py-2">
        {rows.map((r, i) => (
          <View key={r.label} className={`flex-row items-center justify-between py-4 ${i < rows.length - 1 ? "border-b border-line" : ""}`}>
            <View className="flex-row items-center gap-3">
              <Image source={r.flag} style={{ width: 32, height: 32, borderRadius: 16 }} />
              <Text className="font-manrope-medium text-base text-ink">{r.label}</Text>
            </View>
            <View className="flex-row items-center gap-3">
              <Text className="font-manrope-medium text-sm text-ink">{r.text}</Text>
              {r.amount > 0 ? (
                <View className="h-6 w-6 items-center justify-center rounded-full bg-[#FDE4E4]">
                  <X size={12} color="#D92D20" strokeWidth={2} />
                </View>
              ) : null}
            </View>
          </View>
        ))}
      </View>

      <Text className="mt-6 font-manrope text-xs leading-5 text-muted">
        Send it to your own bank account, or convert it and withdraw. Closing is permanent: your Hitch tag, cards and account details will stop working.
      </Text>
    </SettingsScaffold>
  );
}