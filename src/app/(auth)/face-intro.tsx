import { Text, View } from "react-native";
import { router } from "expo-router";
import { AuthScaffold } from "../../components/AuthScaffold";
import { Button } from "../../components/Button";

export default function FaceIntro() {
  return (
    <AuthScaffold
      step="Step 5 of 5"
      title="Verify your face"
      subtitle="Take a quick selfie to match your face to your BVN and finish setting up your Hitch account."
    >
      <View className="items-center rounded-2xl bg-[#EEF2EC] px-6 py-10">
        <View className="h-44 w-36 items-center justify-center rounded-[72px] border-2 border-lime bg-transparent">
          <View className="h-14 w-14 rounded-full bg-[#D5DDD3]" />
          <View className="-mt-1 h-16 w-28 rounded-t-[56px] bg-[#D5DDD3]" />
        </View>
        <Text className="mt-6 font-manrope text-sm text-ink">
          Position your face in the oval
        </Text>
      </View>

      <View className="mt-6 gap-3">
        <Text className="font-manrope text-sm text-ink">• Find good lighting and remove hats or sunglasses.</Text>
        <Text className="font-manrope text-sm text-ink">• Look straight ahead and keep your face visible.</Text>
      </View>

      <View className="mt-6 rounded-2xl bg-[#EEF2EC] p-4">
        <Text className="font-manrope-semibold text-sm text-ink">Your selfie stays private</Text>
        <Text className="mt-1 font-manrope text-xs leading-4 text-muted">
          Your selfie is processed securely and used only to verify your identity.
        </Text>
      </View>

      <View className="mt-10">
        <Button
          title="Start face verification"
          variant="forest"
          onPress={() => router.push("/(auth)/face-capture")}
        />
      </View>
    </AuthScaffold>
  );
}