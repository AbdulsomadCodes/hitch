import { goBack } from "../../libs/navigation";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertCircle,
  ArrowUpDown,
  Check,
  ChevronDown,
  ChevronLeft,
  RefreshCw,
} from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { PinPad } from "../../components/PinPad";
import { formatMoney, wallets, type Currency } from "../../libs/homeData";
import { FEE, RATE_DROP, RATE_SECONDS, baseRate, formatRate } from "../../libs/conversion";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };
const NAMES: Record<Currency, string> = {
  NGN: "Nigerian Naira",
  USD: "United States Dollar",
  GBP: "British Pound",
};

const PAIRS: [Currency, Currency][] = [
  ["GBP", "USD"],
  ["USD", "NGN"],
  ["GBP", "NGN"],
];

// TEMPORARY: the outcome the converting step resolves to until the backend is connected.
const MOCK_OUTCOME = "success";
const CONVERT_DELAY_MS = 2500;
const PIN_LENGTH = 6;

const INK = "#0B0F0C";
const FOREST = "#06231B";
const LIME = "#B5F93E";

type Sheet =
  | "none"
  | "pickFrom"
  | "pickTo"
  | "rates"
  | "confirm"
  | "rateChanged"
  | "pin"
  | "converting";

function balanceOf(currency: Currency) {
  return wallets.find((w) => w.currency === currency)?.balance ?? 0;
}

function formatClock(seconds: number) {
  return `0:${String(seconds).padStart(2, "0")}`;
}

function CurrencyPill({ code, onPress }: { code: Currency; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-2 rounded-full bg-[#E9ECE7] px-3 py-2"
    >
      <Image source={FLAGS[code]} style={{ width: 24, height: 24, borderRadius: 12 }} />
      <Text className="font-manrope-medium text-sm text-ink">{code}</Text>
      <ChevronDown size={16} color={INK} strokeWidth={1.75} />
    </Pressable>
  );
}

function SummaryRow({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className={`font-manrope text-sm ${muted ? "text-muted" : "text-ink"}`}>{label}</Text>
      <Text className={`font-manrope-medium text-sm ${muted ? "text-muted" : "text-ink"}`}>
        {value}
      </Text>
    </View>
  );
}

function WalletOption({
  currency,
  selected,
  tag,
  onPress,
}: {
  currency: Currency;
  selected: boolean;
  tag?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!!tag}
      className={`flex-row items-center gap-4 py-4 ${tag ? "opacity-50" : ""}`}
    >
      <Image source={FLAGS[currency]} style={{ width: 40, height: 40, borderRadius: 20 }} />
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{NAMES[currency]}</Text>
        <Text className="mt-1 font-manrope text-xs text-muted">
          Balance {formatMoney(balanceOf(currency), currency)}
        </Text>
      </View>
      {tag ? (
        <View className="rounded-full bg-[#E9ECE7] px-3 py-1">
          <Text className="font-manrope text-xs text-muted">{tag}</Text>
        </View>
      ) : (
        <View
          className={`h-6 w-6 items-center justify-center rounded-full border ${
            selected ? "border-forest bg-forest" : "border-line"
          }`}
        >
          {selected ? <Check size={14} color="#FFFFFF" strokeWidth={2} /> : null}
        </View>
      )}
    </Pressable>
  );
}

export default function TopUpConvert() {
  // All hooks sit at the top level of the component
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ from?: Currency }>();
  const startFrom: Currency = params.from === "USD" ? "USD" : "GBP";
  const [from, setFrom] = useState<Currency>(startFrom);
  const [to, setTo] = useState<Currency>(startFrom === "USD" ? "GBP" : "USD");
  const [amount, setAmount] = useState("");
  const [sheet, setSheet] = useState<Sheet>("none");
  const [pin, setPin] = useState("");
  const [rateOffset, setRateOffset] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(RATE_SECONDS);

  // Derived values
  const rate = baseRate(from, to) + rateOffset;
  const pay = parseFloat(amount) || 0;
  const balance = balanceOf(from);
  const receive = Math.max(pay - FEE, 0) * rate;
  const insufficient = pay > balance;
  const canContinue = pay > 0 && !insufficient && receive > 0;

  // Rate-change preview values
  const offeredRate = rate - RATE_DROP;
  const offeredReceive = Math.max(pay - FEE, 0) * offeredRate;

  // Ticks the rate hold countdown every second
  useEffect(() => {
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, []);

  // When the hold runs out: on the confirm sheet, show the rate change. Otherwise, refresh quietly.
  useEffect(() => {
    if (secondsLeft > 0) return;
    if (sheet === "confirm") setSheet("rateChanged");
    setSecondsLeft(RATE_SECONDS);
  }, [secondsLeft]);

  // TEMPORARY: any 6-digit PIN is accepted until the backend is connected
  useEffect(() => {
    if (sheet !== "pin" || pin.length !== PIN_LENGTH) return;
    setSheet("converting");
  }, [pin, sheet]);

  const goToStatus = () => {
    router.replace({
      pathname: "/topup/convert-status",
      params: {
        result: MOCK_OUTCOME,
        from,
        to,
        pay: String(pay),
        received: String(receive),
        rate: String(rate),
        fee: String(FEE),
      },
    });
  };

  // Moves to the result screen after the simulated conversion
  useEffect(() => {
    if (sheet !== "converting") return;
    const timer = setTimeout(goToStatus, CONVERT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [sheet]);

  const onChangeAmount = (text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    setAmount(parts.length > 2 ? `${parts[0]}.${parts.slice(1).join("")}` : cleaned);
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
  };

  const chooseFrom = (c: Currency) => {
    if (c === to) setTo(from);
    setFrom(c);
    setSheet("none");
  };

  const chooseTo = (c: Currency) => {
    if (c === from) setFrom(to);
    setTo(c);
    setSheet("none");
  };

  const acceptNewRate = () => {
    setRateOffset((o) => o - RATE_DROP);
    setSecondsLeft(RATE_SECONDS);
    setSheet("confirm");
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

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Convert</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          Exchange money between your wallets
        </Text>

        {/* You pay */}
        <View
          className={`mt-6 rounded-3xl border bg-[#F1F4EF] p-5 ${
            insufficient ? "border-danger" : "border-line"
          }`}
        >
          <Text className="font-manrope text-sm text-muted">You pay</Text>
          <View className="mt-3 flex-row items-center justify-between gap-3">
            <TextInput
              value={amount}
              onChangeText={onChangeAmount}
              placeholder={formatMoney(0, from)}
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              className={`flex-1 font-manrope-bold text-3xl ${
                insufficient ? "text-danger" : "text-forest"
              }`}
            />
            <CurrencyPill code={from} onPress={() => setSheet("pickFrom")} />
          </View>
          {insufficient ? (
            <View className="mt-3 flex-row items-center gap-2">
              <AlertCircle size={16} color="#D92D20" strokeWidth={1.75} />
              <Text className="font-manrope text-xs text-danger">
                More than your available {formatMoney(balance, from)}
              </Text>
            </View>
          ) : (
            <Text className="mt-3 font-manrope text-xs text-muted">
              Available balance: {formatMoney(balance, from)}
            </Text>
          )}
        </View>

        {/* Swap button */}
        <View className="z-10 -my-5 items-center">
          <Pressable
            onPress={swap}
            className="h-12 w-12 items-center justify-center rounded-full border-4 border-surface bg-forest"
          >
            <ArrowUpDown size={18} color={LIME} strokeWidth={2} />
          </Pressable>
        </View>

        {/* You receive */}
        <View className="rounded-3xl border border-line bg-white p-5">
          <Text className="font-manrope text-sm text-muted">You receive</Text>
          <View className="mt-3 flex-row items-center justify-between gap-3">
            <Text className="flex-1 font-manrope-bold text-3xl text-forest">
              {formatMoney(receive, to)}
            </Text>
            <CurrencyPill code={to} onPress={() => setSheet("pickTo")} />
          </View>
          <Text className="mt-3 font-manrope text-xs text-muted">To your {to} wallet</Text>
        </View>

        {/* Summary */}
        <View className="mt-6 gap-4">
          <Pressable
            onPress={() => setSheet("rates")}
            className="flex-row items-center justify-between"
          >
            <Text className="font-manrope text-sm text-muted">Today's exchange rate</Text>
            <View className="flex-row items-center gap-2">
              <Text className="font-manrope-medium text-sm text-ink">{formatRate(from, to, rate)}</Text>
              <Text className="font-manrope-medium text-xs text-forest underline">View rates</Text>
            </View>
          </Pressable>
          <SummaryRow label="Transaction fee" value={formatMoney(FEE, from)} />
          <SummaryRow label="Amount you will receive" value={formatMoney(receive, to)} />
          <View className="h-px bg-line" />
          <SummaryRow label={`Total debited from ${from}`} value={formatMoney(pay, from)} />
        </View>

        <View className="mt-6 items-center">
          <View className="flex-row items-center gap-2 rounded-full bg-[#DDF5E6] px-4 py-2">
            <RefreshCw size={14} color="#15803D" strokeWidth={1.75} />
            <Text className="font-manrope-medium text-xs text-[#15803D]">
              Rate held for {formatClock(secondsLeft)}, then refreshed
            </Text>
          </View>
        </View>

        {insufficient ? (
          <Text className="mt-6 text-center font-manrope text-sm text-muted">
            Lower the amount or top up your {from} wallet first.
          </Text>
        ) : null}

        <View className="mt-6">
          <Button
            title="Continue"
            variant="forest"
            disabled={!canContinue}
            onPress={() => setSheet("confirm")}
          />
        </View>
      </ScrollView>

      {/* Wallet pickers */}
      <BottomSheet visible={sheet === "pickFrom"} onClose={() => setSheet("none")}>
        <Text className="font-manrope-medium text-lg text-ink">Convert from</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Choose the wallet you'll pay with</Text>
        <View className="mt-4">
          {wallets.map((w) => (
            <WalletOption
              key={w.currency}
              currency={w.currency}
              selected={from === w.currency}
              tag={w.currency === to ? "Receiving" : undefined}
              onPress={() => chooseFrom(w.currency)}
            />
          ))}
        </View>
      </BottomSheet>

      <BottomSheet visible={sheet === "pickTo"} onClose={() => setSheet("none")}>
        <Text className="font-manrope-medium text-lg text-ink">Convert to</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Choose the wallet you'll receive into</Text>
        <View className="mt-4">
          {wallets.map((w) => (
            <WalletOption
              key={w.currency}
              currency={w.currency}
              selected={to === w.currency}
              tag={w.currency === from ? "Paying" : undefined}
              onPress={() => chooseTo(w.currency)}
            />
          ))}
        </View>
      </BottomSheet>

      {/* Today's rates */}
      <BottomSheet visible={sheet === "rates"} onClose={() => setSheet("none")}>
        <Text className="font-manrope-medium text-lg text-ink">Today's rates</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          Updated {new Date().toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit" })} · sample rates
        </Text>
        <View className="mt-4">
          {PAIRS.map(([a, b]) => (
            <View key={`${a}-${b}`} className="flex-row items-center justify-between border-b border-line py-4">
              <View className="flex-row items-center gap-3">
                <Image source={FLAGS[a]} style={{ width: 28, height: 28, borderRadius: 14 }} />
                <Image source={FLAGS[b]} style={{ width: 28, height: 28, borderRadius: 14, marginLeft: -10 }} />
                <Text className="font-manrope-medium text-base text-ink">{`${a} to ${b}`}</Text>
              </View>
              <Text className="font-manrope text-sm text-ink">{formatRate(a, b, baseRate(a, b))}</Text>
            </View>
          ))}
        </View>
        <View className="mt-5 rounded-2xl bg-[#E9ECE7] p-4">
          <Text className="font-manrope text-sm leading-5 text-ink">
            Your rate is held for {RATE_SECONDS} seconds while you convert. If it changes before you confirm, we'll show you the new amount first.
          </Text>
        </View>
        <View className="mt-6">
          <Button title="Got it" variant="forest" onPress={() => setSheet("none")} />
        </View>
      </BottomSheet>

      {/* Confirm conversion */}
      <BottomSheet visible={sheet === "confirm"} onClose={() => setSheet("none")}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Confirm conversion</Text>
        <View className="mt-6 gap-4">
          <SummaryRow label="From" value={`${from} wallet`} />
          <SummaryRow label="To" value={`${to} wallet`} />
          <SummaryRow label="Amount deducted" value={formatMoney(pay, from)} />
          <SummaryRow label="Exchange rate" value={formatRate(from, to, rate)} />
          <SummaryRow label="Conversion fee" value={formatMoney(FEE, from)} />
          <View className="flex-row items-center justify-between">
            <Text className="font-manrope text-sm text-muted">Rate held for</Text>
            <View className="flex-row items-center gap-2 rounded-full bg-[#DDF5E6] px-3 py-1">
              <RefreshCw size={12} color="#15803D" strokeWidth={1.75} />
              <Text className="font-manrope-medium text-xs text-[#15803D]">{formatClock(secondsLeft)}</Text>
            </View>
          </View>
        </View>
        <View className="mt-6 items-center rounded-2xl bg-[#F1F4EF] p-5">
          <Text className="font-manrope text-sm text-muted">You receive</Text>
          <Text className="mt-2 font-manrope-bold text-3xl text-ink">{formatMoney(receive, to)}</Text>
        </View>
        <View className="mt-6 gap-3">
          <Button
            title="Convert now"
            variant="forest"
            onPress={() => {
              setPin("");
              setSheet("pin");
            }}
          />
          <Button title="Edit" variant="secondary" onPress={() => setSheet("none")} />
        </View>
      </BottomSheet>

      {/* Rate changed */}
      <BottomSheet visible={sheet === "rateChanged"} onClose={() => setSheet("none")}>
        <View className="items-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#E8FBEF]">
            <RefreshCw size={26} color={FOREST} strokeWidth={1.75} />
          </View>
          <Text className="mt-4 font-manrope-semibold text-xl text-ink">Exchange rate updated</Text>
          <Text className="mt-2 text-center font-manrope text-sm text-muted">
            The rate changed before you confirmed. Check the new amount before you convert.
          </Text>
        </View>
        <View className="mt-6 gap-4">
          <SummaryRow label="Previous rate" value={formatRate(from, to, rate)} muted />
          <SummaryRow label="New rate" value={formatRate(from, to, offeredRate)} />
          <SummaryRow label="Fee · deducted from total" value={formatMoney(FEE, from)} />
          <SummaryRow label="Amount exchanged" value={formatMoney(Math.max(pay - FEE, 0), from)} />
        </View>
        <View className="mt-6 items-center rounded-2xl bg-[#F1F4EF] p-5">
          <Text className="font-manrope text-sm text-muted">You now receive in {to}</Text>
          <Text className="mt-2 font-manrope-bold text-3xl text-ink">{formatMoney(offeredReceive, to)}</Text>
        </View>
        <View className="mt-6 gap-3">
          <Button title="Convert at new rate" variant="forest" onPress={acceptNewRate} />
          <Button title="Cancel" variant="secondary" onPress={() => setSheet("none")} />
        </View>
      </BottomSheet>

      {/* PIN */}
      <BottomSheet visible={sheet === "pin"} onClose={() => setSheet("none")}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Enter 6-digit PIN</Text>
        <PinPad value={pin} onChange={setPin} />
        <Pressable className="mt-6 items-center" onPress={() => {}}>
          <Text className="font-manrope-medium text-sm text-ink">Forgot PIN?</Text>
        </Pressable>
      </BottomSheet>

      {/* Converting */}
      <BottomSheet visible={sheet === "converting"}>
        <View className="items-center py-6">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E8FBEF]">
            <View className="h-8 w-8 rounded-full border-4 border-forest border-t-transparent" />
          </View>
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">
            Converting {formatMoney(pay, from)}
          </Text>
          <Text className="mt-2 px-4 text-center font-manrope text-sm text-muted">
            to {formatMoney(receive, to)} at {formatRate(from, to, rate)}. This usually takes a few seconds. Please keep the app open.
          </Text>
          <Pressable onPress={goToStatus} hitSlop={8} className="mt-6">
            <Text className="font-manrope-medium text-sm text-ink">Tap to see the result</Text>
          </Pressable>
        </View>
      </BottomSheet>
    </View>
  );
}