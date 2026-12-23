import { useState } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";
import { PinInput } from "../../components/PinInput";
import { signupDraft } from "../../libs/signupDraft";

export default function CreatePin() {
  const [pin, setPin] = useState("");

  return (
    <AuthScaffold
      step="Step 3 of 5"
      title="Create a 6-digit security PIN"
      subtitle="You'll use this PIN to securely access your account and approve transactions"
    >
      <PinInput value={pin} onChangeText={setPin} />

      <View className="mt-10">
        <Button
          title="Confirm"
          variant="forest"
          disabled={pin.length !== 6}
          onPress={() => {
            signupDraft.pin = pin;
            router.push("/(auth)/confirm-pin");
          }}
        />
      </View>
    </AuthScaffold>
  );
}