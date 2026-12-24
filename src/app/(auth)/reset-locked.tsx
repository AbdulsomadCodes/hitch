import { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/Button";

const LOCK_SECONDS = 30 * 60;

export default function ResetLocked() {
  const [seconds, setSeconds] = useState(LOCK_SECONDS);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <View className="flex-1 justify-between bg-surface px-6 pb-12 pt-32">
      <View className="items-center">
        <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
          <Text className="font-manrope-bold text-3xl text-danger">!</Text>
        </View>
        <Text className="mt-6 text-2xl font-manrope-semibold text-ink">Too many attempts</Text>
        <Text className="mt-3 px-4 text-center font-manrope text-base leading-6 text-muted">
          For your security, password reset is paused. You can request a new code in{" "}
          <Text className="font-manrope-semibold text-ink">{mm}:{ss}</Text>.
        </Text>
      </View>
      <View className="gap-3">
        <Button title="Chat with support" variant="forest" onPress={() => {}} />
        <Button title="Back to sign in" variant="secondary" onPress={() => router.replace("/(auth)/sign-in")} />
      </View>
    </View>
  );
}