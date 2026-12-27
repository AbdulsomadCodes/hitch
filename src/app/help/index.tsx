import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ArrowRightLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mail,
  MessageCircle,
  Search,
  Send,
  ArrowDownLeft,
} from "lucide-react-native";

const INK = "#0B0F0C";
const FOREST = "#06231B";
const LIME = "#B5F93E";
const MUTED = "#6B7280";

const TOPICS = [
  { label: "Top ups", Icon: ArrowDownLeft },
  { label: "Sending money", Icon: Send },
  { label: "Converting", Icon: ArrowRightLeft },
  { label: "Account & security", Icon: Lock },
];

export default function HelpIndex() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  const questions = [
    { q: "How long does a top up take?", a: "Bank transfers to your NGN account details usually arrive within minutes. Some banks can take up to a few hours." },
    { q: "Why was my transfer declined?", a: "Transfers can be declined if the recipient's account can't accept the currency, or if the details don't match. Your balance is not charged." },
    { q: "How is my conversion rate set?", a: "Rates are shown before you convert and are held for 30 seconds. If they change, we'll show you the new amount first." },
  ];

  const filtered = questions.filter((item) => !query || item.q.toLowerCase().includes(query.toLowerCase()));

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 120,
        }}
      >
        <Pressable onPress={() => goBack()} className="h-12 w-12 items-center justify-center rounded-full bg-white">
          <ChevronLeft size={22} color={INK} strokeWidth={1.75} />
        </Pressable>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Help & support</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">Hi Ademola, how can we help?</Text>

        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
          <Search size={18} color={MUTED} strokeWidth={1.75} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search help articles"
            placeholderTextColor="#9CA3AF"
            className="flex-1 font-manrope text-base text-ink"
          />
        </View>

        <Text className="mt-8 font-manrope-medium text-lg text-ink">Popular topics</Text>
        <View className="mt-3 flex-row flex-wrap justify-between gap-y-3">
          {TOPICS.map(({ label, Icon }) => (
            <Pressable
              key={label}
              onPress={() => router.push("/help/article")}
              className="w-[48%] flex-row items-center gap-3 rounded-2xl border border-line bg-white p-4"
            >
              <View className="h-9 w-9 items-center justify-center rounded-full bg-[#DDF5E6]">
                <Icon size={16} color={FOREST} strokeWidth={1.75} />
              </View>
              <Text className="flex-1 font-manrope-medium text-sm text-ink">{label}</Text>
            </Pressable>
          ))}
        </View>

        <Text className="mt-8 font-manrope-medium text-lg text-ink">Common questions</Text>
        <View className="mt-3 rounded-3xl border border-line bg-white px-5">
          {filtered.map((item, index) => {
            const open = openQuestion === index;
            return (
              <View key={item.q} className={index < filtered.length - 1 ? "border-b border-line" : ""}>
                <Pressable
                  onPress={() => setOpenQuestion(open ? null : index)}
                  className="flex-row items-center justify-between py-4"
                >
                  <Text className="flex-1 pr-4 font-manrope-medium text-sm text-ink">{item.q}</Text>
                  {open ? (
                    <ChevronDown size={18} color={INK} strokeWidth={1.75} />
                  ) : (
                    <ChevronRight size={18} color={INK} strokeWidth={1.75} />
                  )}
                </Pressable>
                {open ? <Text className="pb-4 font-manrope text-sm leading-5 text-muted">{item.a}</Text> : null}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <View
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-forest px-6 pt-5"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <Text className="font-manrope-medium text-base text-white">Still need help?</Text>
        <Text className="mt-1 font-manrope text-xs text-white/70">
          Our support team usually replies within a few minutes.
        </Text>
        <View className="mt-4 flex-row gap-3">
          <Pressable
            onPress={() => router.push("/help/chat")}
            className="flex-1 flex-row items-center justify-center gap-2 rounded-full bg-lime py-3"
          >
            <MessageCircle size={16} color={INK} strokeWidth={1.75} />
            <Text className="font-manrope-medium text-sm text-ink">Chat with us</Text>
          </Pressable>
          <Pressable className="flex-1 flex-row items-center justify-center gap-2 rounded-full bg-white/10 py-3">
            <Mail size={16} color="#FFFFFF" strokeWidth={1.75} />
            <Text className="font-manrope-medium text-sm text-white">Email us</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}