import { useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Download, Share2 } from "lucide-react-native";
import { Button } from "../../components/Button";
import { Chip } from "../../components/Chip";
import { goBack } from "../../libs/navigation";

const successBadge = require("../../../assets/images/Component 1.png");

const INK = "#0B0F0C";

const WALLETS = [
  { key: "All", label: "All wallets" },
  { key: "NGN", label: "NGN wallet" },
  { key: "USD", label: "USD wallet" },
  { key: "GBP", label: "GBP wallet" },
];
const PERIODS = [
  { key: "thisMonth", label: "This month" },
  { key: "lastMonth", label: "Last month" },
  { key: "last3", label: "Last 3 months" },
  { key: "custom", label: "Custom range" },
];
const FORMATS = ["PDF", "CSV (spreadsheet)"];

export default function Statement() {
  const insets = useSafeAreaInsets();
  const [wallet, setWallet] = useState("NGN");
  const [period, setPeriod] = useState("lastMonth");
  const [format, setFormat] = useState("PDF");
  const [done, setDone] = useState(false);

  const walletLabel = WALLETS.find((w) => w.key === wallet)?.label ?? "NGN wallet";
  const periodLabel = PERIODS.find((p) => p.key === period)?.label ?? "Last month";

  const topPad = { paddingTop: insets.top + 12, paddingHorizontal: 24 };

  if (done) {
    return (
      <View className="flex-1 justify-between bg-surface px-6" style={{ paddingTop: insets.top + 32, paddingBottom: insets.bottom + 24 }}>
        <View>
          <View className="items-center">
            <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
            <Text className="mt-6 font-manrope-semibold text-2xl text-ink">Your statement is ready</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm leading-5 text-muted">
              We've also sent a copy to the email on your account.
            </Text>
          </View>

          <View className="mt-8 flex-row items-center gap-4 rounded-2xl border border-line bg-white p-4">
            <View className="h-12 w-12 items-center justify-center rounded-xl bg-[#FDE4E4]">
              <Text className="font-manrope-bold text-xs text-danger">PDF</Text>
            </View>
            <View className="flex-1">
              <Text className="font-manrope-medium text-sm text-ink">
                Hitch_{wallet}_Statement_Nov2026.{format === "PDF" ? "pdf" : "csv"}
              </Text>
              <Text className="mt-1 font-manrope text-xs text-muted">6 pages · 248 KB</Text>
            </View>
          </View>

          <View className="mt-4 rounded-3xl border border-line bg-white px-5 py-2">
            <Row label="Wallet" value={walletLabel} />
            <Row label="Period" value="1 – 30 Nov 2026" />
            <Row label="Transactions" value="42" />
            <Row label="Opening balance" value="₦412,700.00" />
            <Row label="Closing balance" value="₦538,200.00" bold last />
          </View>
        </View>

        <View className="gap-3">
          <Button title="Download" variant="forest" onPress={() => {}} />
          <Button title="Share" variant="secondary" onPress={() => {}} />
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ ...topPad, paddingBottom: insets.bottom + 120 }}
      >
        <Pressable onPress={() => goBack("/history")} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Account statement</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Get a record of your transactions</Text>

        <Text className="mt-8 mb-3 font-manrope-medium text-sm text-ink">Wallet</Text>
        <View className="flex-row flex-wrap gap-2">
          {WALLETS.map((w) => (
            <Chip key={w.key} label={w.label} active={wallet === w.key} onPress={() => setWallet(w.key)} />
          ))}
        </View>

        <Text className="mt-6 mb-3 font-manrope-medium text-sm text-ink">Period</Text>
        <View className="flex-row flex-wrap gap-2">
          {PERIODS.map((p) => (
            <Chip key={p.key} label={p.label} active={period === p.key} onPress={() => setPeriod(p.key)} />
          ))}
        </View>

        <Text className="mt-6 mb-3 font-manrope-medium text-sm text-ink">Format</Text>
        <View className="flex-row flex-wrap gap-2">
          {FORMATS.map((f) => (
            <Chip key={f} label={f} active={format === f} onPress={() => setFormat(f)} />
          ))}
        </View>

        <View className="mt-10 rounded-2xl bg-[#E9ECE7] p-4">
          <Text className="font-manrope text-sm leading-5 text-ink">
            {walletLabel} · {periodLabel} · {format}. PDF is stamped for banks and visa applications. We'll also email you a copy.
          </Text>
        </View>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 24 }}>
        <Button title="Generate statement" variant="forest" onPress={() => setDone(true)} />
      </View>
    </View>
  );
}

function Row({ label, value, bold = false, last = false }: { label: string; value: string; bold?: boolean; last?: boolean }) {
  return (
    <View className={`flex-row items-center justify-between py-4 ${last ? "" : "border-b border-line"}`}>
      <Text className={`font-manrope text-sm ${bold ? "font-manrope-medium text-ink" : "text-muted"}`}>{label}</Text>
      <Text className="font-manrope-medium text-sm text-ink">{value}</Text>
    </View>
  );
}