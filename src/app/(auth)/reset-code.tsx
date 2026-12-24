import { useEffect, useRef, useState, type ComponentRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 42;
const MAX_ATTEMPTS = 3;
const MOCK_CODE = "123456"; // Replace with your backend verification.

function maskPhone(phone: string) {
  const digits = phone.replace(/\D/g, "").replace(/^0/, "");
  if (digits.length < 7) return "+234";
  return `+234 ${digits.slice(0, 3)} ••• ${digits.slice(-4)}`;
}

export default function ResetCode() {
  const { phone = "" } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(MAX_ATTEMPTS);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  // Checks the code as soon as six digits are entered
  // TEMPORARY: any 6-digit code is accepted until the backend is connected
useEffect(() => {
  if (code.length === CODE_LENGTH) {
    router.replace("/(auth)/create-new-password");
  }
  }, [code]);

  const handleResend = () => {
    // Replace with your backend call to send a new code.
    setCode("");
    setError("");
    setAttemptsLeft(MAX_ATTEMPTS);
    setSeconds(RESEND_SECONDS);
  };

  const activeIndex = Math.min(code.length, CODE_LENGTH - 1);

  return (
    <AuthScaffold title="Enter the code" subtitle="We sent a 6-digit code to">
      <Text className="font-manrope-medium text-base text-ink">{maskPhone(phone)}</Text>

      <Pressable onPress={() => inputRef.current?.focus()} className="mt-8 flex-row justify-between">
        {Array.from({ length: CODE_LENGTH }).map((_, i) => {
          const isActive = i === activeIndex && code.length < CODE_LENGTH;
          return (
            <View
              key={i}
              className={`h-14 w-12 items-center justify-center rounded-2xl border bg-white ${
                error ? "border-danger" : isActive ? "border-ink" : "border-line"
              }`}
            >
              <Text className="font-manrope-semibold text-xl text-ink">{code[i] ?? ""}</Text>
            </View>
          );
        })}
      </Pressable>

      {error ? <Text className="mt-3 font-manrope text-xs text-danger">{error}</Text> : null}

      <TextInput
        ref={inputRef}
        value={code}
        onChangeText={(text) => {
          setError("");
          setCode(text.replace(/\D/g, "").slice(0, CODE_LENGTH));
        }}
        keyboardType="number-pad"
        maxLength={CODE_LENGTH}
        autoFocus
        style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
      />

      <View className="mt-6 flex-row items-center gap-1">
        <Text className="font-manrope text-sm text-muted">Didn't get it?</Text>
        {seconds > 0 ? (
          <Text className="font-manrope-medium text-sm text-ink">
            Resend code in 0:{String(seconds).padStart(2, "0")}
          </Text>
        ) : (
          <Pressable onPress={handleResend} hitSlop={8}>
            <Text className="font-manrope-semibold text-sm text-ink">Resend code</Text>
          </Pressable>
        )}
      </View>

      <View className="mt-8">
        <Button
          title={error ? "Try again" : "Continue"}
          variant="forest"
          disabled={!error && code.length !== CODE_LENGTH}
         onPress={() => router.replace("/(auth)/create-new-password")}
        />
      </View>
    </AuthScaffold>
  );
}