import { goBack } from "../libs/navigation";
import { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  title: string;
  subtitle?: string;
  step?: string;
  children: ReactNode;
};

export function AuthScaffold({ title, subtitle, step, children }: Props) {
  return (
    <ScrollView
      className="flex-1 bg-surface"
      contentContainerClassName="px-6 pb-10"
      keyboardShouldPersistTaps="handled"
    >
      <View className="mt-16 flex-row items-center justify-between">
        <Pressable
          onPress={() => goBack()}
          className="h-10 w-10 items-center justify-center rounded-full bg-white"
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={20} color="#0B0F0C" />
        </Pressable>
        {step ? <Text className="text-sm font-manrope text-muted">{step}</Text> : null}
      </View>

      <View className="mt-10">
        <Text className="text-3xl font-manrope-semibold text-ink">{title}</Text>
        {subtitle ? (
          <Text className="mt-1 text-base font-manrope text-muted">{subtitle}</Text>
        ) : null}
      </View>

      <View className="mt-8">{children}</View>
    </ScrollView>
  );
}