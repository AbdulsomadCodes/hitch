import { useState } from "react";
import { Image, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertCircle, Check, ChevronDown, ChevronLeft, RefreshCw } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { RATES, SYMBOLS, formatMoney, wallets, type Currency } from "../../libs/homeData";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };
const NAMES: Record<Currency, string> = {
  NGN: "Nigerian Naira",
  USD: "United States Dollar",
  GBP: "British Pound",
};

const FEE = 0.5;
const RATE_DROP = 0.01; // Used only for the rate-change preview until the backend sends live rates

const INK = "#0B0F0C";
const FOREST = "#06231B";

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

function SummaryRow({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className={`font-manrope text-sm ${muted ? "text-muted" : "text-ink"}`}>{label}</Text>
      <Text className={`font-manrope-medium text-sm ${muted ? "text-muted" : "text-ink"}`}>
        {value}
      </Text>
    </View>
  );
}

export default function TopUpConvert() {
  // All hooks sit at the top level of the component
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ from?: Currency }>();
  const [from, setFrom] = useState<Currency>(params.from ?? "GBP");
  const [to, setTo] = useState<Currency>(params.from === "USD" ? "GBP" : "USD");
  const [amount, setAmount] = useState("");
  const [picking, setPicking] = useState<"from" | "to" | null>(null);
  const [rateSheet, setRateSheet] = useState(false);

  // Derived values
  const balance = wallets.find((w) => w.currency === from)?.balance ?? 0;
  const pay = parseFloat(amount) || 0;
  const rate = RATES[from] / RATES[to];
  const receive = Math.max(pay - FEE, 0) * rate;
  const insufficient = pay > balance;
  const canContinue = pay > 0 && !insufficient && from !== to;

  // Rate-change preview values
  const newRate = rate - RATE_DROP;
  const newReceive = Math.max(pay - FEE, 0) * newRate;

  const onContinue = () => {
    setRateSheet(true);
  };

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
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full bg-white"
        >
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Top up via conversion</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          Enter amount and choose currency to convert to
        </Text>

        {/* You pay */}
        <View
          className={`mt-6 rounded-3xl border bg-white p-5 ${
            insufficient ? "border-danger" : "border-line"
          }`}
        >
          <Text className="font-manrope text-sm text-muted">You pay</Text>
          <View className="mt-3 flex-row items-center justify-between gap-3">
            <TextInput
              value={amount}
              onChangeText={onChangeAmount}
              placeholder={`${SYMBOLS[from]}0.00`}
              placeholderTextColor="#9CA3AF"
              keyboardType="decimal-pad"
              className={`flex-1 font-manrope-bold text-3xl ${
                insufficient ? "text-danger" : "text-forest"
              }`}
            />
            <CurrencyPill code={from} onPress={() => setPicking("from")} />
          </View>

          {insufficient ? (
            <View className="mt-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <AlertCircle size={16} color="#D92D20" strokeWidth={1.75} />
                <Text className="font-manrope text-xs text-danger">
                  More than your available {formatMoney(balance, from)}
                </Text>
              </View>
              <Pressable
                onPress={() => setAmount(String(balance))}
                className="rounded-full bg-forest px-4 py-2"
              >
                <Text className="font-manrope-medium text-xs text-white">Use max</Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {/* You receive */}
        <View className="mt-4 rounded-3xl border border-line bg-white p-5">
          <Text className="font-manrope text-sm text-muted">You receive</Text>
          <View className="mt-3 flex-row items-center justify-between gap-3">
            <Text className="flex-1 font-manrope-bold text-3xl text-forest">
              {pay > 0 ? formatMoney(receive, to) : `${SYMBOLS[to]}0.00`}
            </Text>
            <CurrencyPill code={to} onPress={() => setPicking("to")} />
          </View>
          <Text className="mt-3 font-manrope text-xs text-muted">To your {to} wallet</Text>
        </View>

        {/* Summary */}
        <View className="mt-6 gap-4">
          <SummaryRow
            label="Today's exchange rate"
            value={`${SYMBOLS[from]}1 = ${SYMBOLS[to]}${rate.toFixed(2)}`}
          />
          <SummaryRow label="Transaction fee" value={formatMoney(FEE, from)} />
          <SummaryRow label="Amount you will receive" value={formatMoney(receive, to)} />
          <View className="h-px bg-line" />
          <SummaryRow label={`Total debited from ${from}`} value={formatMoney(pay, from)} />
        </View>

        {insufficient ? (
          <Text className="mt-8 text-center font-manrope text-sm text-muted">
            Lower the amount or top up your {from} wallet first.
          </Text>
        ) : null}

        <View className="mt-6">
          <Button title="Continue" variant="forest" disabled={!canContinue} onPress={onContinue} />
        </View>
      </ScrollView>

      {/* Choose wallet sheet */}
      <BottomSheet visible={picking !== null} onClose={() => setPicking(null)}>
        <Text className="font-manrope-medium text-lg text-ink">Choose wallet</Text>
        <View className="mt-6 gap-6">
          {wallets.map((w) => {
            const selected = (picking === "from" ? from : to) === w.currency;
            return (
              <Pressable
                key={w.currency}
                onPress={() => {
                  if (picking === "from") setFrom(w.currency);
                  else setTo(w.currency);
                  setPicking(null);
                }}
                className="flex-row items-center gap-3"
              >
                <Image source={FLAGS[w.currency]} style={{ width: 32, height: 32, borderRadius: 16 }} />
                <View className="flex-1">
                  <Text className="font-manrope-medium text-base text-ink">{NAMES[w.currency]}</Text>
                  <Text className="font-manrope text-xs text-muted">
                    Balance {formatMoney(w.balance, w.currency)}
                  </Text>
                </View>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border ${
                    selected ? "border-forest bg-forest" : "border-line"
                  }`}
                >
                  {selected ? <Check size={14} color="#FFFFFF" strokeWidth={2} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </BottomSheet>

      {/* Exchange rate updated sheet */}
      <BottomSheet visible={rateSheet} onClose={() => setRateSheet(false)}>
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
          <SummaryRow
            label="Previous rate"
            value={`${SYMBOLS[from]}1 = ${SYMBOLS[to]}${rate.toFixed(2)}`}
            muted
          />
          <SummaryRow label="New rate" value={`${SYMBOLS[from]}1 = ${SYMBOLS[to]}${newRate.toFixed(2)}`} />
          <SummaryRow label="Fee · deducted from total" value={formatMoney(FEE, from)} />
          <SummaryRow label="Amount exchanged" value={formatMoney(Math.max(pay - FEE, 0), from)} />
        </View>

        <View className="mt-6 items-center rounded-2xl bg-[#F1F4EF] p-5">
          <Text className="font-manrope text-sm text-muted">You now receive in {to}</Text>
          <Text className="mt-2 font-manrope-bold text-3xl text-ink">{formatMoney(newReceive, to)}</Text>
        </View>

        <View className="mt-6 gap-3">
          <Button
            title="Convert at new rate"
            variant="forest"
            onPress={() => {
              setRateSheet(false);
              router.back();
            }}
          />
          <Button title="Cancel" variant="secondary" onPress={() => setRateSheet(false)} />
        </View>
      </BottomSheet>
    </View>
  );
}