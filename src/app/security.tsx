import { goBack } from "../libs/navigation";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Stack, router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ChevronLeft,
  Clock,
  KeyRound,
  MapPin,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react-native";
import { Button } from "../components/Button";

const INK = "#0B0F0C";
const MUTED = "#6B7280";

type Decision = "pending" | "confirmed" | "secured";

export default function SecurityAlert() {
  const insets = useSafeAreaInsets();
  const [decision, setDecision] = useState<Decision>("pending");

  return (
    <View
      className="flex-1 bg-surface px-6"
      style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 24 }}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <Pressable
        onPress={() => goBack()}
        className="h-12 w-12 items-center justify-center rounded-full bg-white"
      >
        <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
      </Pressable>

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">Security alert</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">
        We noticed a new sign-in to your account
      </Text>

      {decision === "pending" ? (
        <>
          <View className="mt-10 items-center">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E4]">
              <ShieldCheck size={28} color="#D92D20" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Was this you?</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              Someone signed in to your Hitch account on a device we haven't seen before.
            </Text>
          </View>

          <View className="mt-8 rounded-3xl border border-line bg-white px-5 py-2">
            <Row icon={Smartphone} label="Device" value="iPhone 15" />
            <Row icon={MapPin} label="Location" value="Lagos, Nigeria (approx.)" />
            <Row icon={Clock} label="Time & Date" value="6:30am · 8 Dec 2026" />
            <Row icon={KeyRound} label="Sign-in method" value="Passcode" last />
          </View>

          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              If it wasn't you, we'll sign that device out, freeze outgoing payments and ask you to set a new PIN.
            </Text>
          </View>

          <View className="mt-auto gap-3">
            <Button
              title="Yes, it was me"
              variant="forest"
              onPress={() => setDecision("confirmed")}
            />
            <Button
              title="No, secure my account"
              variant="danger"
              onPress={() => setDecision("secured")}
            />
          </View>
        </>
      ) : null}

      {decision === "confirmed" ? (
        <View className="flex-1 items-center justify-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#DDF5E6]">
            <ShieldCheck size={28} color="#15803D" strokeWidth={1.75} />
          </View>
          <Text className="mt-6 font-manrope-semibold text-xl text-ink">Thanks for confirming</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
            We've marked this sign-in as yours. You don't need to do anything else.
          </Text>
          <View className="mt-10 w-full">
            <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
          </View>
        </View>
      ) : null}

      {decision === "secured" ? (
        <View className="flex-1 items-center justify-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E4]">
            <KeyRound size={28} color="#D92D20" strokeWidth={1.75} />
          </View>
          <Text className="mt-6 font-manrope-semibold text-xl text-ink">Your account is secured</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
            We've signed that device out and paused outgoing payments. Set a new PIN to continue.
          </Text>
          <View className="mt-10 w-full gap-3">
            <Button
              title="Set a new PIN"
              variant="forest"
              onPress={() => router.push("/(auth)/create-pin")}
            />
            <Button title="Go to home" variant="secondary" onPress={() => router.replace("/dashboard")} />
          </View>
        </View>
      ) : null}
    </View>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  last = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View
      className={`flex-row items-center justify-between py-4 ${last ? "" : "border-b border-line"}`}
    >
      <View className="flex-row items-center gap-3">
        <Icon size={16} color={MUTED} strokeWidth={1.75} />
        <Text className="font-manrope text-sm text-muted">{label}</Text>
      </View>
      <Text className="font-manrope-medium text-sm text-ink">{value}</Text>
    </View>
  );
}