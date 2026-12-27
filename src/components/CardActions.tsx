import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Eye, Lock, Plus, Settings, Unlock, Upload } from "lucide-react-native";
import { toggleFrozen, useCard } from "../libs/cards";

const FOREST = "#06231B";
const LIME = "#B5F93E";

function Action({
  label,
  onPress,
  active = false,
  children,
}: {
  label: string;
  onPress: () => void;
  active?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Pressable onPress={onPress} className="w-16 items-center gap-2">
      <View className={`h-14 w-14 items-center justify-center rounded-full ${active ? "bg-forest" : "bg-[#E9ECE7]"}`}>
        {children}
      </View>
      <Text className="font-manrope text-xs text-ink">{label}</Text>
    </Pressable>
  );
}

export function CardActions() {
  const { frozen } = useCard();
  const Icon = frozen ? Unlock : Lock;

  return (
    <View className="mt-6 flex-row justify-between">
      <Action label="Fund" onPress={() => router.push("/cards/fund")}>
        <Plus size={20} color={FOREST} strokeWidth={1.75} />
      </Action>
      <Action label="Withdraw" onPress={() => {}}>
        <Upload size={20} color={FOREST} strokeWidth={1.75} />
      </Action>
      <Action label="Details" onPress={() => router.push("/cards/details")}>
        <Eye size={20} color={FOREST} strokeWidth={1.75} />
      </Action>
      <Action label={frozen ? "Unfreeze" : "Freeze"} onPress={toggleFrozen} active={frozen}>
        <Icon size={20} color={frozen ? LIME : FOREST} strokeWidth={1.75} />
      </Action>
      <Action label="Manage" onPress={() => router.push("/cards/manage")}>
        <Settings size={20} color={FOREST} strokeWidth={1.75} />
      </Action>
    </View>
  );
}