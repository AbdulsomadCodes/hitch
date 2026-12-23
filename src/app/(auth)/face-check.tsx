import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Modal, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Button } from "../../components/Button";
import { signupDraft } from "../../libs/signupDraft";

const successBadge = require("../../../assets/images/Component 1.png");

// Set to true to test the failure sheet.
const MOCK_FAIL = false;

type Status = "checking" | "success" | "fail";

export default function FaceCheck() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    // Replace with your face-match API call.
    const timer = setTimeout(() => setStatus(MOCK_FAIL ? "fail" : "success"), 2500);
    return () => clearTimeout(timer);
  }, []);

  const uri = signupDraft.selfieUri;

  return (
    <View className="flex-1 items-center justify-center bg-[#0D1310]">
      <View
        style={{
          width: 260,
          height: 340,
          borderRadius: 130,
          overflow: "hidden",
          borderWidth: 3,
          borderColor: "#8ED83A",
        }}
      >
        {uri ? <Image source={{ uri }} style={{ width: "100%", height: "100%" }} /> : null}
      </View>

      {status === "checking" ? (
        <View className="mt-10 items-center">
          <ActivityIndicator size="large" color="#B5F93E" />
          <Text className="mt-6 font-manrope-medium text-xl text-white">Checking your selfie…</Text>
          <Text className="mt-2 px-8 text-center font-manrope text-sm text-white/70">
            This usually takes a few seconds. Keep the app open.
          </Text>
        </View>
      ) : null}

      <Modal visible={status !== "checking"} transparent animationType="slide">
        <View className="flex-1 justify-end bg-black/40">
          <View className="items-center rounded-t-[32px] bg-white px-6 pb-12 pt-8">
            {status === "success" ? (
              <>
                <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
                <Text className="mt-6 text-2xl font-manrope-semibold text-ink">Identity verified!</Text>
                <Text className="mt-2 text-center font-manrope text-base text-muted">
                  Your face verification was successful. Your Hitch account is ready to use.
                </Text>
                <View className="mt-8 w-full">
                  <Button
                    title="Continue to dashboard"
                    variant="forest"
                    onPress={() => router.replace("/dashboard")}
                  />
                </View>
              </>
            ) : (
              <>
                <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
                  <Text className="font-manrope-bold text-3xl text-danger">↻</Text>
                </View>
                <Text className="mt-6 text-2xl font-manrope-semibold text-ink">Verification incomplete</Text>
                <Text className="mt-2 text-center font-manrope text-base text-muted">
                  We couldn't verify your selfie. Check the tips below and try again.
                </Text>
                <View className="mt-5 w-full gap-2">
                  <Text className="font-manrope text-sm text-muted">• Find good lighting and remove hats or sunglasses.</Text>
                  <Text className="font-manrope text-sm text-muted">• Look straight ahead and keep your face visible.</Text>
                </View>
                <View className="mt-8 w-full gap-3">
                  <Button title="Try again" variant="forest" onPress={() => router.replace("/(auth)/face-capture")} />
                  <Button title="Need help?" variant="outline" onPress={() => {}} />
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}