import { Pressable, Text, View } from "react-native";
import { Delete } from "lucide-react-native";

const INK = "#0B0F0C";
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

type Props = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: string;
};

export function PinPad({ value, onChange, length = 6, error }: Props) {
  const press = (key: string) => {
    if (key === "del") {
      onChange(value.slice(0, -1));
      return;
    }
    if (key && value.length < length) onChange(value + key);
  };

  return (
    <View>
      <View className="mt-4 flex-row justify-center gap-4">
        {Array.from({ length }).map((_, i) => (
          <View
            key={i}
            className={`h-3 w-3 rounded-full ${i < value.length ? "bg-ink" : "bg-line"}`}
          />
        ))}
      </View>

      {error ? (
        <Text className="mt-3 text-center font-manrope text-xs text-danger">{error}</Text>
      ) : null}

      <View className="mt-6 flex-row flex-wrap">
        {KEYS.map((key, i) => (
          <View key={i} className="w-1/3 p-1.5">
            {key ? (
              <Pressable
                onPress={() => press(key)}
                className="h-14 items-center justify-center rounded-2xl bg-surface active:opacity-70"
              >
                {key === "del" ? (
                  <Delete size={22} color={INK} strokeWidth={1.75} />
                ) : (
                  <Text className="font-manrope-medium text-2xl text-ink">{key}</Text>
                )}
              </Pressable>
            ) : null}
          </View>
        ))}
      </View>
    </View>
  );
}