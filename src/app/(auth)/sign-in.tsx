import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";
import { PhoneField } from "../../components/PhoneField";

export default function SignIn() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const canSubmit = phone.replace(/\D/g, "").length >= 10 && password.length > 0;

  const handleSignIn = () => {
    // Placeholder check. Replace with your backend call.
    if (password !== "correct-password") {
      setError("Incorrect phone number or password. 2 attempts left before sign-in is paused for 30 minutes.");
      return;
    }
    setError("");
    console.log("Signed in", phone);
  };

  const hasError = error.length > 0;

  return (
    <AuthScaffold title="Welcome back" subtitle="Let's get you into hitch">
      <Text className="mb-2 font-manrope-medium text-sm text-ink">Phone number</Text>
      <PhoneField value={phone} onChangeText={setPhone} />

      <Text className="mb-2 mt-5 font-manrope-medium text-sm text-ink">Password</Text>
      <View
        className={`flex-row items-center rounded-2xl border bg-white px-4 ${
          hasError ? "border-danger" : "border-line"
        }`}
      >
        <TextInput
          value={password}
          onChangeText={setPassword}
          placeholder="Enter password"
          placeholderTextColor="#6B7280"
          secureTextEntry={!showPassword}
          autoCapitalize="none"
          className="flex-1 py-4 font-manrope text-base text-ink"
        />
        <Pressable onPress={() => setShowPassword((s) => !s)} hitSlop={8}>
          <Text className="font-manrope-medium text-sm text-muted">
            {showPassword ? "Hide" : "Show"}
          </Text>
        </Pressable>
      </View>

      {hasError ? (
        <Text className="mt-2 font-manrope text-xs text-danger">{error}</Text>
      ) : null}

      <Pressable onPress={() => {}} className="mt-4">
        <Text className="font-manrope text-sm text-muted">Forgot password?</Text>
      </Pressable>

      <View className="mt-6">
        <Button
          title="Sign in"
          variant="forest"
          disabled={!canSubmit}
          onPress={handleSignIn}
        />
      </View>

      <View className="my-6 flex-row items-center gap-3">
        <View className="h-px flex-1 bg-line" />
        <Text className="font-manrope text-sm text-muted">Or</Text>
        <View className="h-px flex-1 bg-line" />
      </View>

      <View className="gap-3">
        <Button title="Continue with Google" variant="outline" onPress={() => {}} />
        <Button title="Continue with Apple" variant="outline" onPress={() => {}} />
      </View>

      <Text className="mt-10 text-center font-manrope text-sm text-muted">
        Don't have an account?{" "}
        <Text
          className="font-manrope-semibold text-ink"
          onPress={() => router.push("/(auth)/sign-up")}
        >
          Start here
        </Text>
      </Text>
    </AuthScaffold>
  );
}