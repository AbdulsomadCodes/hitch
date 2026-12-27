import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Eye, EyeOff, Globe, Lock, Wallet } from "lucide-react-native";
import { Button } from "../../components/Button";
import { CardActions } from "../../components/CardActions";
import { CardTxRow } from "../../components/CardTxRow";
import { VirtualCard } from "../../components/VirtualCard";
import { CARD_ACTIVITY, useCard } from "../../libs/cards";

const INK = "#0B0F0C";
const FOREST = "#06231B";

type ScreenState = "loaded" | "loading" | "error";
// Switch to "loading" or "error" to preview each design state.
const DEMO_STATE: ScreenState = "loaded";

export default function CardsIndex() {
  const insets = useSafeAreaInsets();
  const card = useCard();
  const [hidden, setHidden] = useState(false);
  const [state, setState] = useState<ScreenState>(DEMO_STATE);

  const topPad = { paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 32 };

  // No card yet: the intro screen
  if (!card.exists) {
    return (
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={topPad}>
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>
        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Cards</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Dollar and pound cards for paying online</Text>

        <View className="mt-6">
          <VirtualCard currency="USD" numberText="•••• •••• •••• ••••" />
        </View>

        <View className="mt-8 gap-5">
          {[
            { Icon: Globe, title: "Pay online anywhere", body: "Shop and pay for subscriptions in dollars or pounds." },
            { Icon: Wallet, title: "Fund from any wallet", body: "Top up your card from NGN, USD or GBP in seconds." },
            { Icon: Lock, title: "Freeze anytime", body: "Pause your card instantly if something looks wrong." },
          ].map(({ Icon, title, body }) => (
            <View key={title} className="flex-row gap-3">
              <View className="h-10 w-10 items-center justify-center rounded-full bg-[#DDF5E6]">
                <Icon size={18} color={FOREST} strokeWidth={1.75} />
              </View>
              <View className="flex-1">
                <Text className="font-manrope-medium text-base text-ink">{title}</Text>
                <Text className="mt-1 font-manrope text-sm text-muted">{body}</Text>
              </View>
            </View>
          ))}
        </View>

        <Text className="mt-10 text-center font-manrope text-sm text-muted">One-off creation fee: $2.00</Text>

        <View className="mt-6">
          <Button title="Get a virtual card" variant="forest" onPress={() => router.push("/cards/choose")} />
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={topPad}>
      <View className="flex-row items-center justify-between">
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>
        <Pressable onPress={() => setHidden((h) => !h)} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          {hidden ? <EyeOff size={20} color={INK} strokeWidth={1.75} /> : <Eye size={20} color={INK} strokeWidth={1.75} />}
        </Pressable>
      </View>

      <Text className="mt-5 font-manrope-medium text-2xl text-ink">My cards</Text>
      <Text className="mt-1 font-manrope text-sm text-muted">{card.currency} card · ending {card.last4}</Text>

      {state === "loading" ? (
        <View className="mt-6 h-56 rounded-3xl bg-[#E4EAE2]" />
      ) : state === "error" ? (
        <View className="mt-6 items-center rounded-3xl border border-dashed border-line bg-white p-8">
          <View className="h-14 w-14 items-center justify-center rounded-full bg-[#FDE4E4]">
            <Text className="font-manrope-bold text-xl text-danger">!</Text>
          </View>
          <Text className="mt-4 font-manrope-semibold text-lg text-ink">We couldn't load your card</Text>
          <Text className="mt-2 text-center font-manrope text-sm text-muted">
            Your card and its balance are safe. Check your connection and try again.
          </Text>
        </View>
      ) : (
        <>
          <Pressable onPress={() => router.push("/cards/detail")} className="mt-6">
            <VirtualCard
              currency={card.currency}
              last4={card.last4}
              balance={hidden ? undefined : card.balance}
              frozen={card.frozen}
            />
          </Pressable>

          <CardActions />

          {card.frozen ? (
            <View className="mt-6 rounded-2xl bg-[#E9ECE7] p-4">
              <Text className="font-manrope text-sm leading-5 text-ink">
                Your card is frozen. Payments and subscriptions on it will be declined until you unfreeze it.
              </Text>
            </View>
          ) : null}

          <View className="mt-8 flex-row items-center justify-between">
            <Text className="font-manrope-medium text-lg text-ink">Card activity</Text>
            <Pressable onPress={() => router.push("/cards/activity")}>
              <Text className="font-manrope text-sm text-muted">See all</Text>
            </Pressable>
          </View>
          <View className="mt-2 rounded-3xl border border-line bg-white px-4 py-2">
            {CARD_ACTIVITY.slice(0, 4).map((tx) => (
              <CardTxRow
                key={tx.id}
                tx={tx}
                onPress={tx.kind === "declined" ? () => router.push({ pathname: "/cards/declined", params: { merchant: tx.merchant ?? tx.title, amount: "120" } }) : undefined}
              />
            ))}
          </View>

          <Pressable onPress={() => router.push("/cards/manage")} className="mt-6 items-center">
            <Text className="font-manrope-medium text-sm text-danger">Delete card</Text>
          </Pressable>
        </>
      )}

      <Pressable onPress={() => setState(state === "error" ? "loaded" : "error")} className="mt-6 items-center">
        <Text className="font-manrope text-xs text-muted">Preview: {state === "error" ? "back to loaded" : "error state"}</Text>
      </Pressable>
    </ScrollView>
  );
}