import { goBack } from "../../libs/navigation";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Copy, Info, Shield } from "lucide-react-native";
import { Button } from "../../components/Button";

const ngFlag = require("../../../assets/images/svg.png");

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

const account = {
  holder: "Ademola Tiwatope",
  bank: "Hitch Partner Bank",
  number: "8124 5609 37",
};

const comingSoon = () => {};

function DetailRow({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <View className={`flex-row items-center justify-between py-4 ${last ? "" : "border-b border-line"}`}>
      <View className="flex-1">
        <Text className="font-manrope text-xs text-muted">{label}</Text>
        <Text className="mt-1 font-manrope-medium text-base text-ink">{value}</Text>
      </View>
      <Pressable onPress={comingSoon} className="h-9 w-9 items-center justify-center rounded-full bg-[#E9ECE7]">
        <Copy size={16} color={FOREST} strokeWidth={1.75} />
      </Pressable>
    </View>
  );
}

export default function TopUpBank() {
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

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">Top up via bank transfer</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">
        Make a transfer to your NGN account details
      </Text>

      <View className="mt-6 rounded-3xl border border-line bg-white px-4">
        <DetailRow label="Account holder" value={account.holder} />
        <DetailRow label="Bank name" value={account.bank} />
        <DetailRow label="Account number" value={account.number} />
        <View className="py-4">
          <Text className="font-manrope text-xs text-muted">Funds go to</Text>
          <View className="mt-2 flex-row items-center gap-2">
            <Image source={ngFlag} style={{ width: 22, height: 22, borderRadius: 11 }} />
            <Text className="font-manrope-medium text-base text-ink">NGN wallet</Text>
          </View>
        </View>
      </View>

      <View className="mt-6 gap-4">
        <View className="flex-row gap-3">
          <Info size={18} color={MUTED} strokeWidth={1.75} />
          <Text className="flex-1 font-manrope text-sm text-muted">
            Send from any Nigerian bank app. Transfers usually arrive within a few minutes.
          </Text>
        </View>
        <View className="flex-row gap-3">
          <Shield size={18} color={MUTED} strokeWidth={1.75} />
          <Text className="flex-1 font-manrope text-sm text-muted">
            Your balance updates only after our banking partner confirms the deposit.
          </Text>
        </View>
      </View>

      <View className="mt-10 gap-3">
        <Button
          title="I've made the transfer"
          variant="forest"
          onPress={() => router.push("/topup/status?result=checking")}
        />
        <Button title="Share account details" variant="secondary" onPress={comingSoon} />
      </View>
    </ScrollView>
  );
}