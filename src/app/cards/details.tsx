import { goBack } from "../../libs/navigation";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Copy, Eye, ShieldCheck } from "lucide-react-native";
import { Button } from "../../components/Button";
import { VirtualCard } from "../../components/VirtualCard";
import { useCard } from "../../libs/cards";

const FOREST = "#06231B";
const CVV = "458"; // TEMPORARY: replace with the value from your card provider

export default function CardDetails() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const number = `5592 4928 0831 ${card.last4}`;

  const rows: { label: string; value: string; copy?: boolean }[] = [
    { label: "Name on card", value: "ADEMOLA TIWATOPE" },
    { label: "Card number", value: number, copy: true },
    { label: "Expiry date", value: "12/29" },
    { label: "CVV", value: CVV, copy: true },
    { label: "Billing address", value: "1801 Main St., Kansas City" },
    { label: "City, state, ZIP", value: "MO 64108, United States" },
  ];

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 120 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color="#0B0F0C" strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Card details</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Use these to pay online</Text>

        <View className="mt-6">
          <VirtualCard currency={card.currency} numberText={number} frozen={card.frozen} />
        </View>

        <View className="mt-6 rounded-3xl border border-line bg-white px-5 py-2">
          {rows.map((row, i) => (
            <View
              key={row.label}
              className={`flex-row items-center justify-between py-4 ${i < rows.length - 1 ? "border-b border-line" : ""}`}
            >
              <Text className="font-manrope text-sm text-muted">{row.label}</Text>
              <View className="flex-row items-center gap-2">
                <Text className="font-manrope-medium text-sm text-ink">{row.value}</Text>
                {row.copy ? (
                  <Pressable onPress={() => Clipboard.setStringAsync(row.value)} hitSlop={8}>
                    <Copy size={16} color={FOREST} strokeWidth={1.75} />
                  </Pressable>
                ) : null}
              </View>
            </View>
          ))}
        </View>

        <View className="mt-4 flex-row gap-2">
          <ShieldCheck size={16} color="#6B7280" strokeWidth={1.75} />
          <Text className="flex-1 font-manrope text-xs leading-5 text-muted">
            Hitch will never ask for your CVV. Only enter it on checkout pages you trust.
          </Text>
        </View>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 24 }}>
        <Button title="Hide details" variant="forest" onPress={() => goBack()} />
      </View>
    </View>
  );
}