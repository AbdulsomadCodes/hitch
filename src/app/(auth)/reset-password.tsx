import { useState } from "react";
import { Text, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";
import { PhoneField } from "../../components/PhoneField";

export default function ResetPassword() {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const canContinue = phone.replace(/\D/g, "").length >= 10;

 const handleContinue = () => {
  // TEMPORARY: any number is accepted until the backend is connected
  router.push({ pathname: "/(auth)/reset-code", params: { phone } });
};

  return (
    <AuthScaffold
      title="Reset your password"
      subtitle="Enter the phone number on your Hitch account. We'll send you a code to reset your password."
    >
      <Text className="mb-2 font-manrope-medium text-sm text-ink">Phone number</Text>
      <PhoneField value={phone} onChangeText={setPhone} />

      {error ? (
        <Text className="mt-2 font-manrope text-xs text-danger">{error}</Text>
      ) : null}

      <View className="mt-6 gap-3">
        <Button
          title={error ? "Try again" : "Send code"}
          variant="forest"
          disabled={!canContinue}
          onPress={handleContinue}
        />
        {error ? (
          <Button
            title="Create an account"
            variant="secondary"
            onPress={() => router.push("/(auth)/sign-up")}
          />
        ) : null}
      </View>

      {!error ? (
        <Text className="mt-6 text-center font-manrope text-sm text-muted">
          Remember it?{" "}
          <Text className="font-manrope-semibold text-ink" onPress={() => router.push("/(auth)/sign-in")}>
            Sign in
          </Text>
        </Text>
      ) : null}
    </AuthScaffold>
  );
}