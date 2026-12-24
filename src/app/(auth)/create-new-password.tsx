import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";

function PasswordField({
  value,
  onChangeText,
  placeholder,
  error,
}: {
  value: string;
  onChangeText: (text: string) => void;
  placeholder: string;
  error?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <View
      className={`flex-row items-center rounded-2xl border bg-white px-4 ${
        error ? "border-danger" : "border-line"
      }`}
    >
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#6B7280"
        secureTextEntry={!visible}
        autoCapitalize="none"
        className="flex-1 py-4 font-manrope text-base text-ink"
      />
      <Pressable onPress={() => setVisible((v) => !v)} hitSlop={8}>
        <Text className="font-manrope-medium text-sm text-muted">{visible ? "Hide" : "Show"}</Text>
      </Pressable>
    </View>
  );
}

function Rule({ label, ok, failed }: { label: string; ok: boolean; failed?: boolean }) {
  const color = failed ? "text-danger" : ok ? "text-[#16A34A]" : "text-muted";
  return (
    <View className="flex-row items-center gap-2">
      <Text className={`font-manrope-bold text-xs ${color}`}>{ok ? "✓" : failed ? "✕" : "•"}</Text>
      <Text className={`font-manrope text-sm ${color}`}>{label}</Text>
    </View>
  );
}

export default function CreateNewPassword() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const hasLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const matches = password.length > 0 && password === confirm;
  const mismatch = confirm.length > 0 && password !== confirm;
  const canSubmit = hasLength && hasUpper && hasNumber && matches;

  return (
    <AuthScaffold title="Create a new password" subtitle="Use a password you haven't used on Hitch before.">
      <Text className="mb-2 font-manrope-medium text-sm text-ink">New password</Text>
      <PasswordField value={password} onChangeText={setPassword} placeholder="Enter new password" />

      <Text className="mb-2 mt-5 font-manrope-medium text-sm text-ink">Confirm new password</Text>
      <PasswordField
        value={confirm}
        onChangeText={setConfirm}
        placeholder="Re-enter new password"
        error={mismatch}
      />

      {mismatch ? (
        <Text className="mt-2 font-manrope text-xs text-danger">
          Passwords don't match. Check both fields and try again.
        </Text>
      ) : null}

      <View className="mt-5 gap-2">
        <Rule label="At least 8 characters" ok={hasLength} />
        <Rule label="One uppercase letter" ok={hasUpper} />
        <Rule label="One number" ok={hasNumber} />
        <Rule label="Passwords match" ok={matches} failed={mismatch} />
      </View>

      <View className="mt-8">
        <Button
          title="Reset password"
          variant="forest"
          disabled={!canSubmit}
          onPress={() => router.replace("/(auth)/reset-success")}
        />
      </View>
    </AuthScaffold>
  );
}