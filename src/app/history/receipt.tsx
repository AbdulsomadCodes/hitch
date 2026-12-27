import { useState } from "react";
import { Image, Pressable, ScrollView, Share, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Copy, FileText, Image as ImageIcon, MoreHorizontal } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { buildHistory } from "../../libs/history";
import { goBack } from "../../libs/navigation";

const logo = require("../../../assets/images/logo.png");

const INK = "#0B0F0C";
const FOREST = "#06231B";
const ALL = buildHistory();

export default function Receipt() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const item = ALL.find((i) => i.id === id);
  const [sheetOpen, setSheetOpen] = useState(false);

  if (!item) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text className="font-manrope-medium text-base text-ink">This transaction couldn't be found.</Text>
        <View className="mt-6 w-full">
          <Button title="Back to history" variant="forest" onPress={() => goBack("/history")} />
        </View>
      </View>
    );
  }

  // TEMPORARY: transaction IDs are derived from the item id. Use the real ID from your API.
  const txId = `HTS${item.id.replace(/\W/g, "").toUpperCase().padEnd(10, "0").slice(0, 10)}`;
  const statusText = item.status === "completed" ? "Successful" : item.status === "pending" ? "Pending" : "Failed";
  const statusClass =
    item.status === "completed" ? "text-[#15803D]" : item.status === "pending" ? "text-[#B7791F]" : "text-danger";
  const message = `Hitch receipt\n${item.title}\n${item.amount}\n${item.time}\nTransaction ID: ${txId}`;

  const rows = [
    { label: "Status", value: statusText, className: statusClass },
    { label: item.amountIn ? "From" : "Sent to", value: item.title, className: "text-ink" },
    { label: "Wallet", value: `${item.currency} wallet`, className: "text-ink" },
    { label: "Date & time", value: item.time, className: "text-ink" },
    { label: "Transaction ID", value: txId, className: "text-ink" },
  ];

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
        <Pressable onPress={() => goBack("/history")} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Receipt</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Share it as proof of payment</Text>

        <View className="mt-6 rounded-3xl bg-white p-5">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Image source={logo} style={{ width: 22, height: 22 }} resizeMode="contain" />
              <Text className="font-manrope-bold text-base text-forest">Hitch.</Text>
            </View>
            <Text className="font-manrope text-xs uppercase tracking-widest text-muted">Transfer receipt</Text>
          </View>

          <View className="mt-6 items-center">
            <Text className="font-manrope text-xs text-muted">{item.amountIn ? "Amount received" : "Amount sent"}</Text>
            <Text className="mt-2 font-manrope-bold text-3xl text-ink">{item.amount}</Text>
          </View>

          <View className="mt-6" style={{ borderTopWidth: 1, borderStyle: "dashed", borderColor: "#D5DDD3" }} />

          {rows.map((row) => (
            <View key={row.label} className="flex-row items-center justify-between py-3">
              <Text className="font-manrope text-sm text-muted">{row.label}</Text>
              <Text className={`font-manrope-medium text-sm ${row.className}`}>{row.value}</Text>
            </View>
          ))}

          <View className="mt-3" style={{ borderTopWidth: 1, borderStyle: "dashed", borderColor: "#D5DDD3" }} />
          <Text className="mt-4 text-center font-manrope text-xs leading-5 text-muted">
            Questions about this payment? Open Help in the Hitch app and quote the transaction ID.
          </Text>
        </View>

        <View className="mt-8 gap-3">
          <Button title="Share receipt" variant="forest" onPress={() => setSheetOpen(true)} />
          <Button title="Download PDF" variant="secondary" onPress={() => setSheetOpen(true)} />
        </View>
      </ScrollView>

      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)}>
        <Text className="font-manrope-medium text-lg text-ink">Share receipt</Text>
        <View className="mt-4 gap-1">
          <ShareOption
            Icon={ImageIcon}
            label="Save as image"
            onPress={() => {
              setSheetOpen(false);
              Share.share({ message });
            }}
          />
          <ShareOption
            Icon={FileText}
            label="Save as PDF"
            onPress={() => {
              setSheetOpen(false);
              Share.share({ message });
            }}
          />
          <ShareOption
            Icon={Copy}
            label="Copy transaction ID"
            onPress={() => {
              Clipboard.setStringAsync(txId);
              setSheetOpen(false);
            }}
          />
          <ShareOption
            Icon={MoreHorizontal}
            label="More options"
            onPress={() => {
              setSheetOpen(false);
              Share.share({ message });
            }}
          />
        </View>
        <View className="mt-6">
          <Button title="Cancel" variant="secondary" onPress={() => setSheetOpen(false)} />
        </View>
      </BottomSheet>
    </View>
  );
}

function ShareOption({
  Icon,
  label,
  onPress,
}: {
  Icon: typeof Copy;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-4 py-3">
      <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DDF5E6]">
        <Icon size={18} color={FOREST} strokeWidth={1.75} />
      </View>
      <Text className="font-manrope-medium text-base text-ink">{label}</Text>
    </Pressable>
  );
}