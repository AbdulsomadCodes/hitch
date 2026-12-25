import { Stack } from "expo-router";

export default function TopUpLayout() {
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }}>
      <Stack.Screen
        name="index"
        options={{ presentation: "transparentModal", animation: "slide_from_bottom" }}
      />
    </Stack>
  );
}