import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Plus, Send } from "lucide-react-native";
import { Logo } from "../../components/Logo";

const INK = "#0B0F0C";
const FOREST = "#06231B";

type Message =
  | { id: string; from: "support" | "me"; kind: "text"; text: string; time: string }
  | { id: string; from: "me" | "support"; kind: "transfer"; time: string };

// TEMPORARY: a scripted conversation. Replace with your support chat backend.
const INITIAL: Message[] = [
  { id: "1", from: "support", kind: "text", text: "Hi Ademola, I'm Tolu from Hitch Support. How can I help today?", time: "10:31" },
  { id: "2", from: "me", kind: "text", text: "My top up hasn't shown in my NGN wallet yet.", time: "10:32" },
  { id: "3", from: "support", kind: "transfer", time: "10:32" },
  {
    id: "4",
    from: "support",
    kind: "text",
    text: "Thanks! I can see this transfer. It's still being confirmed with our banking partner, so please don't send it again. I'll keep an eye on it and message you here once it lands.",
    time: "10:34",
  },
];

export default function SupportChat() {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>(INITIAL);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), from: "me", kind: "text", text, time: "Now" },
    ]);
    setDraft("");
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center gap-3 border-b border-line px-6 pb-4">
        <Pressable onPress={() => goBack()} className="h-10 w-10 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={20} color={INK} strokeWidth={1.75} />
        </Pressable>
        <View className="h-10 w-10 items-center justify-center rounded-full bg-forest">
          <Logo size={22} />
        </View>
        <View>
          <Text className="font-manrope-medium text-base text-ink">Hitch Support</Text>
          <View className="flex-row items-center gap-2">
            <View className="h-2 w-2 rounded-full bg-[#15803D]" />
            <Text className="font-manrope text-xs text-muted">Usually replies in a few minutes</Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16, gap: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="items-center">
          <View className="rounded-full bg-[#E9ECE7] px-3 py-1">
            <Text className="font-manrope text-xs text-muted">Today</Text>
          </View>
        </View>

        {messages.map((m) => {
          const mine = m.from === "me";
          if (m.kind === "transfer") {
            return (
              <View key={m.id} className="flex-row items-center gap-3 self-end rounded-2xl border border-line bg-white p-3">
                <View className="h-10 w-10 items-center justify-center rounded-full bg-[#E9ECE7]">
                  <Plus size={18} color={INK} strokeWidth={1.75} />
                </View>
                <View>
                  <Text className="font-manrope-medium text-sm text-ink">Top up · Bank transfer</Text>
                  <Text className="font-manrope text-xs text-[#B7791F]">Pending · Today, 10:02</Text>
                </View>
                <Text className="font-manrope-medium text-sm text-ink">₦250,000</Text>
              </View>
            );
          }
          return (
            <View
              key={m.id}
              className={`max-w-[80%] rounded-2xl p-4 ${mine ? "self-end bg-forest" : "self-start border border-line bg-white"}`}
            >
              <Text className={`font-manrope text-sm leading-5 ${mine ? "text-white" : "text-ink"}`}>{m.text}</Text>
              <Text className={`mt-2 text-right font-manrope text-xs ${mine ? "text-white/60" : "text-muted"}`}>
                {m.time}
              </Text>
            </View>
          );
        })}
      </ScrollView>

      <View
        className="flex-row items-center gap-3 px-6 pt-2"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          placeholder="Write a message"
          placeholderTextColor="#9CA3AF"
          className="flex-1 rounded-full border border-line bg-white px-5 py-3 font-manrope text-base text-ink"
        />
        <Pressable onPress={send} className="h-12 w-12 items-center justify-center rounded-full bg-[#DDF5E6]">
          <Send size={18} color={FOREST} strokeWidth={1.75} />
        </Pressable>
      </View>
    </View>
  );
}