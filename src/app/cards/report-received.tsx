import { Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Clock } from "lucide-react-native";
import { Button } from "../../components/Button";
import { useCard } from "../../libs/cards";

export default function ReportReceived() {
  const insets = useSafeAreaInsets();
  const card = useCard();

  return (
    <View
      className="flex-1 justify-between bg-surface px-6"
      style={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 24 }}
    >
      <View>
        <View className="items-center">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FFF4DB]">
            <Clock size={34} color="#B7791F" strokeWidth={1.75} />
          </View>
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Report received</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm leading-5 text-muted">
            We've frozen your {card.currency} card while we review it. We'll reply in the app within 24 hours.
          </Text>
        </View>

        <View className="mt-10 rounded-3xl border border-line bg-white px-5 py-2">
          <View className="flex-row justify-between border-b border-line py-4">
            <Text className="font-manrope text-sm text-muted">Card</Text>
            <Text className="font-manrope-medium text-sm text-ink">{card.currency} · ending {card.last4}</Text>
          </View>
          <View className="flex-row justify-between border-b border-line py-4">
            <Text className="font-manrope text-sm text-muted">Card status</Text>
            <Text className="font-manrope-medium text-sm text-[#B7791F]">{card.frozen ? "Frozen" : "Active"}</Text>
          </View>
          <View className="flex-row justify-between py-4">
            <Text className="font-manrope text-sm text-muted">Report ID</Text>
            <Text className="font-manrope-medium text-sm text-ink">HCR-2612-0418</Text>
          </View>
        </View>
      </View>

      <View className="gap-3">
        <Button title="Chat with support" variant="forest" onPress={() => router.push("/help/chat")} />
        <Button title="Back to my card" variant="secondary" onPress={() => router.replace("/cards")} />
      </View>
    </View>
  );
}