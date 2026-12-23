import { useEffect } from "react";
import { Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Logo } from "../components/Logo";

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace("/(auth)/welcome"), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-night">
      <LinearGradient
        colors={["#8ED83A", "#0E3A1E", "#030805"]}
        locations={[0, 0.45, 0.75]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <View className="flex-row items-center gap-3">
        <Logo size={56} />
        <Text className="text-5xl font-manrope-bold text-white">Hitch.</Text>
      </View>
      <Text className="mt-4 text-center text-base font-manrope text-white/80">
        Naira, dollars and pounds.{"\n"}All in one place.
      </Text>
    </View>
  );
}