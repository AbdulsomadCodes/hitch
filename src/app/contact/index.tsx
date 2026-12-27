import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react-native";
import { useContacts, type Contact } from "../../libs/contacts";

const INK = "#0B0F0C";
const MUTED = "#6B7280";

function Avatar({ contact, size = 48 }: { contact: Contact; size?: number }) {
  return (
    <View
      className="items-center justify-center rounded-full"
      style={{ width: size, height: size, backgroundColor: contact.bg }}
    >
      <Text className="font-manrope-medium text-sm" style={{ color: contact.text }}>
        {contact.initials}
      </Text>
    </View>
  );
}

export default function ContactsIndex() {
  const insets = useSafeAreaInsets();
  const all = useContacts();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = all.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.handle.toLowerCase().includes(q)
  );
  const favourites = filtered.filter((c) => c.favourite);

  const sorted = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  const sections = sorted.reduce<Record<string, Contact[]>>((acc, c) => {
    const letter = c.name[0].toUpperCase();
    (acc[letter] ??= []).push(c);
    return acc;
  }, {});
  const letters = Object.keys(sections).sort();

  const sendTo = (c: Contact) =>
    router.push({
      pathname: "/send/amount",
      params: { kind: "user", name: c.name, handle: c.handle, initials: c.initials, bg: c.bg, text: c.text },
    });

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
            onPress={() => router.push("/contact/add")}
            className="flex-row items-center gap-2 rounded-full bg-forest px-4 py-3"
          >
            <Plus size={16} color="#B5F93E" strokeWidth={2} />
            <Text className="font-manrope-medium text-sm text-white">Add</Text>
          </Pressable>
        </View>

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Contacts</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">People you can pay on Hitch</Text>

        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
          <Search size={18} color={MUTED} strokeWidth={1.75} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search name or @hitchtag"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            className="flex-1 font-manrope text-base text-ink"
          />
        </View>

        {favourites.length > 0 ? (
          <>
            <Text className="mt-8 font-manrope-medium text-lg text-ink">Favourites</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 16, paddingTop: 16 }}
            >
              {favourites.map((c) => (
                <Pressable
                  key={c.id}
                  onPress={() => router.push({ pathname: "/contact/[id]", params: { id: c.id } })}
                  className="items-center gap-2"
                >
                  <Avatar contact={c} size={56} />
                  <Text className="font-manrope text-xs text-ink">{c.name.split(" ")[0]}</Text>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : null}

        <Text className="mt-8 font-manrope-medium text-lg text-ink">All contacts</Text>

        {sorted.length === 0 ? (
          <Text className="mt-6 text-center font-manrope text-sm text-muted">
            No contacts match "{query}".
          </Text>
        ) : null}

        {letters.map((letter) => (
          <View key={letter} className="mt-4">
            <Text className="font-manrope-medium text-xs text-muted">{letter}</Text>
            {sections[letter].map((c) => (
              <View key={c.id} className="flex-row items-center gap-3 py-3">
                <Pressable
                  onPress={() => router.push({ pathname: "/contact/[id]", params: { id: c.id } })}
                  className="flex-1 flex-row items-center gap-3"
                >
                  <Avatar contact={c} />
                  <View className="flex-1">
                    <Text className="font-manrope-medium text-base text-ink">{c.name}</Text>
                    <Text className="mt-1 font-manrope text-xs text-muted">{c.handle}</Text>
                  </View>
                </Pressable>
                <Pressable
                  onPress={() => sendTo(c)}
                  className="rounded-full bg-[#E9ECE7] px-5 py-2"
                >
                  <Text className="font-manrope-medium text-sm text-ink">Send</Text>
                </Pressable>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}