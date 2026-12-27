import { Image, Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { Plus } from "lucide-react-native";
import { SectionLabel, CARD, SettingsScaffold } from "../../components/SettingsScaffold";
import { patchProfile, setDefaultBank, useProfile, type Bank } from "../../libs/profile";

const googleLogo = require("../../../assets/images/goggle.png");
const appleLogo = require("../../../assets/images/apple.png");

function BankBadge({ bank }: { bank: Bank }) {
  if (bank.logo) {
    return (
      <Image
        source={bank.logo}
        style={{ width: 40, height: 40, borderRadius: 20 }}
        resizeMode="contain"
      />
    );
  }
  return (
    <View
      className="h-10 w-10 items-center justify-center rounded-full"
      style={{ backgroundColor: bank.color }}
    >
      <Text className="font-manrope-bold text-[10px]" style={{ color: bank.text }}>
        {bank.name.slice(0, 4).toUpperCase()}
      </Text>
    </View>
  );
}

function ConnectButton({ connected, onPress }: { connected: boolean; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className={`rounded-full px-4 py-2 ${connected ? "border border-line bg-white" : "bg-forest"}`}
    >
      <Text className={`font-manrope-medium text-sm ${connected ? "text-ink" : "text-white"}`}>
        {connected ? "Disconnect" : "Connect"}
      </Text>
    </Pressable>
  );
}

export default function LinkedAccounts() {
  const profile = useProfile();

  return (
    <SettingsScaffold
      title="Linked accounts"
      subtitle="Bank accounts and sign-in options"
    >
      <SectionLabel>Bank accounts for withdrawals</SectionLabel>
      <View className={`${CARD} py-2`}>
        {profile.banks.map((bank) => (
          <Pressable
            key={bank.id}
            onPress={() => setDefaultBank(bank.id)}
            className="flex-row items-center gap-3 border-b border-line py-4"
          >
            <BankBadge bank={bank} />
            <View className="flex-1">
              <Text className="font-manrope-medium text-base text-ink">
                {bank.name} · •••• {bank.last4}
              </Text>
              <Text className="mt-1 font-manrope text-xs text-muted">{bank.holder}</Text>
            </View>
            {bank.isDefault ? (
              <View className="rounded-full bg-[#DDF5E6] px-3 py-1">
                <Text className="font-manrope-medium text-xs text-[#15803D]">Default</Text>
              </View>
            ) : null}
          </Pressable>
        ))}
        <Pressable
          onPress={() => router.push("/profile/add-bank")}
          className="flex-row items-center gap-3 py-4"
        >
          <View className="h-10 w-10 items-center justify-center rounded-full border border-dashed border-muted">
            <Plus size={18} color="#6B7280" strokeWidth={1.75} />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">Add a bank account</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">Must be in your name</Text>
          </View>
        </Pressable>
      </View>

      <SectionLabel>Sign in with</SectionLabel>
      <View className={`${CARD} py-2`}>
        <View className="flex-row items-center gap-3 border-b border-line py-4">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#F1F4EF]">
            <Image source={googleLogo} style={{ width: 20, height: 20 }} resizeMode="contain" />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">Google</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">
              {profile.google ? profile.email : "Not connected"}
            </Text>
          </View>
          <ConnectButton connected={profile.google} onPress={() => patchProfile({ google: !profile.google })} />
        </View>
        <View className="flex-row items-center gap-3 py-4">
          <View className="h-10 w-10 items-center justify-center rounded-full bg-[#F1F4EF]">
            <Image source={appleLogo} style={{ width: 20, height: 20 }} resizeMode="contain" />
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">Apple</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">
              {profile.apple ? "Connected" : "Not connected"}
            </Text>
          </View>
          <ConnectButton connected={profile.apple} onPress={() => patchProfile({ apple: !profile.apple })} />
        </View>
      </View>

      <Text className="mt-4 font-manrope text-xs leading-5 text-muted">
        You can only link bank accounts in your own name. We check the account name against your BVN.
      </Text>
    </SettingsScaffold>
  );
}