import { goBack } from "../../libs/navigation";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Zap } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { PinPad } from "../../components/PinPad";
import { formatMoney, wallets } from "../../libs/homeData";

const ngFlag = require("../../../assets/images/svg.png");

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";
const PIN_LENGTH = 6;
const MOCK_PIN = "123456"; // TEMPORARY: replace with backend PIN verification
const SEND_DELAY_MS = 2500;
// TEMPORARY: the outcome the sending step resolves to until the backend is connected
const MOCK_OUTCOME = "success";

type Flow = "none" | "confirm" | "pin" | "sending";

export default function SendAmount() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{
    kind?: string;
    name?: string;
    handle?: string;
    initials?: string;
    bg?: string;
    text?: string;
  }>();

  const name = params.name ?? "Recipient";
  const handle = params.handle ?? "";
  const initials = params.initials ?? "?";
  const bg = params.bg ?? "#E9ECE7";
  const textColor = params.text ?? INK;
  const isUser = params.kind !== "bank";
  const firstName = name.split(" ")[0];

  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [flow, setFlow] = useState<Flow>("none");
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");

  const balance = wallets.find((w) => w.currency === "NGN")?.balance ?? 0;
  const pay = parseFloat(amount) || 0;
  const insufficient = pay > balance;
  const canContinue = pay > 0 && !insufficient;

  // Checks the PIN as soon as six digits are entered
  useEffect(() => {
    if (flow !== "pin" || pin.length !== PIN_LENGTH) return;
    if (pin === MOCK_PIN) {
      setFlow("sending");
    } else {
      setPinError("Incorrect PIN. Try again.");
      setPin("");
    }
  }, [pin, flow]);

  // Simulates the send, then opens the result screen
  useEffect(() => {
    if (flow !== "sending") return;
    const timer = setTimeout(() => {
      router.replace({
        pathname: "/send/status",
        params: {
          result: MOCK_OUTCOME,
          amount: String(pay),
          name,
          handle,
        },
      });
    }, SEND_DELAY_MS);
    return () => clearTimeout(timer);
  }, [flow]);

  const onChangeAmount = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    setAmount(parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned);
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

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Send to {firstName}</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Enter how much you want to send</Text>

        {/* Recipient */}
        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <View className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: bg }}>
            <Text className="font-manrope-medium text-sm" style={{ color: textColor }}>
              {initials}
            </Text>
          </View>
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">{name}</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">{handle}</Text>
          </View>
          <Pressable onPress={() => goBack()} hitSlop={8}>
            <Text className="font-manrope-medium text-sm text-ink">Change</Text>
          </Pressable>
        </View>

        {/* You send */}
        <View
          className={`mt-4 rounded-3xl border bg-[#F1F4EF] p-5 ${
            insufficient ? "border-danger" : "border-line"
          }`}
        >
          <Text className="font-manrope text-sm text-muted">You send</Text>
          <View className="mt-3 flex-row items-center justify-between gap-3">
            <TextInput
              value={amount}
              onChangeText={onChangeAmount}
              placeholder="₦0.00"
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              className={`flex-1 font-manrope-bold text-3xl ${insufficient ? "text-danger" : "text-forest"}`}
            />
            <View className="flex-row items-center gap-2 rounded-full bg-white px-3 py-2">
              <Image source={ngFlag} style={{ width: 24, height: 24, borderRadius: 12 }} />
              <Text className="font-manrope-medium text-sm text-ink">NGN</Text>
            </View>
          </View>
          <Text className="mt-3 font-manrope text-xs text-muted">
            Available Balance: {formatMoney(balance, "NGN")}
          </Text>
          {insufficient ? (
            <Text className="mt-2 font-manrope text-xs text-danger">
              More than your available balance.
            </Text>
          ) : null}
        </View>

        {/* Summary */}
        <View className="mt-6 gap-4">
          <SummaryRow label="Transfer fee" value="Free" />
          <SummaryRow
            label={`${firstName} receives`}
            value={pay > 0 ? formatMoney(pay, "NGN") : "₦0.00"}
          />
          <View className="h-px bg-line" />
          <SummaryRow label="Total debited from NGN" value={pay > 0 ? formatMoney(pay, "NGN") : "₦0.00"} />
        </View>

        {/* Note */}
        <Text className="mt-6 mb-2 font-manrope-medium text-sm text-ink">
          Note <Text className="font-manrope text-muted">(optional)</Text>
        </Text>
        <TextInput
          value={note}
          onChangeText={setNote}
          placeholder="Add a note"
          placeholderTextColor="#9CA3AF"
          className="rounded-2xl border border-line bg-white px-4 py-4 font-manrope text-base text-ink"
        />

        <View className="mt-8 flex-row items-center justify-center gap-2">
          <Zap size={16} color="#38BDF8" strokeWidth={1.75} />
          <Text className="font-manrope text-sm text-muted">
            {isUser ? "Arrives instantly" : "Usually arrives within minutes"}
          </Text>
        </View>

        <View className="mt-4">
          <Button
            title="Continue"
            variant="forest"
            disabled={!canContinue}
            onPress={() => setFlow("confirm")}
          />
        </View>
      </ScrollView>

      {/* Confirm transfer */}
      <BottomSheet visible={flow === "confirm"} onClose={() => setFlow("none")}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Confirm transfer</Text>
        <View className="mt-6 gap-4">
          <SummaryRow label="Total debit" value={formatMoney(pay, "NGN")} />
          <SummaryRow label="To" value={name} />
          <SummaryRow label={isUser ? "Hitch tag" : "Account"} value={handle} />
          <SummaryRow label="From" value="NGN wallet" />
          <SummaryRow label="Transfer fee" value="Free" />
          <SummaryRow label="Note" value={note || "None"} />
        </View>
        <View className="mt-6 items-center rounded-2xl bg-[#F1F4EF] p-5">
          <Text className="font-manrope text-sm text-muted">{firstName} receives</Text>
          <Text className="mt-2 font-manrope-bold text-3xl text-ink">{formatMoney(pay, "NGN")}</Text>
        </View>
        <View className="mt-6 gap-3">
          <Button
            title="Send money"
            variant="forest"
            onPress={() => {
              setPin("");
              setPinError("");
              setFlow("pin");
            }}
          />
          <Button title="Edit" variant="secondary" onPress={() => setFlow("none")} />
        </View>
      </BottomSheet>

      {/* PIN entry */}
      <BottomSheet visible={flow === "pin"} onClose={() => setFlow("none")}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Enter 6-digit PIN</Text>
        <PinPad
          value={pin}
          error={pinError}
          onChange={(value) => {
            setPinError("");
            setPin(value);
          }}
        />
        <Pressable className="mt-6 items-center" onPress={() => {}}>
          <Text className="font-manrope-medium text-sm text-ink">Forgot PIN?</Text>
        </Pressable>
      </BottomSheet>

      {/* Sending */}
      <BottomSheet visible={flow === "sending"}>
        <View className="items-center py-6">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E8FBEF]">
            <ActivityIndicator size="large" color={FOREST} />
          </View>
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">
            Sending {formatMoney(pay, "NGN")}
          </Text>
          <Text className="mt-2 px-4 text-center font-manrope text-sm text-muted">
            to {name}. This usually takes a few seconds. Please keep the app open.
          </Text>
        </View>
      </BottomSheet>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className="font-manrope text-sm text-muted">{label}</Text>
      <Text className="font-manrope-medium text-sm text-ink">{value}</Text>
    </View>
  );
}