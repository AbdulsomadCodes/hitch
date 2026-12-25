import { useState } from "react";
import { Image, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Clock, RotateCcw } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { formatMoney, wallets, type Currency } from "../../libs/homeData";
import { FEE, baseRate, formatRate } from "../../libs/conversion";

const successBadge = require("../../../assets/images/Component 1.png");

const TX_ID = "HTC27928790…";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatReceiptDateTime(date: Date) {
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const period = hours24 < 12 ? "am" : "pm";
  return `${hours12}:${minutes}${period} · ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

type Result = "success" | "pending" | "failed";

function balanceOf(currency: Currency) {
  return wallets.find((w) => w.currency === currency)?.balance ?? 0;
}

function DetailRow({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success" | "pending" | "failed";
}) {
  const color =
    tone === "success"
      ? "text-[#15803D]"
      : tone === "pending"
      ? "text-[#B7791F]"
      : tone === "failed"
      ? "text-danger"
      : "text-ink";
  return (
    <View className="flex-row items-center justify-between py-3">
      <Text className="font-manrope text-sm text-muted">{label}</Text>
      <Text className={`font-manrope-medium text-sm ${color}`}>{value}</Text>
    </View>
  );
}

export default function ConvertStatus() {
  const params = useLocalSearchParams<{
    result?: Result;
    from?: Currency;
    to?: Currency;
    pay?: string;
    received?: string;
    rate?: string;
    fee?: string;
  }>();
  const [doneAt] = useState(() => new Date());

  const result: Result = params.result ?? "success";
  const from: Currency = params.from ?? "GBP";
  const to: Currency = params.to ?? "USD";
  const pay = Number(params.pay ?? 0);
  const received = Number(params.received ?? 0);
  const rate = Number(params.rate ?? baseRate(from, to));
  const fee = Number(params.fee ?? FEE);

  const newFromBalance = balanceOf(from) - pay;
  const newToBalance = balanceOf(to) + received;
  const time = formatReceiptDateTime(doneAt);

  return (
    <View className="flex-1 justify-end bg-black/50">
      <BottomSheet visible>
        {result === "success" ? (
          <View className="items-center">
            <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Conversion successful</Text>
          </View>
        ) : null}

        {result === "pending" ? (
          <View className="items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FFF4DB]">
              <Clock size={34} color="#B7791F" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Conversion pending</Text>
            <Text className="mt-2 text-center font-manrope text-sm text-muted">
              We're waiting for final confirmation.
            </Text>
          </View>
        ) : null}

        {result === "failed" ? (
          <View className="items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
              <RotateCcw size={34} color="#D92D20" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Conversion failed</Text>
            <Text className="mt-2 text-center font-manrope text-sm text-muted">
              Your {formatMoney(pay, from)} is still in your {from} wallet.
            </Text>
          </View>
        ) : null}

        <Text className="mt-6 font-manrope-medium text-base text-ink">Transaction details</Text>
        <View className="mt-2">
          {result === "success" ? (
            <DetailRow label="Status" value="Completed" tone="success" />
          ) : result === "pending" ? (
            <DetailRow label="Status" value="Pending" tone="pending" />
          ) : (
            <DetailRow label="Status" value="Transaction failed" tone="failed" />
          )}
          <DetailRow label="From account" value={`${from} wallet`} />
          <DetailRow label="To" value={`${to} wallet`} />
          <DetailRow label="Time & Date" value={time} />
          <DetailRow label="Transaction ID" value={TX_ID} />
          <View className="my-2 h-px bg-line" />
          <DetailRow label="Amount" value={formatMoney(pay, from)} />
          <DetailRow label="Exchange rate" value={formatRate(from, to, rate)} />
          <DetailRow label="Conversion fee" value={formatMoney(fee, from)} />
          {result === "success" ? (
            <>
              <View className="my-2 h-px bg-line" />
              <DetailRow label="Total debited" value={formatMoney(pay, from)} />
              <DetailRow label="Total credited" value={formatMoney(received, to)} />
            </>
          ) : null}
        </View>

        {result === "success" ? (
          <View className="mt-4 rounded-2xl bg-[#F1F4EF] p-4">
            <Text className="font-manrope-medium text-sm text-ink">Updated balances</Text>
            <View className="mt-3 flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Image source={from === "GBP" ? require("../../../assets/images/uk.png") : require("../../../assets/images/us.png")} style={{ width: 28, height: 28, borderRadius: 14 }} />
                <Text className="font-manrope-medium text-sm text-ink">{from} wallet</Text>
              </View>
              <View className="items-end">
                <Text className="font-manrope-medium text-sm text-ink">{formatMoney(newFromBalance, from)}</Text>
                <Text className="font-manrope text-xs text-danger">−{formatMoney(pay, from)}</Text>
              </View>
            </View>
            <View className="my-3 h-px bg-line" />
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Image source={to === "USD" ? require("../../../assets/images/us.png") : require("../../../assets/images/uk.png")} style={{ width: 28, height: 28, borderRadius: 14 }} />
                <Text className="font-manrope-medium text-sm text-ink">{to} wallet</Text>
              </View>
              <View className="items-end">
                <Text className="font-manrope-medium text-sm text-ink">{formatMoney(newToBalance, to)}</Text>
                <Text className="font-manrope text-xs text-[#15803D]">+{formatMoney(received, to)}</Text>
              </View>
            </View>
          </View>
        ) : null}

        {result !== "success" ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              {result === "pending"
                ? `Don't convert again. Your ${to} wallet will update once this is confirmed, and we'll notify you.`
                : "We couldn't complete this conversion. Check your connection and try again, or contact support if it keeps happening."}
            </Text>
          </View>
        ) : null}

        <View className="mt-8 gap-3">
          {result === "success" ? (
            <>
              <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
              <Button title="View receipt" variant="secondary" onPress={() => {}} />
            </>
          ) : null}
          {result === "pending" ? (
            <>
              <Button title="View transaction" variant="forest" onPress={() => {}} />
              <Button title="Go to home" variant="secondary" onPress={() => router.replace("/dashboard")} />
            </>
          ) : null}
          {result === "failed" ? (
            <>
              <Button
                title="Try again"
                variant="forest"
                onPress={() => router.replace({ pathname: "/topup/convert", params: { from } })}
              />
              <Button title="Get help" variant="secondary" onPress={() => {}} />
            </>
          ) : null}
        </View>
      </BottomSheet>
    </View>
  );
}