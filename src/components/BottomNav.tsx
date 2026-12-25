import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CreditCard, History, House, User, type LucideIcon } from "lucide-react-native";

const items: { key: string; label: string; Icon: LucideIcon }[] = [
  { key: "home", label: "Home", Icon: House },
  { key: "cards", label: "Cards", Icon: CreditCard },
  { key: "history", label: "History", Icon: History },
  { key: "profile", label: "Profile", Icon: User },
];

type Props = {
  active?: string;
  onSelect?: (key: string) => void;
};

export function BottomNav({ active = "home", onSelect }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 flex-row justify-around border-t border-line bg-surface px-4 pt-3"
      style={{ paddingBottom: insets.bottom + 8 }}
    >
      {items.map(({ key, label, Icon }) => {
        const isActive = key === active;
        return (
          <Pressable key={key} onPress={() => onSelect?.(key)} className="items-center gap-1">
            <View
              className={`h-9 w-16 items-center justify-center rounded-full ${
                isActive ? "bg-lime" : ""
              }`}
            >
              <Icon size={20} color="#0B0F0C" strokeWidth={1.75} />
            </View>
            <Text
              className={
                isActive
                  ? "font-manrope-semibold text-xs text-ink"
                  : "font-manrope text-xs text-muted"
              }
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}