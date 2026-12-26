import { Image, Pressable, Text, View, type ImageSourcePropType } from "react-native";

type Variant = "lime" | "forest" | "outline" | "outlineDark" | "secondary" | "danger";

const container: Record<Variant, string> = {
  lime: "bg-lime",
  forest: "bg-forest",
  outline: "border border-ink bg-transparent",
  outlineDark: "border border-white bg-transparent",
  secondary: "bg-disabled",
  danger: "bg-danger",
};

const label: Record<Variant, string> = {
  lime: "text-night",
  forest: "text-white",
  outline: "text-ink",
  outlineDark: "text-white",
  secondary: "text-ink",
  danger: "text-white",
};

type Props = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  disabled?: boolean;
  icon?: ImageSourcePropType;
};

export function Button({ title, onPress, variant = "forest", disabled = false, icon }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`h-14 items-center justify-center rounded-full ${
        disabled ? "bg-disabled" : container[variant]
      } active:opacity-80`}
    >
      <View className="flex-row items-center justify-center gap-3">
        {icon ? <Image source={icon} style={{ width: 20, height: 20 }} resizeMode="contain" /> : null}
        <Text className={`font-manrope-semibold text-base ${disabled ? "text-muted" : label[variant]}`}>
          {title}
        </Text>
      </View>
    </Pressable>
  );
}