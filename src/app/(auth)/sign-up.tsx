import { useState } from "react";
import { Text, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";
import { PhoneField } from "../../components/PhoneField";

export default function CreateAccount() {
  const [phone, setPhone] = useState("");
  const canContinue = phone.replace(/\D/g, "").length >= 10;

  const googleIcon = require("../../../assets/images/goggle.png");
const appleIcon = require("../../../assets/images/apple.png");

  return (
    <AuthScaffold
      step="Step 1 of 5"
      title="Create your account"
      subtitle="Let's get you into hitch"
    >
      <Text className="mb-2 font-manrope-medium text-sm text-ink">Phone number</Text>
      <PhoneField value={phone} onChangeText={setPhone} />
      <Text className="mt-2 font-manrope text-xs text-muted">
        We'll send you a verification code.
      </Text>

      <View className="mt-6">
        <Button
          title="Continue"
          variant="forest"
          disabled={!canContinue}
          onPress={() => router.push({ pathname: "/(auth)/verify", params: { phone } })}
        />
      </View>

      <View className="my-6 flex-row items-center gap-3">
        <View className="h-px flex-1 bg-line" />
        <Text className="font-manrope text-sm text-muted">Or</Text>
        <View className="h-px flex-1 bg-line" />
      </View>

      <View className="gap-3">
        <Button title="Continue with Google" variant="outline" onPress={() => {}} icon={googleIcon} />
        <Button title="Continue with Apple" variant="outline" onPress={() => {}} icon={appleIcon} />
      </View>

      <Text className="mt-10 text-center font-manrope text-xs text-muted">
        By continuing, you agree to our Terms of service and Privacy Policy.
      </Text>
      <Text className="mt-4 text-center font-manrope text-sm text-muted">
        Have an account?{" "}
        <Text
          className="font-manrope-semibold text-ink"
          onPress={() => router.push("/(auth)/sign-in")}
        >
          Sign in
        </Text>
      </Text>
    </AuthScaffold>
  );
}