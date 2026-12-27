import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Lock } from "lucide-react-native";
import { Button } from "../../components/Button";
import { freezeCard, useCard } from "../../libs/cards";

const ISSUES = [
  { title: "I don't recognise a payment", sub: "Someone may have used my card" },
  { title: "My card details may be exposed", sub: "I shared them or saw them on a fake site" },
  { title: "I was charged but the payment failed", sub: "Money left my card, nothing arrived" },
  { title: "I need to cancel a recurring payment", sub: "I no longer want to be charged" },
  { title: "I was charged the wrong amount", sub: "The amount is different from what I expected" },
  { title: "Something else", sub: "Tell us below" },
];

export default function ReportCard() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const [selected, setSelected] = useState(1);
  const [details, setDetails] = useState("");

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color="#0B0F0C" strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Report a problem</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">{card.currency} card · ending {card.last4}</Text>

        <View className="mt-6 rounded-3xl border border-line bg-white px-4">
          {ISSUES.map((issue, i) => {
            const on = selected === i;
            return (
              <Pressable
                key={issue.title}
                onPress={() => setSelected(i)}
                className={`flex-row items-center justify-between py-4 ${i < ISSUES.length - 1 ? "border-b border-line" : ""}`}
              >
                <View className="flex-1 pr-4">
                  <Text className="font-manrope-medium text-base text-ink">{issue.title}</Text>
                  <Text className="mt-1 font-manrope text-xs text-muted">{issue.sub}</Text>
                </View>
                <View className={`h-6 w-6 items-center justify-center rounded-full border-2 ${on ? "border-forest" : "border-line"}`}>
                  {on ? <View className="h-3 w-3 rounded-full bg-forest" /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text className="mt-6 mb-2 font-manrope text-sm text-ink">Tell us more (optional)</Text>
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="For example, the payment name and date"
          placeholderTextColor="#9CA3AF"
          multiline
          textAlignVertical="top"
          className="h-28 rounded-2xl border border-line bg-white p-4 font-manrope text-base text-ink"
        />

        <View className="mt-4 flex-row items-center gap-3 rounded-2xl bg-[#EEF9F1] p-4">
          <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
            <Lock size={14} color="#06231B" strokeWidth={1.75} />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-sm text-ink">We'll freeze this card while we look into it</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">You can still use your wallets. We'll unfreeze it when it's safe.</Text>
          </View>
        </View>

        <View className="mt-8">
          <Button
            title="Send report"
            variant="forest"
            onPress={() => {
              freezeCard();
              router.replace("/cards/report-received");
            }}
          />
        </View>
      </ScrollView>
    </View>
  );
}