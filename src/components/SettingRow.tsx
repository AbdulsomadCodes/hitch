import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ChevronRight, type LucideIcon } from "lucide-react-native";

const INK = "#0B0F0C";
const FOREST = "#06231B";

type Props = {
  Icon: LucideIcon;
  label: string;
  sub?: string;
  right?: ReactNode;
  onPress?: () => void;
  last?: boolean;
  danger?: boolean;
};

export function SettingRow({ Icon, label, sub, right, onPress, last = false, danger = false }: Props) {
  const body = (
    <>
      <View className={`h-10 w-10 items-center justify-center rounded-full ${danger ? "bg-[#FDE4E4]" : "bg-[#DDF5E6]"}`}>
        <Icon size={18} color={danger ? "#D92D20" : FOREST} strokeWidth={1.75} />
      </View>
      <View className="flex-1">
        <Text className={`font-manrope-medium text-base ${danger ? "text-danger" : "text-ink"}`}>{label}</Text>
        {sub ? <Text className="mt-1 font-manrope text-xs text-muted">{sub}</Text> : null}
      </View>
      {right ?? (onPress ? <ChevronRight size={18} color={INK} strokeWidth={1.75} /> : null)}
    </>
  );
  const className = `flex-row items-center gap-3 py-4 ${last ? "" : "border-b border-line"}`;
  return onPress ? (
    <Pressable onPress={onPress} className={className}>{body}</Pressable>
  ) : (
    <View className={className}>{body}</View>
  );
}