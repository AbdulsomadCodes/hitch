import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, Flag, Gauge, Globe, Repeat, Trash2, FileText } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { deleteCard, setSetting, useCard } from "../../libs/cards";
import { formatMoney } from "../../libs/homeData";

const INK = "#0B0F0C";
const FOREST = "#06231B";

export default function ManageCard() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const usedPct = Math.min(card.spent / card.monthlyLimit, 1) * 100;

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>
        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Manage card</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Choose where and how your card works</Text>

        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4">
          <View className="h-10 w-16 rounded-lg bg-forest" />
          <View className="flex-1">
            <Text className="font-manrope-medium text-base text-ink">{card.currency} card · •••• {card.last4}</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">Balance {formatMoney(card.balance, card.currency)}</Text>
          </View>
          <View className="rounded-full bg-[#DDF5E6] px-3 py-1">
            <Text className="font-manrope-medium text-xs text-[#15803D]">{card.frozen ? "Frozen" : "Active"}</Text>
          </View>
        </View>

        <Text className="mt-8 mb-2 font-manrope-medium text-xs uppercase tracking-widest text-muted">Payments</Text>
        <View className="rounded-3xl border border-line bg-white px-4">
          <ToggleRow Icon={Globe} label="Online payments" sub="Shops and websites" on={card.online} onChange={(v) => setSetting("online", v)} />
          <ToggleRow Icon={Repeat} label="Subscriptions" sub="Repeat payments, like streaming" on={card.subscriptions} onChange={(v) => setSetting("subscriptions", v)} />
          <ToggleRow Icon={Globe} label="Payments outside Nigeria" on={card.outsideNigeria} onChange={(v) => setSetting("outsideNigeria", v)} last />
        </View>

        <Text className="mt-8 mb-2 font-manrope-medium text-xs uppercase tracking-widest text-muted">Card</Text>
        <View className="rounded-3xl border border-line bg-white px-4">
          <View className="border-b border-line py-4">
            <View className="flex-row items-center gap-3">
              <IconBubble><Gauge size={16} color={FOREST} strokeWidth={1.75} /></IconBubble>
              <View className="flex-1">
                <Text className="font-manrope-medium text-base text-ink">Monthly spending limit</Text>
                <Text className="mt-1 font-manrope text-xs text-muted">
                  {formatMoney(card.spent, card.currency)} of {formatMoney(card.monthlyLimit, card.currency)} used
                </Text>
              </View>
              <Text className="font-manrope-medium text-sm text-ink">Edit</Text>
            </View>
            <View className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
              <View className="h-1.5 rounded-full bg-forest" style={{ width: `${usedPct}%` }} />
            </View>
          </View>

          <NavRow Icon={FileText} label="Card nickname" value={card.nickname} onPress={() => {}} />
          <NavRow Icon={Flag} label="Report a problem" sub="Unrecognised payment, card issue" onPress={() => router.push("/cards/report")} />
          <Pressable onPress={() => setDeleteOpen(true)} className="flex-row items-center gap-3 py-4">
            <IconBubble tone="danger"><Trash2 size={16} color="#D92D20" strokeWidth={1.75} /></IconBubble>
            <View className="flex-1">
              <Text className="font-manrope-medium text-base text-danger">Delete card</Text>
              <Text className="mt-1 font-manrope text-xs text-muted">Any balance goes back to your {card.currency} wallet</Text>
            </View>
            <ChevronRight size={18} color={INK} strokeWidth={1.75} />
          </Pressable>
        </View>
      </ScrollView>

      <BottomSheet visible={deleteOpen} onClose={() => setDeleteOpen(false)}>
        <View className="items-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E4]">
            <Trash2 size={26} color="#D92D20" strokeWidth={1.75} />
          </View>
          <Text className="mt-4 text-center font-manrope-semibold text-xl text-ink">Delete this card?</Text>
          <Text className="mt-2 px-2 text-center font-manrope text-sm text-muted">
            The {formatMoney(card.balance, card.currency)} left on it will move to your {card.currency} wallet. Subscriptions using this card will stop. You can't undo this.
          </Text>
        </View>
        <View className="mt-6 gap-3">
          <Button
            title="Delete card"
            variant="danger"
            onPress={() => {
              setDeleteOpen(false);
              deleteCard();
              router.replace("/cards");
            }}
          />
          <Button title="Keep my card" variant="secondary" onPress={() => setDeleteOpen(false)} />
        </View>
      </BottomSheet>
    </View>
  );
}

function IconBubble({ children, tone = "default" }: { children: React.ReactNode; tone?: "default" | "danger" }) {
  return (
    <View className={`h-9 w-9 items-center justify-center rounded-full ${tone === "danger" ? "bg-[#FDE4E4]" : "bg-[#DDF5E6]"}`}>
      {children}
    </View>
  );
}

function ToggleRow({
  Icon,
  label,
  sub,
  on,
  onChange,
  last = false,
}: {
  Icon: typeof Globe;
  label: string;
  sub?: string;
  on: boolean;
  onChange: (value: boolean) => void;
  last?: boolean;
}) {
  return (
    <View className={`flex-row items-center gap-3 py-4 ${last ? "" : "border-b border-line"}`}>
      <IconBubble><Icon size={16} color={FOREST} strokeWidth={1.75} /></IconBubble>
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{label}</Text>
        {sub ? <Text className="mt-1 font-manrope text-xs text-muted">{sub}</Text> : null}
      </View>
      <Pressable
        onPress={() => onChange(!on)}
        className={`h-7 w-12 justify-center rounded-full px-1 ${on ? "items-end bg-forest" : "items-start bg-line"}`}
      >
        <View className={`h-5 w-5 rounded-full ${on ? "bg-lime" : "bg-white"}`} />
      </Pressable>
    </View>
  );
}

function NavRow({
  Icon,
  label,
  sub,
  value,
  onPress,
}: {
  Icon: typeof Globe;
  label: string;
  sub?: string;
  value?: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="flex-row items-center gap-3 border-b border-line py-4">
      <IconBubble><Icon size={16} color={FOREST} strokeWidth={1.75} /></IconBubble>
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{label}</Text>
        {sub ? <Text className="mt-1 font-manrope text-xs text-muted">{sub}</Text> : null}
      </View>
      {value ? <Text className="mr-2 font-manrope text-sm text-muted">{value}</Text> : null}
      <ChevronRight size={18} color={INK} strokeWidth={1.75} />
    </Pressable>
  );
}