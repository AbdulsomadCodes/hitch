import { useState } from "react";
import { Image, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Clock, RotateCcw } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { formatMoney } from "../../libs/homeData";

const successBadge = require("../../../assets/images/Component 1.png");

const TX_ID = "HTS50271846…";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatReceiptDateTime(date: Date) {
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const period = hours24 < 12 ? "am" : "pm";
  return `${hours12}:${minutes}${period} · ${date.getDate()} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

type Result = "success" | "pending" | "failed";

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

export default function SendStatus() {
  const params = useLocalSearchParams<{
    result?: Result;
    amount?: string;
    name?: string;
    handle?: string;
  }>();
  const [sentAt] = useState(() => new Date());

  const result: Result = params.result ?? "success";
  const amount = Number(params.amount ?? 0);
  const name = params.name ?? "Recipient";
  const amountText = formatMoney(amount, "NGN");
  const timeText = formatReceiptDateTime(sentAt);

  return (
    <View className="flex-1 justify-end bg-black/50">
      <BottomSheet visible>
        {result === "success" ? (
          <View className="items-center">
            <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Transfer successful</Text>
          </View>
        ) : null}

        {result === "pending" ? (
          <View className="items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FFF4DB]">
              <Clock size={34} color="#B7791F" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Transfer pending</Text>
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
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Transfer failed</Text>
            <Text className="mt-2 text-center font-manrope text-sm text-muted">
              Your money has not left your NGN wallet.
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
          <DetailRow label="Sent to" value={name} />
          <DetailRow label="From account" value="NGN wallet" />
          <DetailRow label="Time & Date" value={timeText} />
          <DetailRow label="Transaction ID" value={TX_ID} />
          <View className="my-2 h-px bg-line" />
          <DetailRow label="Amount sent" value={amountText} />
          <DetailRow label="Transfer fee" value="Free" />
          {result === "success" ? (
            <>
              <View className="my-2 h-px bg-line" />
              <DetailRow label="Total debited" value={amountText} />
            </>
          ) : null}
        </View>

        {result === "pending" ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              Do not send again. Check the transaction for updates before starting another transfer.
            </Text>
          </View>
        ) : null}

        {result === "failed" ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              We couldn't complete this transfer. Check your connection and try again, or contact support if it keeps happening.
            </Text>
          </View>
        ) : null}

        <View className="mt-8 gap-3">
          {result === "success" ? (
            <>
              <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
              <Button title="Share receipt" variant="secondary" onPress={() => {}} />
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
              <Button title="Try again" variant="forest" onPress={() => router.replace("/send")} />
              <Button title="Cancel" variant="secondary" onPress={() => router.replace("/dashboard")} />
            </>
          ) : null}
        </View>
      </BottomSheet>
    </View>
  );
}