import { Pressable, View } from "react-native";

export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  return (
    <Pressable
      onPress={() => onChange(!value)}
      className={`h-7 w-12 justify-center rounded-full px-1 ${value ? "items-end bg-forest" : "items-start bg-line"}`}
    >
      <View className={`h-5 w-5 rounded-full ${value ? "bg-lime" : "bg-white"}`} />
    </Pressable>
  );
}