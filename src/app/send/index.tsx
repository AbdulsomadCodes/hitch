import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronDown, ChevronLeft, ChevronRight, Check, Search, Zap } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { banks, hitchUsers } from "../../libs/recipients";

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

type Tab = "user" | "bank";

export default function SendIndex() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("user");
  const [query, setQuery] = useState("");
  const [bank, setBank] = useState<string | null>(null);
  const [bankSheet, setBankSheet] = useState(false);
  const [accountNumber, setAccountNumber] = useState("");
  const [saveBeneficiary, setSaveBeneficiary] = useState(true);

  const q = query.trim().toLowerCase();
  const filtered = hitchUsers.filter(
    (u) => !q || u.name.toLowerCase().includes(q) || u.handle.toLowerCase().includes(q)
  );

  // TEMPORARY: account numbers starting with 0123 fail. Replace with your account lookup.
  const accountError = accountNumber.length === 10 && accountNumber.startsWith("0123");
  const canSubmitBank = !!bank && accountNumber.length === 10 && !accountError;

  const sendToBank = () => {
    router.push({
      pathname: "/send/amount",
      params: {
        kind: "bank",
        // TEMPORARY: name lookup. Replace with the account holder name from your provider.
        name: "Ademola Tiwatope",
        handle: `${bank} · ${accountNumber}`,
        initials: "AT",
        bg: "#E9ECE7",
        text: INK,
      },
    });
  };

  const sendToUser = (u: (typeof hitchUsers)[number]) => {
    router.push({
      pathname: "/send/amount",
      params: {
        kind: "user",
        name: u.name,
        handle: u.handle,
        initials: u.initials,
        bg: u.bg,
        text: u.text,
      },
    });
  };

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 32,
        }}
      >
        <Pressable
          onPress={() => goBack()}
          className="h-12 w-12 items-center justify-center rounded-full bg-white"
        >
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Send money</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Choose who you're sending to</Text>

        {/* Segmented control */}
        <View className="mt-6 flex-row rounded-full bg-[#E9ECE7] p-1">
          {(["user", "bank"] as const).map((t) => (
            <Pressable
              key={t}
              onPress={() => setTab(t)}
              className={`flex-1 items-center rounded-full py-3 ${tab === t ? "bg-white" : ""}`}
            >
              <Text className={`font-manrope-medium text-sm ${tab === t ? "text-ink" : "text-muted"}`}>
                {t === "user" ? "Hitch user" : "Bank account"}
              </Text>
            </Pressable>
          ))}
        </View>

        {tab === "user" ? (
          <>
            <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
              <Search size={18} color={MUTED} strokeWidth={1.75} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Name, phone number or @hitchtag"
                placeholderTextColor="#9CA3AF"
                autoCapitalize="none"
                className="flex-1 font-manrope text-base text-ink"
              />
            </View>

            <Text className="mt-8 font-manrope-medium text-base text-ink">Contacts on Hitch</Text>
            <View className="mt-2">
              {filtered.length === 0 ? (
                <Text className="mt-6 text-center font-manrope text-sm text-muted">
                  No Hitch users match "{query}".
                </Text>
              ) : null}
              {filtered.map((u) => (
                <Pressable
                  key={u.handle}
                  onPress={() => sendToUser(u)}
                  className="flex-row items-center gap-4 py-4"
                >
                  <View
                    className="h-12 w-12 items-center justify-center rounded-full"
                    style={{ backgroundColor: u.bg }}
                  >
                    <Text className="font-manrope-medium text-sm" style={{ color: u.text }}>
                      {u.initials}
                    </Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-manrope-medium text-base text-ink">{u.name}</Text>
                    <Text className="mt-1 font-manrope text-xs text-muted">{u.handle}</Text>
                  </View>
                  <ChevronRight size={18} color={INK} strokeWidth={1.75} />
                </Pressable>
              ))}
            </View>

            <View className="mt-8 flex-row items-center gap-3 rounded-2xl bg-[#EEF2EC] p-4">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-white">
                <Zap size={18} color={FOREST} strokeWidth={1.75} />
              </View>
              <View className="flex-1">
                <Text className="font-manrope-medium text-sm text-ink">
                  Free and instant between Hitch users
                </Text>
                <Text className="mt-1 font-manrope text-xs text-muted">
                  Money lands in their wallet in the same currency you send.
                </Text>
              </View>
            </View>
          </>
        ) : (
          <>
            <Text className="mt-6 mb-2 font-manrope-medium text-sm text-ink">Bank</Text>
            <Pressable
              onPress={() => setBankSheet(true)}
              className="flex-row items-center justify-between rounded-2xl border border-line bg-white px-4 py-4"
            >
              <Text className={`font-manrope text-base ${bank ? "text-ink" : "text-muted"}`}>
                {bank ?? "Select Bank"}
              </Text>
              <ChevronDown size={18} color={INK} strokeWidth={1.75} />
            </Pressable>

            <Text className="mt-5 mb-2 font-manrope-medium text-sm text-ink">Account number</Text>
            <TextInput
              value={accountNumber}
              onChangeText={(t) => setAccountNumber(t.replace(/\D/g, "").slice(0, 10))}
              placeholder="Enter 10-digit account number"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              maxLength={10}
              className={`rounded-2xl border bg-white px-4 py-4 font-manrope text-base text-ink ${
                accountError ? "border-danger" : "border-line"
              }`}
            />

            {accountError ? (
              <View className="mt-4 rounded-2xl bg-[#FDE4E4] p-4">
                <Text className="font-manrope-semibold text-sm text-ink">
                  We couldn't find this account
                </Text>
                <Text className="mt-1 font-manrope text-xs text-muted">
                  Check the bank and the 10-digit account number, then try again.
                </Text>
              </View>
            ) : null}

            <View className="mt-8 flex-row items-center justify-between">
              <View>
                <Text className="font-manrope-medium text-sm text-ink">Save as beneficiary</Text>
                <Text className="mt-1 font-manrope text-xs text-muted">Find them faster next time</Text>
              </View>
              <Pressable
                onPress={() => setSaveBeneficiary((s) => !s)}
                className={`h-7 w-12 justify-center rounded-full px-1 ${
                  saveBeneficiary ? "items-end bg-forest" : "items-start bg-line"
                }`}
              >
                <View className="h-5 w-5 rounded-full bg-white" />
              </Pressable>
            </View>

            <View className="mt-10">
              <Button
                title="Continue"
                variant="forest"
                disabled={!canSubmitBank}
                onPress={sendToBank}
              />
            </View>
          </>
        )}
      </ScrollView>

      <BottomSheet visible={bankSheet} onClose={() => setBankSheet(false)}>
        <Text className="font-manrope-medium text-lg text-ink">Select bank</Text>
        <View className="mt-6 gap-6">
          {banks.map((b) => (
            <Pressable
              key={b}
              onPress={() => {
                setBank(b);
                setBankSheet(false);
              }}
              className="flex-row items-center justify-between"
            >
              <Text className="font-manrope-medium text-base text-ink">{b}</Text>
              {bank === b ? <Check size={18} color={FOREST} strokeWidth={2} /> : null}
            </Pressable>
          ))}
        </View>
      </BottomSheet>
    </View>
  );
}