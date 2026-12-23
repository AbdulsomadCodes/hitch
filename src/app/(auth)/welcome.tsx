import { Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";

export default function Welcome() {
  return (
    <View className="flex-1 bg-night px-6">
      <LinearGradient
        colors={["#8ED83A", "#0E3A1E", "#030805"]}
        locations={[0, 0.45, 0.75]}
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 480 }}
      />
      <View className="flex-1 items-center justify-center">
        <Logo variant="icon" size={64} />
        <Text className="mt-6 text-2xl font-manrope-semibold text-white">
          Welcome to Hitch.
        </Text>
        <Text className="mt-2 text-base font-manrope text-white/70">
          Let's get you started
        </Text>
      </View>
      <View className="gap-3 pb-12">
        <Button
          title="Sign in"
          variant="lime"
          onPress={() => router.push("/(auth)/sign-in")}
        />
        <Button
          title="Sign up"
          variant="outlineDark"
          onPress={() => router.push("/(auth)/sign-up")}
        />
      </View>
    </View>
  );
}