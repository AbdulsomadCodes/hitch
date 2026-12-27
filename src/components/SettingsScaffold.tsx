import type { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import type { Href } from "expo-router";
import { goBack } from "../libs/navigation";

const INK = "#0B0F0C";

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  fallback?: Href;
};

export function SettingsScaffold({ title, subtitle, children, footer, fallback = "/profile" }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + (footer ? 24 : 32),
        }}
      >
        <Pressable onPress={() => goBack(fallback)} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>
        <Text className="mt-5 font-manrope-medium text-2xl text-ink">{title}</Text>
        {subtitle ? <Text className="mt-1 font-manrope text-sm text-muted">{subtitle}</Text> : null}
        {children}
      </ScrollView>
      {footer ? (
        <View className="px-6" style={{ paddingBottom: insets.bottom + 24 }}>
          {footer}
        </View>
      ) : null}
    </View>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <Text className="mt-8 mb-2 font-manrope-medium text-xs uppercase tracking-widest text-muted">{children}</Text>
  );
}

export const CARD = "rounded-3xl border border-line bg-white px-4";