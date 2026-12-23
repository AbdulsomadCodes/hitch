import { useRef, type ComponentRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (value: string) => void;
  length?: number;
};

export function PinInput({ value, onChangeText, length = 6 }: Props) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const activeIndex = Math.min(value.length, length - 1);

  return (
    <>
      <Pressable onPress={() => inputRef.current?.focus()} className="flex-row justify-between">
        {Array.from({ length }).map((_, i) => {
          const isActive = i === activeIndex && value.length < length;
          return (
            <View
              key={i}
              className={`h-14 w-12 items-center justify-center border-b-2 ${
                isActive ? "border-ink" : "border-line"
              }`}
            >
              <Text className="font-manrope-semibold text-2xl text-ink">{value[i] ?? ""}</Text>
            </View>
          );
        })}
      </Pressable>

      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(text) => onChangeText(text.replace(/\D/g, "").slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        autoFocus
        style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
      />
    </>
  );
}