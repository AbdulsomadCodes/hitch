import { Text, TextInput, View } from "react-native";

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  dialCode?: string;
};

export function PhoneField({ value, onChangeText, dialCode = "+234" }: Props) {
  return (
    <View className="flex-row items-center overflow-hidden rounded-2xl border border-line bg-white">
      <View className="flex-row items-center gap-2 border-r border-line px-4 py-4">
        <View className="h-4 w-4 rounded-full bg-[#2E9E3E]" />
        <Text className="font-manrope text-base text-ink">{dialCode}</Text>
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Enter phone number"
        placeholderTextColor="#6B7280"
        keyboardType="phone-pad"
        className="flex-1 px-4 py-4 font-manrope text-base text-ink"
      />
    </View>
  );
}