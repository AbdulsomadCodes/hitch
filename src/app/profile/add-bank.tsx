import { useState } from "react";
import { Image, Pressable, Text, TextInput, View, type ImageSourcePropType } from "react-native";
import { router } from "expo-router";
import { Check, ChevronDown } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { SettingsScaffold } from "../../components/SettingsScaffold";
import { addBank, USER } from "../../libs/profile";

type BankOption = {
  name: string;
  color: string;
  text: string;
  logo?: ImageSourcePropType;
};

// Banks without a logo file fall back to the coloured initials circle.
const BANKS: BankOption[] = [
  {
    name: "Zenith Bank",
    color: "#FFFFFF",
    text: "#C8102E",
    logo: require("../../../assets/images/zenith.png"),
  },
  {
    name: "FCMB",
    color: "#5B2A86",
    text: "#FFFFFF",
    logo: require("../../../assets/images/fcmb.png"),
  },
  {
    name: "GTBank",
    color: "#E25D0E",
    text: "#FFFFFF",
    logo: require("../../../assets/images/gtbank.png"),
  },
  {
    name: "Access Bank",
    color: "#FFFFFF",
    text: "#0B3D91",
    logo: require("../../../assets/images/access.png"),
  },
  {
    name: "First Bank",
    color: "#0B2545",
    text: "#FFFFFF",
    logo: require("../../../assets/images/firstbank.png"),
  },
];

// TEMPORARY: this account number stands in for a name mismatch. Replace with your account lookup.
const MISMATCH_ACCOUNT = "0123456789";

function BankLogo({ bank, size = 32 }: { bank: BankOption; size?: number }) {
  if (bank.logo) {
    return (
      <Image
        source={bank.logo}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        resizeMode="contain"
      />
    );
  }
  return (
    <View
      className="items-center justify-center rounded-full"
      style={{ width: size, height: size, backgroundColor: bank.color }}
    >
      <Text className="font-manrope-bold text-[9px]" style={{ color: bank.text }}>
        {bank.name.slice(0, 4).toUpperCase()}
      </Text>
    </View>
  );
}

export default function AddBank() {
  const [bank, setBank] = useState<BankOption | null>(BANKS[0]);
  const [bankOpen, setBankOpen] = useState(false);
  const [account, setAccount] = useState("");

  const mismatch = account === MISMATCH_ACCOUNT;
  const canLink = !!bank && account.length === 10 && !mismatch;

  const link = () => {
    if (!bank) return;
    addBank({
      id: `${bank.name}-${account}`,
      name: bank.name,
      last4: account.slice(-4),
      color: bank.color,
      text: bank.text,
      logo: bank.logo,
    });
    router.replace("/profile/linked");
  };

  return (
    <SettingsScaffold
      title="Add a bank account"
      subtitle="For withdrawals from your Hitch wallets"
      fallback="/profile/linked"
      footer={<Button title="Link account" variant="forest" disabled={!canLink} onPress={link} />}
    >
      <Text className="mt-8 mb-2 font-manrope-medium text-sm text-ink">Bank</Text>
      <Pressable
        onPress={() => setBankOpen(true)}
        className="flex-row items-center justify-between rounded-2xl border border-line bg-white px-4 py-4"
      >
        <View className="flex-row items-center gap-3">
          {bank ? <BankLogo bank={bank} /> : null}
          <Text className="font-manrope text-base text-ink">{bank?.name ?? "Select bank"}</Text>
        </View>
        <ChevronDown size={18} color="#0B0F0C" strokeWidth={1.75} />
      </Pressable>

      <Text className="mt-5 mb-2 font-manrope-medium text-sm text-ink">Account number</Text>
      <TextInput
        value={account}
        onChangeText={(t) => setAccount(t.replace(/\D/g, "").slice(0, 10))}
        placeholder="10-digit account number"
        placeholderTextColor="#9CA3AF"
        keyboardType="number-pad"
        maxLength={10}
        className={`rounded-2xl border bg-white px-4 py-4 font-manrope text-base text-ink ${
          mismatch ? "border-danger" : "border-line"
        }`}
      />

      {mismatch ? (
        <View className="mt-4 rounded-2xl bg-[#FDE4E4] p-4">
          <Text className="font-manrope-semibold text-xs text-ink">{USER.name.toUpperCase()}</Text>
          <Text className="mt-1 font-manrope text-xs leading-5 text-muted">
            This account isn't in your name, so it can't be linked. Use an account that matches your BVN name.
          </Text>
        </View>
      ) : null}

      <BottomSheet visible={bankOpen} onClose={() => setBankOpen(false)}>
        <Text className="font-manrope-medium text-lg text-ink">Select bank</Text>
        <View className="mt-4 gap-5">
          {BANKS.map((b) => {
            const selected = bank?.name === b.name;
            return (
              <Pressable
                key={b.name}
                onPress={() => {
                  setBank(b);
                  setBankOpen(false);
                }}
                className="flex-row items-center justify-between"
              >
                <View className="flex-row items-center gap-3">
                  <BankLogo bank={b} size={36} />
                  <Text className="font-manrope-medium text-base text-ink">{b.name}</Text>
                </View>
                {selected ? <Check size={18} color="#06231B" strokeWidth={2} /> : null}
              </Pressable>
            );
          })}
        </View>
      </BottomSheet>
    </SettingsScaffold>
  );
}