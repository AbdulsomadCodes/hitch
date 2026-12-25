import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Clock, RotateCcw } from "lucide-react-native";
import { Button } from "../../components/Button";
import { formatMoney, wallets } from "../../libs/homeData";

const successBadge = require("../../../assets/images/Component 1.png");

type Result = "checking" | "success" | "pending" | "failed";

// TEMPORARY: the outcome the checking screen resolves to until the backend is connected.
const MOCK_OUTCOME: Exclude<Result, "checking"> = "success";
const CHECK_DELAY_MS = 2500;
const AMOUNT = 250000;
const TX_ID = "HTB82709134…";
const TIME = "9:41am · 11 Oct 2026";
const FOREST = "#06231B";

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

export default function TopUpStatus() {
  const params = useLocalSearchParams<{ result?: Result }>();
  const [state, setState] = useState<Result>(params.result ?? "checking");

  useEffect(() => {
    if (state !== "checking") return;
    const timer = setTimeout(() => setState(MOCK_OUTCOME), CHECK_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state]);

  const ngnBalance = wallets.find((w) => w.currency === "NGN")?.balance ?? 0;
  const amount = formatMoney(AMOUNT, "NGN");

  return (
    <View className="flex-1 justify-end bg-black/50">
      <View className="rounded-t-[32px] bg-white px-6 pb-10 pt-4">
        <View className="mb-6 h-1 w-10 self-center rounded-full bg-line" />

        {state === "checking" ? (
          <Hero>
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E8FBEF]">
              <ActivityIndicator size="large" color={FOREST} />
            </View>
            <Title text="Checking your transfer" />
            <Sub text="We're confirming your deposit with our banking partner. This usually takes a few minutes, and you can leave this screen." />
          </Hero>
        ) : null}

        {state === "success" ? (
          <Hero>
            <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
            <Title text="Top up successful" />
          </Hero>
        ) : null}

        {state === "pending" ? (
          <Hero>
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FFF4DB]">
              <Clock size={34} color="#B7791F" strokeWidth={1.75} />
            </View>
            <Title text="Transfer pending" />
            <Sub text="We haven't received confirmation from your bank yet." />
          </Hero>
        ) : null}

        {state === "failed" ? (
          <Hero>
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
              <RotateCcw size={34} color="#D92D20" strokeWidth={1.75} />
            </View>
            <Title text="Top up failed" />
            <Sub text="We couldn't confirm a transfer to your account details." />
          </Hero>
        ) : null}

        {/* Transaction details */}
        <Text className="mt-6 font-manrope-medium text-base text-ink">Transaction details</Text>

        {state === "checking" ? (
          <View className="mt-2">
            <DetailRow label="Status" value="Pending" tone="pending" />
            <DetailRow label="Method" value="Bank transfer" />
            <DetailRow label="Sent to" value="8124 5609 37" />
            <DetailRow label="Added to" value="NGN wallet" />
            <DetailRow label="Time & Date" value={TIME} />
          </View>
        ) : null}

        {state === "success" ? (
          <View className="mt-2">
            <DetailRow label="Status" value="Completed" tone="success" />
            <DetailRow label="Method" value="Bank transfer" />
            <DetailRow label="Added to" value="NGN wallet" />
            <DetailRow label="Time & Date" value={TIME} />
            <DetailRow label="Transaction ID" value={TX_ID} />
            <View className="my-2 h-px bg-line" />
            <DetailRow label="Amount received" value={amount} />
            <DetailRow label="Transaction fee" value={formatMoney(0, "NGN")} />
            <View className="my-2 h-px bg-line" />
            <DetailRow label="New NGN balance" value={formatMoney(ngnBalance + AMOUNT, "NGN")} />
          </View>
        ) : null}

        {state === "pending" ? (
          <View className="mt-2">
            <DetailRow label="Status" value="Pending" tone="pending" />
            <DetailRow label="Method" value="Bank transfer" />
            <DetailRow label="Added to" value="NGN wallet" />
            <DetailRow label="Time & Date" value={TIME} />
            <DetailRow label="Transaction ID" value={TX_ID} />
            <View className="my-2 h-px bg-line" />
            <DetailRow label="Expected amount" value={amount} />
          </View>
        ) : null}

        {state === "failed" ? (
          <View className="mt-2">
            <DetailRow label="Status" value="Transaction failed" tone="failed" />
            <DetailRow label="Method" value="Bank transfer" />
            <DetailRow label="Added to" value="NGN wallet" />
            <DetailRow label="Time & Date" value={TIME} />
            <DetailRow label="Transaction ID" value={TX_ID} />
            <View className="my-2 h-px bg-line" />
            <DetailRow label="Expected amount" value={amount} />
          </View>
        ) : null}

        {state !== "checking" && state !== "success" ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              {state === "failed"
                ? "If money left your bank account, it will be credited or returned after review. Get help if it doesn't arrive within 24 hours."
                : "Do not send the money again. If you've already transferred, it will appear in your NGN wallet once confirmed."}
            </Text>
          </View>
        ) : null}

        {state === "checking" ? (
          <View className="mt-4 rounded-2xl bg-[#E9ECE7] p-4">
            <Text className="font-manrope text-sm leading-5 text-ink">
              We'll notify you as soon as the money arrives. Your balance won't change until the deposit is confirmed.
            </Text>
          </View>
        ) : null}

        <View className="mt-8 gap-3">
          {state === "checking" ? (
            <>
              <Button title="Go to home" variant="forest" onPress={() => router.replace("/dashboard")} />
              <Button title="View transaction" variant="secondary" onPress={() => {}} />
            </>
          ) : null}
          {state === "success" ? (
            <>
              <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
              <Button
                        title="View wallet"
                        variant="secondary"
                        onPress={() =>
                        router.replace({ pathname: "/wallet/[currency]", params: { currency: "NGN" } })
                        }
/>
            </>
          ) : null}
          {state === "pending" ? (
            <>
              <Button title="View transaction" variant="forest" onPress={() => {}} />
              <Button title="Go to home" variant="secondary" onPress={() => router.replace("/dashboard")} />
            </>
          ) : null}
          {state === "failed" ? (
            <>
              <Button title="Try again" variant="forest" onPress={() => router.replace("/topup/bank")} />
              <Button title="Get help" variant="secondary" onPress={() => {}} />
            </>
          ) : null}
        </View>
      </View>
    </View>
  );
}

function Hero({ children }: { children: React.ReactNode }) {
  return <View className="items-center gap-4">{children}</View>;
}

function Title({ text }: { text: string }) {
  return <Text className="font-manrope-semibold text-2xl text-ink">{text}</Text>;
}

function Sub({ text }: { text: string }) {
  return <Text className="px-4 text-center font-manrope text-sm text-muted">{text}</Text>;
}