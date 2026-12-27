import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Image, Pressable, ScrollView, Share, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ChevronDown,
  ChevronLeft,
  Copy,
  Info,
  MessageCircle,
  MoreHorizontal,
} from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { formatMoney, wallets, type Currency } from "../../libs/homeData";

const usFlag = require("../../../assets/images/us.png");
const gbFlag = require("../../../assets/images/uk.png");
const ngFlag = require("../../../assets/images/svg.png");
const successBadge = require("../../../assets/images/Component 1.png");

const FLAGS: Record<Currency, number> = { NGN: ngFlag, USD: usFlag, GBP: gbFlag };

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

// TEMPORARY: shows a test button that opens the "Money received" sheet on the naira screen.
const SHOW_TEST_INCOMING = true;

type Row = { label: string; value: string };
type Group = { title?: string; rows: Row[] };
type Details = {
  subtitle: string;
  accountNumber: string;
  bankName: string;
  groups: Group[];
  note: string;
};

// TEMPORARY: account details are mock values. Replace with your banking partner's data.
const DETAILS: Record<Currency, Details> = {
  NGN: {
    subtitle: "Share these details to get paid in naira",
    accountNumber: "8124 5609 37",
    bankName: "Hitch Partner Bank",
    groups: [
      {
        rows: [
          { label: "Account holder", value: "Ademola Tiwatope" },
          { label: "Bank name", value: "Hitch Partner Bank" },
          { label: "Account number", value: "8124 5609 37" },
          { label: "Hitch tag", value: "@ademola.t" },
        ],
      },
    ],
    note: "Anyone can pay into this account from a Nigerian bank. Money shows in your NGN wallet once the bank confirms it.",
  },
  USD: {
    subtitle: "Share these details to get paid in dollars",
    accountNumber: "2199 0677 6188",
    bankName: "Lead",
    groups: [
      {
        rows: [
          { label: "Account holder", value: "Ademola Tiwatope" },
          { label: "Bank name", value: "Lead" },
          { label: "Account number", value: "2199 0677 6188" },
          { label: "Account type", value: "Checking" },
        ],
      },
      {
        title: "Routing numbers",
        rows: [
          { label: "ACH routing number", value: "101019645" },
          { label: "Wire routing number", value: "101019645" },
          { label: "Bank address", value: "1801 Main St., Kansas City, MO 64108" },
        ],
      },
    ],
    note: "Use the routing number that matches the sender's transfer method: ACH or wire.",
  },
  GBP: {
    subtitle: "Share these details to get paid in pounds",
    accountNumber: "12345678",
    bankName: "Hitch Partner Bank UK",
    groups: [
      {
        rows: [
          { label: "Account holder", value: "Ademola Tiwatope" },
          { label: "Bank name", value: "Hitch Partner Bank UK" },
          { label: "Sort code", value: "12-34-56" },
          { label: "Account number", value: "12345678" },
        ],
      },
      {
        title: "International transfers",
        rows: [
          { label: "IBAN", value: "GB00 HTCH 1234 5612 3456 78" },
          { label: "BIC / SWIFT", value: "HTCHGB2L" },
        ],
      },
    ],
    note: "Use sort code and account number for UK transfers. Use IBAN and BIC for payments from outside the UK.",
  },
};

const NAMES: Record<Currency, string> = {
  NGN: "NGN",
  USD: "USD",
  GBP: "GBP",
};

function allDetailsText(currency: Currency) {
  return DETAILS[currency].groups
    .flatMap((g) => g.rows.map((r) => `${r.label}: ${r.value}`))
    .join("\n");
}

export default function ReceiveDetails() {
  // All hooks sit at the top level of the component
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ currency?: string }>();
  const code = (params.currency?.toUpperCase() ?? "NGN") as Currency;
  const currency: Currency = code in DETAILS ? code : "NGN";
  const details = DETAILS[currency];

  const [shareOpen, setShareOpen] = useState(false);
  const [incomingOpen, setIncomingOpen] = useState(false);

  const balance = wallets.find((w) => w.currency === currency)?.balance ?? 0;
  const incomingAmount = 120000;
  const newBalance = balance + incomingAmount;
  const receivedAt = new Date().toLocaleString("en-GB", {
    hour: "numeric",
    minute: "2-digit",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const copy = (text: string) => {
    Clipboard.setStringAsync(text);
  };

  const shareDetails = () => {
    Share.share({ message: allDetailsText(currency) });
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
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack()}
            className="h-12 w-12 items-center justify-center rounded-full bg-white"
          >
            <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
          </Pressable>
          <Pressable
            onPress={() => router.replace("/receive")}
            className="flex-row items-center gap-2 rounded-full bg-white px-3 py-2"
          >
            <Image source={FLAGS[currency]} style={{ width: 24, height: 24, borderRadius: 12 }} />
            <Text className="font-manrope-medium text-sm text-ink">{currency}</Text>
            <ChevronDown size={16} color={INK} strokeWidth={1.75} />
          </Pressable>
        </View>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Receive money</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">{details.subtitle}</Text>

        {/* Detail groups */}
        <View className="mt-6 rounded-3xl border border-line bg-white px-5">
          {details.groups.map((group, gi) => (
            <View key={gi}>
              {group.title ? (
                <Text className="mt-5 font-manrope-medium text-xs uppercase tracking-widest text-forest">
                  {group.title}
                </Text>
              ) : null}
              {group.rows.map((row, ri) => (
                <View
                  key={row.label}
                  className={`flex-row items-center justify-between py-4 ${
                    ri < group.rows.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <View className="flex-1">
                    <Text className="font-manrope text-xs text-muted">{row.label}</Text>
                    <Text className="mt-1 font-manrope-medium text-base text-ink">{row.value}</Text>
                  </View>
                  <Pressable
                    onPress={() => copy(row.value)}
                    hitSlop={8}
                    className="h-9 w-9 items-center justify-center rounded-full bg-[#E9ECE7]"
                  >
                    <Copy size={16} color={FOREST} strokeWidth={1.75} />
                  </Pressable>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View className="mt-5 flex-row gap-3">
          <Info size={16} color={MUTED} strokeWidth={1.75} />
          <Text className="flex-1 font-manrope text-xs leading-5 text-muted">{details.note}</Text>
        </View>

        <View className="mt-10 gap-3">
          <Button title="Share account details" variant="forest" onPress={() => setShareOpen(true)} />
          <Button title="Copy all details" variant="secondary" onPress={() => copy(allDetailsText(currency))} />
        </View>

        {SHOW_TEST_INCOMING && currency === "NGN" ? (
          <Pressable onPress={() => setIncomingOpen(true)} className="mt-6 items-center">
            <Text className="font-manrope text-xs text-muted">Simulate incoming payment (test)</Text>
          </Pressable>
        ) : null}
      </ScrollView>

      {/* Share account details sheet */}
      <BottomSheet visible={shareOpen} onClose={() => setShareOpen(false)}>
        <Text className="text-center font-manrope-medium text-lg text-ink">Share account details</Text>

        <View className="mt-6 rounded-3xl border border-line bg-[#F7F9F6] p-5">
          <View className="flex-row items-center justify-between">
            <Logo size={28} />
            <View className="flex-row items-center gap-2 rounded-full bg-white px-3 py-2">
              <Image source={FLAGS[currency]} style={{ width: 20, height: 20, borderRadius: 10 }} />
              <Text className="font-manrope-medium text-xs text-ink">{currency}</Text>
            </View>
          </View>
          <Text className="mt-5 font-manrope text-xs text-muted">Pay</Text>
          <Text className="mt-1 font-manrope-medium text-base text-ink">Ademola Tiwatope</Text>
          <Text className="mt-4 font-manrope text-xs text-muted">Account number</Text>
          <Text className="mt-1 font-manrope-bold text-2xl text-forest">{details.accountNumber}</Text>
          <Text className="mt-4 font-manrope text-xs text-muted">Bank name</Text>
          <Text className="mt-1 font-manrope-medium text-base text-ink">{details.bankName}</Text>
          <Text className="mt-4 font-manrope text-xs text-muted">
            Send from any bank. Shared from Hitch.
          </Text>
        </View>

        <View className="mt-6 flex-row justify-around">
          <ShareAction label="Copy text" Icon={Copy} onPress={() => copy(allDetailsText(currency))} />
          <ShareAction label="Message" Icon={MessageCircle} onPress={shareDetails} />
          <ShareAction label="More" Icon={MoreHorizontal} onPress={shareDetails} />
        </View>

        <View className="mt-6">
          <Button title="Share" variant="forest" onPress={shareDetails} />
        </View>
      </BottomSheet>

      {/* Money received sheet (test) */}
      <BottomSheet visible={incomingOpen} onClose={() => setIncomingOpen(false)}>
        <View className="items-center">
          <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
          <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Money received</Text>
          <Text className="mt-2 px-4 text-center font-manrope text-sm text-muted">
            {formatMoney(incomingAmount, "NGN")} from Tunde Salako is now in your NGN wallet.
          </Text>
        </View>

        <Text className="mt-6 font-manrope-medium text-base text-ink">Transaction details</Text>
        <View className="mt-2">
          <ReceivedRow label="Status" value="Completed" tone="success" />
          <ReceivedRow label="From" value="Tunde Salako" />
          <ReceivedRow label="Sent via" value="Hitch · @tunde.salako" />
          <ReceivedRow label="Added to" value="NGN wallet" />
          <ReceivedRow label="Time & Date" value={receivedAt} />
          <View className="my-2 h-px bg-line" />
          <ReceivedRow label="Amount received" value={formatMoney(incomingAmount, "NGN")} />
          <ReceivedRow label="New NGN balance" value={formatMoney(newBalance, "NGN")} />
        </View>

        <View className="mt-8 gap-3">
          <Button title="Done" variant="forest" onPress={() => router.replace("/dashboard")} />
          <Button
            title="View wallet"
            variant="secondary"
            onPress={() => router.replace({ pathname: "/wallet/[currency]", params: { currency: "NGN" } })}
          />
        </View>
      </BottomSheet>
    </View>
  );
}

function ShareAction({
  label,
  Icon,
  onPress,
}: {
  label: string;
  Icon: typeof Copy;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="items-center gap-2">
      <View className="h-14 w-14 items-center justify-center rounded-full bg-[#E9ECE7]">
        <Icon size={20} color={FOREST} strokeWidth={1.75} />
      </View>
      <Text className="font-manrope text-xs text-ink">{label}</Text>
    </Pressable>
  );
}

function ReceivedRow({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success";
}) {
  return (
    <View className="flex-row items-center justify-between py-3">
      <Text className="font-manrope text-sm text-muted">{label}</Text>
      <Text className={`font-manrope-medium text-sm ${tone === "success" ? "text-[#15803D]" : "text-ink"}`}>
        {value}
      </Text>
    </View>
  );
}