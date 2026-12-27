import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Check, Plus } from "lucide-react-native";
import { Button } from "../../components/Button";

const INK = "#0B0F0C";

const ISSUES = ["Money hasn't arrived", "Wrong amount", "I don't recognise this", "Something else"];

export default function ReportProblem() {
  const insets = useSafeAreaInsets();
  const [issue, setIssue] = useState<string | null>(null);
  const [details, setDetails] = useState("");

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

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Report a problem</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Tell us what went wrong with this transaction</Text>

        {/* TEMPORARY: the reported transaction is fixed to the pending top up until routing passes the real one. */}
        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
            <Plus size={18} color={INK} strokeWidth={1.75} />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">Top up · Bank transfer</Text>
            <Text className="mt-1 font-manrope text-xs text-[#B7791F]">Pending · Today, 10:02</Text>
          </View>
          <Text className="font-manrope-semibold text-base text-ink">₦250,000.00</Text>
        </View>

        <Text className="mt-8 mb-3 font-manrope-medium text-sm text-ink">What's the issue?</Text>
        <View className="gap-3">
          {ISSUES.map((item) => {
            const selected = issue === item;
            return (
              <Pressable
                key={item}
                onPress={() => setIssue(item)}
                className={`flex-row items-center justify-between rounded-2xl border bg-white px-4 py-4 ${
                  selected ? "border-forest" : "border-line"
                }`}
              >
                <Text className="font-manrope text-base text-ink">{item}</Text>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border ${
                    selected ? "border-forest bg-forest" : "border-line"
                  }`}
                >
                  {selected ? <Check size={14} color="#FFFFFF" strokeWidth={2} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Text className="mt-8 mb-2 font-manrope-medium text-sm text-ink">
          Add details <Text className="font-manrope text-muted">(optional)</Text>
        </Text>
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="E.g. I sent it from my GTBank app at 10:00am"
          placeholderTextColor="#9CA3AF"
          multiline
          textAlignVertical="top"
          className="h-32 rounded-2xl border border-line bg-white p-4 font-manrope text-base text-ink"
        />

        <View className="mt-8">
          <Button
            title="Send report"
            variant="forest"
            disabled={!issue}
            onPress={() => router.replace("/help/report-sent")}
          />
        </View>
      </ScrollView>
    </View>
  );
}