import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowDownLeft, ArrowUpRight, BadgeCheck, ChevronLeft, Star, UserMinus } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { removeContact, toggleFavourite, useContacts } from "../../libs/contacts";

const INK = "#0B0F0C";
const FOREST = "#06231B";
const LIME = "#B5F93E";

// TEMPORARY: stats and activity are mock data. Replace with your transactions API.
const STATS: Record<string, { sent: string; received: string }> = {
  chioma: { sent: "₦58,000.00", received: "₦12,500.00" },
};
const ACTIVITY: Record<string, { title: string; time: string; amount: string; tone: "in" | "out" }[]> = {
  chioma: [
    { title: "Sent to Chioma", time: "Today, 10:42", amount: "−₦50,000.00", tone: "out" },
    { title: "Received from Chioma", time: "28 Nov, 18:05", amount: "+₦12,500.00", tone: "in" },
    { title: "Sent to Chioma", time: "14 Nov, 09:17", amount: "−₦8,000.00", tone: "out" },
  ],
};

function ActionButton({
  label,
  onPress,
  children,
  tone = "default",
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
  tone?: "default" | "primary" | "danger";
}) {
  const bg = tone === "primary" ? "bg-forest" : tone === "danger" ? "bg-[#FDE4E4]" : "bg-[#E9ECE7]";
  return (
    <Pressable onPress={onPress} className="w-20 items-center gap-2">
      <View className={`h-14 w-14 items-center justify-center rounded-full ${bg}`}>{children}</View>
      <Text className={`font-manrope text-xs ${tone === "danger" ? "text-danger" : "text-ink"}`}>{label}</Text>
    </Pressable>
  );
}

export default function ContactDetail() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ id?: string }>();
  const contact = useContacts().find((c) => c.id === params.id);
  const [removeOpen, setRemoveOpen] = useState(false);

  if (!contact) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6">
        <Text className="font-manrope-medium text-base text-ink">This contact couldn't be found.</Text>
        <View className="mt-6 w-full">
          <Button title="Back to contacts" variant="forest" onPress={() => goBack()} />
        </View>
      </View>
    );
  }

  const stats = STATS[contact.id] ?? { sent: "₦0.00", received: "₦0.00" };
  const activity = ACTIVITY[contact.id] ?? [];
  const firstName = contact.name.split(" ")[0];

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

        <View className="mt-6 items-center">
          <View className="h-24 w-24 items-center justify-center rounded-full" style={{ backgroundColor: contact.bg }}>
            <Text className="font-manrope-medium text-2xl" style={{ color: contact.text }}>
              {contact.initials}
            </Text>
          </View>
          <View className="mt-4 flex-row items-center gap-2">
            <Text className="font-manrope-medium text-xl text-ink">{contact.name}</Text>
            {contact.verified ? <BadgeCheck size={18} color={FOREST} strokeWidth={1.75} fill={LIME} /> : null}
          </View>
          <Text className="mt-1 font-manrope text-sm text-muted">
            {contact.handle} · phone ending {contact.phoneLast4}
          </Text>
        </View>

        <View className="mt-8 flex-row justify-center gap-6">
          <ActionButton label="Send" tone="primary" onPress={() => router.push({ pathname: "/send/amount", params: { kind: "user", name: contact.name, handle: contact.handle, initials: contact.initials, bg: contact.bg, text: contact.text } })}>
            <ArrowUpRight size={20} color={LIME} strokeWidth={1.75} />
          </ActionButton>
          <ActionButton label={contact.favourite ? "Unfavourite" : "Favourite"} onPress={() => toggleFavourite(contact.id)}>
            <Star size={20} color={INK} strokeWidth={1.75} fill={contact.favourite ? INK : "none"} />
          </ActionButton>
          <ActionButton label="Remove" tone="danger" onPress={() => setRemoveOpen(true)}>
            <UserMinus size={20} color="#D92D20" strokeWidth={1.75} />
          </ActionButton>
        </View>

        <View className="mt-8 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-[#F1F4EF] p-4">
            <Text className="font-manrope text-xs text-muted">You've sent</Text>
            <Text className="mt-2 font-manrope-bold text-lg text-ink">{stats.sent}</Text>
          </View>
          <View className="flex-1 rounded-2xl bg-[#F1F4EF] p-4">
            <Text className="font-manrope text-xs text-muted">You've received</Text>
            <Text className="mt-2 font-manrope-bold text-lg text-ink">{stats.received}</Text>
          </View>
        </View>

        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">Recent activity</Text>
          {activity.length > 0 ? <Text className="font-manrope text-sm text-muted">See all</Text> : null}
        </View>

        {activity.length === 0 ? (
          <Text className="mt-4 font-manrope text-sm text-muted">
            No transactions with {firstName} yet.
          </Text>
        ) : (
          <View className="mt-4 gap-5">
            {activity.map((a, i) => (
              <View key={i} className="flex-row items-center gap-3">
                <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
                  {a.tone === "in" ? (
                    <ArrowDownLeft size={18} color={FOREST} strokeWidth={1.75} />
                  ) : (
                    <ArrowUpRight size={18} color={FOREST} strokeWidth={1.75} />
                  )}
                </View>
                <View className="flex-1">
                  <Text className="font-manrope-medium text-base text-ink">{a.title}</Text>
                  <Text className="mt-1 font-manrope text-xs text-muted">{a.time}</Text>
                </View>
                <Text className={`font-manrope-medium text-sm ${a.tone === "in" ? "text-[#15803D]" : "text-ink"}`}>
                  {a.amount}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <BottomSheet visible={removeOpen} onClose={() => setRemoveOpen(false)}>
        <View className="items-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E4]">
            <UserMinus size={26} color="#D92D20" strokeWidth={1.75} />
          </View>
          <Text className="mt-4 text-center font-manrope-semibold text-xl text-ink">
            Remove {firstName} from contacts?
          </Text>
          <Text className="mt-2 px-2 text-center font-manrope text-sm text-muted">
            {firstName} will leave your contacts and favourites. Your transaction history with {firstName} stays, and you can add {firstName} again with {contact.handle}.
          </Text>
        </View>
        <View className="mt-6 gap-3">
          <Button
            title="Remove contact"
            variant="forest"
            onPress={() => {
              setRemoveOpen(false);
              removeContact(contact.id);
              goBack();
            }}
          />
          <Button title="Cancel" variant="secondary" onPress={() => setRemoveOpen(false)} />
        </View>
      </BottomSheet>
    </View>
  );
}