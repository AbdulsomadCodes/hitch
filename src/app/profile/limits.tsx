import { Text, View } from "react-native";
import { Check } from "lucide-react-native";
import { Button } from "../../components/Button";
import { SettingsScaffold, CARD } from "../../components/SettingsScaffold";
import { USER } from "../../libs/profile";

const TIERS = [
  { n: 1, title: "Tier 1 · Basic", sub: "Phone number and BVN", state: "done" as const },
  { n: 2, title: "Tier 2 · Verified", sub: "Face verification", state: "current" as const },
  { n: 3, title: "Tier 3 · Premium", sub: "Proof of address", state: "next" as const },
];

const limit = (n: number) => `₦${n.toLocaleString("en-US")}`;

export default function Limits() {
  const used = Math.min(USER.sentToday / USER.dailyLimit, 1) * 100;

  return (
    <SettingsScaffold
      title="Limits & verification"
      subtitle={`You're on Tier ${USER.tier} of 3`}
      footer={
        <View>
          <Button title="Upgrade to Tier 3" variant="forest" onPress={() => {}} />
          <Text className="mt-3 text-center font-manrope text-xs text-muted">
            Raise your daily limit to {limit(20000000)}
          </Text>
        </View>
      }
    >
      <View className={`mt-6 ${CARD} py-2`}>
        {TIERS.map((t, i) => (
          <View key={t.n} className={`flex-row items-center gap-3 py-4 ${i < 2 ? "border-b border-line" : ""}`}>
            <View
              className={`h-8 w-8 items-center justify-center rounded-full ${
                t.state === "done" ? "bg-[#15803D]" : t.state === "current" ? "bg-lime" : "border border-dashed border-muted"
              }`}
            >
              {t.state === "done" ? (
                <Check size={14} color="#FFFFFF" strokeWidth={2} />
              ) : (
                <Text className="font-manrope-bold text-xs text-night">{t.n}</Text>
              )}
            </View>
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className={`font-manrope-medium text-base ${t.state === "next" ? "text-muted" : "text-ink"}`}>{t.title}</Text>
                {t.state === "current" ? (
                  <View className="rounded-full bg-[#DDF5E6] px-2 py-0.5">
                    <Text className="font-manrope text-xs text-[#15803D]">You're here</Text>
                  </View>
                ) : null}
              </View>
              <Text className="mt-1 font-manrope text-xs text-muted">{t.sub}</Text>
            </View>
          </View>
        ))}
      </View>

      <View className="mt-6 rounded-3xl bg-forest p-5">
        <View className="flex-row items-center justify-between">
          <Text className="font-manrope text-sm text-white/80">Sent today</Text>
          <Text className="font-manrope-medium text-sm text-white">
            {limit(USER.sentToday)} of {limit(USER.dailyLimit)}
          </Text>
        </View>
        <View className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
          <View className="h-2 rounded-full bg-lime" style={{ width: `${used}%` }} />
        </View>
        <Text className="mt-3 font-manrope text-xs text-white/70">Resets at midnight</Text>
      </View>

      <View className={`mt-6 ${CARD} py-2`}>
        <Text className="pt-3 pb-1 font-manrope-medium text-base text-ink">Your Tier 2 limits</Text>
        {[
          ["Daily send limit", limit(5000000)],
          ["Single transfer", limit(1000000)],
          ["Card spend per day", "$5,000 · £4,000"],
          ["Wallet balance", "No limit"],
        ].map(([label, value], i, arr) => (
          <View key={label} className={`flex-row items-center justify-between py-4 ${i < arr.length - 1 ? "border-b border-line" : ""}`}>
            <Text className="font-manrope text-sm text-muted">{label}</Text>
            <Text className="font-manrope-medium text-sm text-ink">{value}</Text>
          </View>
        ))}
      </View>
    </SettingsScaffold>
  );
}