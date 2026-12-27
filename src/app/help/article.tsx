import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { Button } from "../../components/Button";

const INK = "#0B0F0C";

const STEPS = [
  {
    title: "Check the account details",
    body: "Make sure you sent to 8124 5609 37 at Hitch Partner Bank, in the name Ademola Tiwatope.",
  },
  {
    title: "Give it a little time",
    body: "Most transfers arrive in minutes. Some banks hold transfers for checks, which can take a few hours.",
  },
  {
    title: "Look for a pending top up",
    body: "If you tapped \"I've made the transfer\", you'll see it as pending in Recent activity until it's confirmed.",
  },
];

export default function HelpArticle() {
  const insets = useSafeAreaInsets();
  const [helpful, setHelpful] = useState<"yes" | "no" | null>(null);

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 32,
        }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope text-xs uppercase tracking-widest text-muted">Top ups</Text>
        <Text className="mt-1 font-manrope-medium text-2xl text-ink">My top up hasn't arrived</Text>

        <View className="mt-6 rounded-3xl border border-line bg-white px-5 py-2">
          {STEPS.map((step, index) => (
            <View key={step.title} className={`flex-row gap-4 py-4 ${index < STEPS.length - 1 ? "border-b border-line" : ""}`}>
              <View className="h-7 w-7 items-center justify-center rounded-full bg-lime">
                <Text className="font-manrope-bold text-xs text-night">{index + 1}</Text>
              </View>
              <View className="flex-1">
                <Text className="font-manrope-medium text-base text-ink">{step.title}</Text>
                <Text className="mt-1 font-manrope text-sm leading-5 text-muted">{step.body}</Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
          <Text className="font-manrope text-sm leading-5 text-ink">
            Please don't send the money again. If it left your bank, it will either arrive in your wallet or be returned to your bank.
          </Text>
        </View>

        <View className="mt-6 flex-row items-center justify-between">
          <Text className="font-manrope text-sm text-ink">Was this helpful?</Text>
          <View className="flex-row gap-2">
            {(["yes", "no"] as const).map((v) => (
              <Pressable
                key={v}
                onPress={() => setHelpful(v)}
                className={`rounded-full border px-5 py-2 ${
                  helpful === v ? "border-forest bg-forest" : "border-line bg-white"
                }`}
              >
                <Text className={`font-manrope-medium text-sm ${helpful === v ? "text-white" : "text-ink"}`}>
                  {v === "yes" ? "Yes" : "No"}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-10 gap-3">
          <Button
            title="Report this top up"
            variant="forest"
            onPress={() => router.push({ pathname: "/help/report", params: { tx: "topup" } })}
          />
          <Button title="Chat with us" variant="secondary" onPress={() => router.push("/help/chat")} />
        </View>
      </ScrollView>
    </View>
  );
}