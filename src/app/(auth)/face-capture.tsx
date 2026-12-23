import { useRef, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { router } from "expo-router";
import { Button } from "../../components/Button";
import { signupDraft } from "../../libs/signupDraft";

export default function FaceCapture() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [busy, setBusy] = useState(false);

  const handleCapture = async () => {
    if (!cameraRef.current || busy) return;
    setBusy(true);
    const photo = await cameraRef.current.takePictureAsync({ quality: 0.7 });
    if (photo?.uri) {
      signupDraft.selfieUri = photo.uri;
      router.replace("/(auth)/face-check");
    } else {
      setBusy(false);
    }
  };

  if (!permission) return <View className="flex-1 bg-[#0D1310]" />;

  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0D1310] px-6">
        <Text className="mb-6 text-center font-manrope text-base text-white">
          We need camera access to take your selfie.
        </Text>
        <Pressable
        onPress={requestPermission}
        style={{
          height: 56,
          width: "100%",
          borderRadius: 999,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#B5F93E",
        }}
      >
        <Text style={{ color: "#030805", fontSize: 16, fontWeight: "600" }}>
          Allow camera
        </Text>
      </Pressable>

      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#0D1310]">
      <Pressable
        onPress={() => router.back()}
        className="ml-6 mt-16 h-10 w-10 items-center justify-center rounded-full bg-white/10"
      >
        <Text className="text-lg text-white">✕</Text>
      </Pressable>

      <View className="mt-8 flex-1 items-center">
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
          <CameraView ref={cameraRef} facing="front" style={{ flex: 1 }} />
        </View>

        <Text className="mt-8 font-manrope-medium text-xl text-white">
          Position your face in the oval
        </Text>
        <Text className="mt-2 font-manrope text-sm text-white/70">
          Look straight ahead and hold still.
        </Text>

        <Pressable
          onPress={handleCapture}
          disabled={busy}
          className="mt-8 h-20 w-20 items-center justify-center rounded-full border-4 border-white/40"
        >
          <View className="h-14 w-14 rounded-full bg-white" />
        </Pressable>

        <Text className="mt-6 font-manrope text-xs text-white/60">
          Used only to verify your identity
        </Text>
      </View>
    </View>
  );
}