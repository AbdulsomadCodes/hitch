import { Pressable, Text, View } from "react-native";
import type { CardTx } from "../libs/cards";

export function CardTxRow({ tx, onPress }: { tx: CardTx; onPress?: () => void }) {
  const amountClass =
    tx.tone === "in" ? "text-[#15803D]" : tx.tone === "declined" ? "text-danger" : "text-ink";

  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 py-3">
      {tx.initials ? (
        <View className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: tx.bg }}>
          <Text className="font-manrope-medium text-sm" style={{ color: tx.text }}>
            {tx.initials}
          </Text>
        </View>
      ) : (
        <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
          <Text className="font-manrope-medium text-lg text-ink">+</Text>
        </View>
      )}
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{tx.title}</Text>
        <Text className="mt-1 font-manrope text-xs text-muted">{tx.sub}</Text>
      </View>
      <Text className={`font-manrope-medium text-sm ${amountClass}`}>{tx.amount}</Text>
    </Pressable>
  );
}