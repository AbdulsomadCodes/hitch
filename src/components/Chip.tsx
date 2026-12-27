import { Pressable, Text } from "react-native";
import { X } from "lucide-react-native";

type Props = {
  label: string;
  active?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
};

export function Chip({ label, active = false, onPress, onRemove }: Props) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center gap-2 rounded-full border px-4 py-2 ${
        active ? "border-forest bg-forest" : "border-line bg-white"
      }`}
    >
      <Text className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}>{label}</Text>
      {onRemove ? (
        <Pressable onPress={onRemove} hitSlop={8}>
          <X size={14} color={active ? "#FFFFFF" : "#0B0F0C"} strokeWidth={2} />
        </Pressable>
      ) : null}
    </Pressable>
  );
}