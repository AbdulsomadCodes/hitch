import { goBack } from "../../libs/navigation";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Search, UserPlus } from "lucide-react-native";
import { Button } from "../../components/Button";
import { addContact, directory, useContacts } from "../../libs/contacts";

const INK = "#0B0F0C";
const FOREST = "#06231B";

export default function AddContact() {
  const insets = useSafeAreaInsets();
  const all = useContacts();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const digits = query.replace(/\D/g, "");
  const looksLikePhone = digits.length >= 10;

  const match = q
    ? directory.find(
        (d) =>
          d.handle.toLowerCase().includes(q) ||
          d.name.toLowerCase().includes(q) ||
          (looksLikePhone && digits.endsWith(d.phoneLast4))
      )
    : undefined;
  const alreadyAdded = match ? all.some((c) => c.id === match.id) : false;
  const notFound = !match && looksLikePhone;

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

        <Text className="mt-5 font-manrope-medium text-2xl text-ink">Add a contact</Text>
        <Text className="mt-1 font-manrope text-sm text-muted">
          Find someone on Hitch by phone number or @hitchtag
        </Text>

        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-ink bg-white px-4 py-3">
          <Search size={18} color={INK} strokeWidth={1.75} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Phone number or @hitchtag"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="none"
            keyboardType="default"
            className="flex-1 font-manrope text-base text-ink"
          />
        </View>

        {match ? (
          <View className="mt-6 items-center rounded-3xl border border-line bg-white p-6">
            <Text className="font-manrope text-xs text-muted">1 result</Text>
            <View
              className="mt-4 h-20 w-20 items-center justify-center rounded-full"
              style={{ backgroundColor: match.bg }}
            >
              <Text className="font-manrope-medium text-xl" style={{ color: match.text }}>
                {match.initials}
              </Text>
            </View>
            <Text className="mt-4 font-manrope-medium text-lg text-ink">{match.name}</Text>
            <Text className="mt-1 font-manrope text-xs text-muted">
              {match.handle} · phone ending {match.phoneLast4}
            </Text>
            <View className="mt-4 rounded-full bg-[#DDF5E6] px-3 py-1">
              <Text className="font-manrope-medium text-xs text-[#15803D]">Verified Hitch user</Text>
            </View>
          </View>
        ) : null}

        {notFound ? (
          <View className="mt-10 items-center">
            <View className="h-14 w-14 items-center justify-center rounded-full bg-[#E9ECE7]">
              <UserPlus size={22} color={FOREST} strokeWidth={1.75} />
            </View>
            <Text className="mt-4 font-manrope-semibold text-base text-ink">No Hitch account found</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              {query} isn't on Hitch yet. Invite them, or send money to their bank account instead.
            </Text>
          </View>
        ) : null}
      </ScrollView>

      <View className="gap-3 px-6 pb-10">
        {match ? (
          <>
            <Button
              title={alreadyAdded ? "Already in contacts" : "Add to contacts"}
              variant="forest"
              disabled={alreadyAdded}
              onPress={() => {
                addContact({ ...match, favourite: false });
                goBack();
              }}
            />
            <Button
              title="Send money"
              variant="secondary"
              onPress={() =>
                router.push({
                  pathname: "/send/amount",
                  params: { kind: "user", name: match.name, handle: match.handle, initials: match.initials, bg: match.bg, text: match.text },
                })
              }
            />
          </>
        ) : (
          <>
            <Button title="Invite to Hitch" variant="forest" onPress={() => {}} />
            <Button title="Send to a bank account" variant="secondary" onPress={() => router.push("/send")} />
          </>
        )}
      </View>
    </View>
  );
}