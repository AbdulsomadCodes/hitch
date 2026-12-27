import { goBack } from "../../libs/navigation";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Plus, RefreshCw } from "lucide-react-native";
import { Button } from "../../components/Button";
import { TRANSACTIONS } from "../../libs/transactions";

const INK = "#0B0F0C";
const FOREST = "#06231B";

const PILL_BG = {
  green: "bg-[#DDF5E6]",
  amber: "bg-[#FFF4DB]",
  red: "bg-[#FDE4E4]",
  muted: "bg-[#E9ECE7]",
  ink: "bg-[#E9ECE7]",
};
const PILL_TEXT = {
  green: "text-[#15803D]",
  amber: "text-[#B7791F]",
  red: "text-danger",
  muted: "text-muted",
  ink: "text-ink",
};

// Routes the action buttons to the matching flow
function runAction(label: string) {
  switch (label) {
    case "Send again":
    case "Try again":
      router.push("/send");
      return;
    case "Convert again":
      router.push("/topup/convert");
      return;
    case "View wallet":
      router.push({ pathname: "/wallet/[currency]", params: { currency: "NGN" } });
      return;
    case "Go to home":
    case "Done":
      router.replace("/dashboard");
      return;
    default:
      return;
  }
}

export default function ActivityDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const tx = TRANSACTIONS.find((t) => t.id === id);

  if (!tx) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text className="font-manrope-medium text-base text-ink">This transaction couldn't be found.</Text>
        <View className="mt-6 w-full">
          <Button title="Back to activity" variant="forest" onPress={() => goBack()} />
        </View>
      </View>
    );
  }

  const failed = tx.amountTone === "failed";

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
        <Pressable
          onPress={() => goBack()}
          className="h-12 w-12 items-center justify-center rounded-full bg-white"
        >
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Transaction details</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">{tx.subhead}</Text>

        <View className="mt-8 items-center">
          {tx.initials ? (
            <View className="h-16 w-16 items-center justify-center rounded-full" style={{ backgroundColor: tx.bg }}>
              <Text className="font-manrope-medium text-base" style={{ color: tx.text }}>
                {tx.initials}
              </Text>
            </View>
          ) : (
            <View className="h-16 w-16 items-center justify-center rounded-full bg-[#DDF5E6]">
              {tx.icon === "convert" ? (
                <RefreshCw size={24} color={FOREST} strokeWidth={1.75} />
              ) : (
                <Plus size={24} color={FOREST} strokeWidth={1.75} />
              )}
            </View>
          )}

          <Text className="mt-4 font-manrope text-base text-ink">{tx.headline}</Text>
          <Text
            className={`mt-2 font-manrope-bold text-4xl ${
              failed ? "text-muted line-through" : "text-ink"
            }`}
          >
            {tx.amount}
          </Text>
          <View className={`mt-3 rounded-full px-3 py-1 ${PILL_BG[tx.statusTone]}`}>
            <Text className={`font-manrope-medium text-xs ${PILL_TEXT[tx.statusTone]}`}>{tx.status}</Text>
          </View>
        </View>

        <View className="mt-8 rounded-3xl border border-line bg-white px-5 py-2">
          {tx.rows.map((row, index) => (
            <View
              key={row.label}
              className={`flex-row items-center justify-between gap-4 py-4 ${
                index < tx.rows.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <Text className="font-manrope text-sm text-muted">{row.label}</Text>
              <Text
                className={`flex-1 text-right font-manrope-medium text-sm ${
                  row.tone === "danger" ? "text-danger" : "text-ink"
                }`}
              >
                {row.value}
              </Text>
            </View>
          ))}
        </View>

        {tx.footnote ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">{tx.footnote}</Text>
          </View>
        ) : null}

        <View className="mt-8 gap-3">
          <Button
            title={tx.primary}
            variant="forest"
            onPress={() => runAction(tx.primary)}
          />
          <Button
            title={tx.secondary}
            variant="secondary"
            onPress={() => runAction(tx.secondary)}
          />
        </View>
      </ScrollView>
    </View>
  );
}