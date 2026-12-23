import { Text, View } from "react-native";
import { Stack } from "expo-router";

export default function Dashboard() {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View className="flex-1 items-center justify-center bg-surface">
        <Text className="font-manrope-semibold text-2xl text-ink">Welcome to Hitch</Text>
        <Text className="mt-2 font-manrope text-base text-muted">Dashboard coming next</Text>
      </View>
    </>
  );
}