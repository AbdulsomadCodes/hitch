import { useState } from "react";
import { Image, Text, View } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/Button";
import { PinPad } from "../../components/PinPad";
import { SettingsScaffold } from "../../components/SettingsScaffold";

const successBadge = require("../../../assets/images/Component 1.png");
const PIN_LENGTH = 6;

const STEPS = [
  { title: "Enter your current PIN", sub: "Confirm it's you before setting a new PIN." },
  { title: "Create a new PIN", sub: "Choose 6 digits you haven't used before." },
  { title: "Confirm your new PIN", sub: "Re-enter your new PIN to confirm." },
];

export default function ChangePin() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [pin, setPin] = useState("");
  const [newPin, setNewPin] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  // TEMPORARY: any current PIN is accepted until the backend is connected
  const onDigits = (value: string) => {
    setError("");
    if (value.length < PIN_LENGTH) {
      setPin(value);
      return;
    }
    if (step === 0) {
      setPin("");
      setStep(1);
      return;
    }
    if (step === 1) {
      setNewPin(value);
      setPin("");
      setStep(2);
      return;
    }
    if (value === newPin) {
      setPin("");
      setDone(true);
      return;
    }
    setPin("");
    setError("PINs don't match. Try again.");
  };

  if (done) {
    return (
      <SettingsScaffold title="PIN changed" fallback="/profile/security" footer={<Button title="Back to security" variant="forest" onPress={() => router.replace("/profile/security")} />}>
        <View className="mt-16 items-center">
          <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Transaction PIN updated</Text>
          <Text className="mt-2 px-6 text-center font-manrope text-sm leading-5 text-muted">
            Use your new PIN to approve payments from now on.
          </Text>
        </View>
      </SettingsScaffold>
    );
  }

  return (
    <SettingsScaffold title={STEPS[step].title} subtitle={STEPS[step].sub} fallback="/profile/security">
      <Text className="mt-8 text-center font-manrope-medium text-xs uppercase tracking-widest text-muted">
        Step {step + 1} of 3
      </Text>
      <View className="mt-6">
        <PinPad value={pin} error={error} onChange={onDigits} />
      </View>
    </SettingsScaffold>
  );
}