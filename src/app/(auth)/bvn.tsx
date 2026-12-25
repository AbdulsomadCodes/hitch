import { useState } from "react";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";

const lockIcon = require("../../../assets/images/lock.png");
const checkIcon = require("../../../assets/images/check.png");

type Status = "idle" | "verifying" | "success" | "error";
const BVN_LENGTH = 11;

export default function Bvn() {
  const [bvn, setBvn] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = () => {
    if (status === "success") {
      router.push("/(auth)/face-intro");
      return;
    }
    if (status === "error") {
      setStatus("idle");
      return;
    }
    setStatus("verifying");
    // Mock check: BVNs ending in 9 fail. Replace with your provider's API.
    setTimeout(() => {
      setStatus(bvn.endsWith("9") ? "error" : "success");
    }, 1500);
  };

  const hasError = status === "error";
  const canSubmit = bvn.length === BVN_LENGTH && status !== "verifying";

  let buttonTitle = "Continue";
  if (status === "error") buttonTitle = "Try again";

  return (
    <AuthScaffold
      step="Step 4 of 5"
      title="Verify your identity"
      subtitle="Enter your Bank Verification Number (BVN) to confirm your identity and finish setting up your Hitch account."
    >
      <View
        className={`flex-row items-center rounded-2xl border bg-white px-4 ${
          hasError ? "border-danger" : bvn.length > 0 ? "border-ink" : "border-line"
        }`}
      >
        <TextInput
          value={bvn}
          onChangeText={(text) => {
            if (status === "error") setStatus("idle");
            setBvn(text.replace(/\D/g, "").slice(0, BVN_LENGTH));
          }}
          placeholder="Enter your 11-digit BVN"
          placeholderTextColor="#6B7280"
          keyboardType="number-pad"
          maxLength={BVN_LENGTH}
          editable={status !== "verifying"}
          className="flex-1 py-4 font-manrope text-base text-ink"
        />
        <Text className="font-manrope text-xs text-muted">
          {bvn.length}/{BVN_LENGTH}
        </Text>
      </View>

      <View className="mt-4 flex-row gap-3 rounded-2xl bg-[#E8FBEF] p-4">
        <View className="h-8 w-8 items-center justify-center rounded-full bg-white">
          <Image source={lockIcon} style={{ width: 16, height: 16 }} resizeMode="contain" />
        </View>
        <View className="flex-1">
          <Text className="font-manrope-semibold text-sm text-ink">
            Your information is secure
          </Text>
          <Text className="mt-1 font-manrope text-xs leading-4 text-muted">
            Your BVN will be processed securely through an approved verification provider.We only collect information required to verify your identity.
          </Text>
        </View>
      </View>

      <View className="mt-6">
        <Button
          title={buttonTitle}
          variant="forest"
          disabled={!canSubmit && status !== "error" && status !== "success"}
          onPress={handleSubmit}
        />
      </View>

      {hasError ? (
        <Pressable className="mt-3 items-center rounded-full bg-disabled py-4" onPress={() => {}}>
          <Text className="font-manrope-semibold text-base text-ink">Need help?</Text>
        </Pressable>
      ) : null}

      {status === "verifying" ? (
        <StatusRow
          tone="pending"
          title="Verifying your BVN…"
          body="Please wait while we check your details. This may take a few moments."
        />
      ) : null}

      {status === "success" ? (
        <StatusRow
          tone="success"
          title="BVN verified successfully"
          body="Your BVN has been verified. Continue to verify your face and complete your identity verification."
        />
      ) : null}

      {hasError ? (
        <StatusRow
          tone="error"
          title="BVN verification failed"
          body="We couldn't verify your BVN. Please check that your 11-digit number is correct and try again. Dial *565*0# from your bank-registered line to look it up."
        />
      ) : null}
    </AuthScaffold>
  );
}

type RowProps = {
  tone: "pending" | "success" | "error";
  title: string;
  body: string;
};

function StatusRow({ tone, title, body }: RowProps) {
  const circle = {
    pending: "bg-[#FFF4DB]",
    success: "bg-[#DDF5E6]",
    error: "bg-[#FDE4E4]",
  }[tone];

  return (
    <View className="mt-6 flex-row gap-3">
      <View className={`h-10 w-10 items-center justify-center rounded-full ${circle}`}>
        {tone === "pending" ? (
          <ActivityIndicator color="#B7791F" />
        ) : tone === "success" ? (
          <Image source={checkIcon} style={{ width: 20, height: 20 }} resizeMode="contain" />
        ) : (
          <Text className="font-manrope-bold text-base text-danger">!</Text>
        )}
      </View>
      <View className="flex-1">
        <Text className="font-manrope-semibold text-base text-ink">{title}</Text>
        <Text className="mt-1 font-manrope text-xs leading-4 text-muted">{body}</Text>
      </View>
    </View>
  );
}