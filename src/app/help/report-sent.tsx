import { Image, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../components/Button";

const successBadge = require("../../../assets/images/Component 1.png");

export default function ReportSent() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 justify-between bg-surface px-6"
      style={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 24 }}
    >
      <View>
        <View className="items-center">
          <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Report sent</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm leading-5 text-muted">
            Thanks, Ademola. Our team is looking into your top up. We'll update you in Notifications.
          </Text>
        </View>

        <View className="mt-10 rounded-3xl border border-line bg-white px-5 py-2">
          <Row label="Status" value="Under review" tone="pending" />
          <Row label="Issue" value="Money hasn't arrived" />
          <Row label="Transaction" value="Top up · ₦250,000.00" />
          <Row label="Reference" value="HTK-20481" last />
        </View>
      </View>

      <View className="gap-3">
        <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
        <Button title="Chat with us" variant="secondary" onPress={() => router.push("/help/chat")} />
      </View>
    </View>
  );
}

function Row({
  label,
  value,
  tone = "default",
  last = false,
}: {
  label: string;
  value: string;
  tone?: "default" | "pending";
  last?: boolean;
}) {
  return (
    <View className={`flex-row items-center justify-between py-4 ${last ? "" : "border-b border-line"}`}>
      <Text className="font-manrope text-sm text-muted">{label}</Text>
      <Text className={`font-manrope-medium text-sm ${tone === "pending" ? "text-[#B7791F]" : "text-ink"}`}>
        {value}
      </Text>
    </View>
  );
}