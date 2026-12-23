import { useState } from "react";
import { Image, Modal, Text, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";
import { PinInput } from "../../components/PinInput";
import { signupDraft } from "../../libs/signupDraft";

const successBadge = require("../../../assets/images/Component 1.png");

export default function ConfirmPin() {
  const [pin, setPin] = useState("");
  const [mismatch, setMismatch] = useState(false);
  const [done, setDone] = useState(false);

  const handleConfirm = () => {
    if (pin !== signupDraft.pin) {
      setMismatch(true);
      setPin("");
      return;
    }
    setDone(true);
  };

  return (
    <>
      <AuthScaffold
        step="Step 3 of 5"
        title="Confirm your security PIN"
        subtitle="Re-enter the PIN you just created"
      >
        <PinInput
          value={pin}
          onChangeText={(value) => {
            setMismatch(false);
            setPin(value);
          }}
        />

        {mismatch ? (
          <Text className="mt-3 font-manrope text-xs text-danger">
            PINs don't match. Please try again.
          </Text>
        ) : null}

        <View className="mt-10">
          <Button
            title="Confirm"
            variant="forest"
            disabled={pin.length !== 6}
            onPress={handleConfirm}
          />
        </View>
      </AuthScaffold>

      <Modal visible={done} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/40">
          <View className="items-center rounded-t-[32px] bg-white px-6 pb-12 pt-8">
            <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
            <Text className="mt-6 text-2xl font-manrope-semibold text-ink">
              Security PIN set!
            </Text>
            <Text className="mt-2 text-center font-manrope text-base text-muted">
              Your security PIN has been{"\n"}
                successfully created
            </Text>
            <View className="mt-8 w-full">
              <Button
                title="Continue"
                variant="forest"
                onPress={() => {
                  setDone(false);
                  router.replace("/(auth)/bvn");
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}