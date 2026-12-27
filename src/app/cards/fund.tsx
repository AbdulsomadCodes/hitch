import { goBack } from "../../libs/navigation";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { PinPad } from "../../components/PinPad";
import { RATES, formatMoney, wallets } from "../../libs/homeData";
import { fundCard, useCard, type CardCurrency } from "../../libs/cards";

const ngFlag = require("../../../assets/images/svg.png");

const INK = "#0B0F0C";
const CARD_FEE = 2;
const CHIPS = [10, 25, 50, 100];
const PIN_LENGTH = 6;

export default function FundCard() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const params = useLocalSearchParams<{ currency?: string }>();

  // New card if none exists yet; otherwise this tops up the existing card
  const isNew = !card.exists;
  const currency: CardCurrency = isNew
    ? params.currency === "GBP" ? "GBP" : "USD"
    : card.currency;

  const [amount, setAmount] = useState(50);
  const [pinOpen, setPinOpen] = useState(false);
  const [pin, setPin] = useState("");

  const fee = isNew ? CARD_FEE : 0;
  const rate = RATES[currency];
  const naira = (amount + fee) * rate;
  const ngnBalance = wallets.find((w) => w.currency === "NGN")?.balance ?? 0;
  const insufficient = naira > ngnBalance;

  const confirm = () => {
    if (isNew) {
      router.replace({
        pathname: "/cards/creating",
        params: { currency, amount: String(amount), paid: String(naira) },
      });
    } else {
      fundCard(amount);
      router.replace("/cards");
    }
  };

  // TEMPORARY: any 6-digit PIN is accepted until the backend is connected
  useEffect(() => {
    if (pinOpen && pin.length === PIN_LENGTH) {
      setPinOpen(false);
      confirm();
    }
  }, [pin, pinOpen]);

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 120 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>
        <Text className="mt-5 font-manrope-medium text-2xl text-ink">
          {isNew ? "Fund your card" : "Fund card"}
        </Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          Add at least $5.00 to start using it
        </Text>

        <View className="mt-6 flex-row items-center gap-4 rounded-2xl border border-line bg-white p-4">
          <Image source={ngFlag} style={{ width: 40, height: 40, borderRadius: 20 }} />
          <View className="flex-1">
            <Text className="font-manrope text-xs text-muted">Pay from</Text>
            <Text className="mt-1 font-manrope-medium text-base text-ink">
              NGN wallet · {formatMoney(ngnBalance, "NGN")}
            </Text>
          </View>
          <ChevronRight size={18} color={INK} strokeWidth={1.75} />
        </View>

        <View className="mt-8 items-center">
          <Text className="font-manrope text-sm text-muted">Amount to add to card</Text>
          <Text className="mt-2 font-manrope-bold text-5xl text-forest">{formatMoney(amount, currency)}</Text>
          <View className="mt-5 flex-row gap-3">
            {CHIPS.map((c) => {
              const active = amount === c;
              return (
                <Pressable
                  key={c}
                  onPress={() => setAmount(c)}
                  className={`rounded-full border px-5 py-3 ${active ? "border-forest bg-forest" : "border-line bg-white"}`}
                >
                  <Text className={`font-manrope-medium text-sm ${active ? "text-white" : "text-ink"}`}>
                    {formatMoney(c, currency, 0)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="mt-8 gap-4 rounded-3xl border border-line bg-white p-5">
          <Row label="Added to card" value={formatMoney(amount, currency)} />
          {isNew ? <Row label="Card creation fee" value={formatMoney(CARD_FEE, currency)} /> : null}
          <Row label="Rate" value={`$1 = ₦${RATES[currency].toLocaleString("en-US")}`} />
          <View className="h-px bg-line" />
          <Row label={`You pay from NGN`} value={formatMoney(naira, "NGN")} bold />
        </View>

        <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
          <Text className="font-manrope text-sm leading-5 text-ink">
            The rate is held for 30 seconds. You'll confirm with your PIN on the next step.
          </Text>
        </View>

        {insufficient ? (
          <Text className="mt-4 text-center font-manrope text-sm text-danger">
            Your NGN wallet doesn't have enough for this amount.
          </Text>
        ) : null}
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 24 }}>
        <Button
          title={isNew ? "Create card" : "Fund card"}
          variant="forest"
          disabled={insufficient}
          onPress={() => {
            setPin("");
            setPinOpen(true);
          }}
        />
      </View>

      <BottomSheet visible={pinOpen} onClose={() => setPinOpen(false)}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Enter 6-digit PIN</Text>
        <PinPad value={pin} onChange={setPin} />
      </BottomSheet>
    </View>
  );
}

function Row({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className={`font-manrope text-sm ${bold ? "font-manrope-medium text-ink" : "text-muted"}`}>{label}</Text>
      <Text className={`font-manrope-medium text-sm text-ink`}>{value}</Text>
    </View>
  );
}