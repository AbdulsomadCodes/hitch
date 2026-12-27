import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Lock } from "lucide-react-native";
import { SettingsScaffold, CARD } from "../../components/SettingsScaffold";
import { patchProfile, useProfile, USER } from "../../libs/profile";

type EditKey = "tag" | "phone" | "email" | "address";
type Field = { label: string; value?: string; key?: EditKey };

export default function PersonalDetails() {
  const profile = useProfile();
  const [tag, setTag] = useState(USER.handle);
  const [editing, setEditing] = useState<EditKey | null>(null);
  const [draft, setDraft] = useState("");

  const values: Record<EditKey, string> = {
    tag,
    phone: profile.phone,
    email: profile.email,
    address: profile.address,
  };

  const fields: Field[] = [
    { label: "Full name", value: USER.name },
    { label: "Hitch tag", key: "tag" },
    { label: "Phone number", key: "phone" },
    { label: "Email", key: "email" },
    { label: "Date of birth", value: USER.dob },
    { label: "Home address", key: "address" },
    { label: "BVN", value: `•••••• ${USER.bvnLast4}` },
  ];

  const save = () => {
    if (!editing) return;
    if (editing === "tag") setTag(draft);
    if (editing === "phone") patchProfile({ phone: draft });
    if (editing === "email") patchProfile({ email: draft });
    if (editing === "address") patchProfile({ address: draft });
    setEditing(null);
  };

  return (
    <SettingsScaffold title="Personal details" subtitle="Keep your details up to date">
      <View className={`mt-6 ${CARD} py-2`}>
        {fields.map((f, i) => {
          const isLast = i === fields.length - 1;
          const borderClass = isLast ? "" : "border-b border-line";
          if (!f.key) {
            return (
              <View key={f.label} className={`flex-row items-center justify-between py-4 ${borderClass}`}>
                <View className="flex-1">
                  <Text className="font-manrope text-xs text-muted">{f.label}</Text>
                  <Text className="mt-1 font-manrope-medium text-base text-ink">{f.value}</Text>
                </View>
                <Lock size={16} color="#6B7280" strokeWidth={1.75} />
              </View>
            );
          }
          const key = f.key;
          const isEditing = editing === key;
          return (
            <View key={f.label} className={`py-4 ${borderClass}`}>
              <Text className="font-manrope text-xs text-muted">{f.label}</Text>
              {isEditing ? (
                <View className="mt-2 flex-row items-center gap-3">
                  <TextInput
                    value={draft}
                    onChangeText={setDraft}
                    autoCapitalize="none"
                    className="flex-1 rounded-xl border border-ink px-3 py-2 font-manrope text-base text-ink"
                  />
                  <Pressable onPress={save} className="rounded-full bg-forest px-4 py-2">
                    <Text className="font-manrope-medium text-sm text-white">Save</Text>
                  </Pressable>
                </View>
              ) : (
                <View className="mt-1 flex-row items-center justify-between">
                  <Text className="font-manrope-medium text-base text-ink">{values[key]}</Text>
                  <Pressable
                    onPress={() => {
                      setEditing(key);
                      setDraft(values[key]);
                    }}
                    hitSlop={8}
                  >
                    <Text className="font-manrope-medium text-sm text-ink">Edit</Text>
                  </Pressable>
                </View>
              )}
            </View>
          );
        })}
      </View>

      <Text className="mt-6 font-manrope text-xs leading-5 text-muted">
        Your name, date of birth and BVN come from your bank records. Contact support to change them.
      </Text>
    </SettingsScaffold>
  );
}