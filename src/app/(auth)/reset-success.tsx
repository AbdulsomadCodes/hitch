import { Image, Text, View } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/Button";

const successBadge = require("../../../assets/images/Component 1.png");

export default function ResetSuccess() {
  return (
    <View className="flex-1 justify-between bg-surface px-6 pb-12 pt-32">
      <View className="items-center">
        <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
        <Text className="mt-6 text-2xl font-manrope-semibold text-ink">Password reset</Text>
        <Text className="mt-3 px-4 text-center font-manrope text-base leading-6 text-muted">
          You can now sign in with your new password. For your security, we've signed you out on your other devices.
        </Text>
      </View>
      <Button title="Sign in" variant="forest" onPress={() => router.replace("/(auth)/sign-in")} />
    </View>
  );
}