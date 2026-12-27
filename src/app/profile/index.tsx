import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as Clipboard from "expo-clipboard";
import {
  BadgeCheck,
  Bell,
  ChevronRight,
  CircleHelp,
  Copy,
  Gauge,
  IdCard,
  Link,
  LogOut,
  Settings,
  ShieldCheck,
  Eye,
} from "lucide-react-native";
import { BottomNav } from "../../components/BottomNav";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { SectionLabel, CARD } from "../../components/SettingsScaffold";
import { SettingRow } from "../../components/SettingRow";
import { Toggle } from "../../components/Toggle";
import { setPref, useProfile, USER } from "../../libs/profile";

const FOREST = "#06231B";

export default function ProfileIndex() {
  const insets = useSafeAreaInsets();
  const profile = useProfile();
  const [signOutOpen, setSignOutOpen] = useState(false);

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: insets.top + 12, paddingHorizontal: 24, paddingBottom: insets.bottom + 120 }}
      >
        <Text className="font-manrope-medium text-2xl text-ink">Profile</Text>

        <View className="mt-6 rounded-3xl border border-line bg-white p-5">
          <View className="flex-row items-center gap-4">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-[#E9ECE7]">
              <Text className="font-manrope-medium text-lg text-ink">{USER.initials}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-manrope-medium text-lg text-ink">{USER.name}</Text>
              <Pressable onPress={() => Clipboard.setStringAsync(USER.handle)} className="mt-1 flex-row items-center gap-2">
                <Text className="font-manrope text-sm text-muted">{USER.handle}</Text>
                <Copy size={14} color={FOREST} strokeWidth={1.75} />
              </Pressable>
            </View>
            <View className="flex-row items-center gap-1 rounded-full bg-[#DDF5E6] px-3 py-1">
              <BadgeCheck size={14} color="#15803D" strokeWidth={1.75} />
              <Text className="font-manrope-medium text-xs text-[#15803D]">Tier {USER.tier}</Text>
            </View>
          </View>
          <Pressable
            onPress={() => router.push("/profile/limits")}
            className="mt-4 flex-row items-center justify-between border-t border-line pt-4"
          >
            <Text className="font-manrope text-xs text-muted">
              Daily limit ₦{USER.dailyLimit.toLocaleString("en-US")} ·{" "}
              <Text className="font-manrope-medium text-ink">Upgrade to Tier 3</Text>
            </Text>
            <ChevronRight size={18} color="#0B0F0C" strokeWidth={1.75} />
          </Pressable>
        </View>

        <SectionLabel>Account</SectionLabel>
        <View className={CARD}>
          <SettingRow Icon={IdCard} label="Personal details" sub="Name, email, address" onPress={() => router.push("/profile/personal")} />
          <SettingRow Icon={Gauge} label="Limits & verification" sub={`Tier ${USER.tier} of 3`} onPress={() => router.push("/profile/limits")} />
          <SettingRow Icon={Link} label="Linked accounts" sub="Banks, Google, Apple" onPress={() => router.push("/profile/linked")} last />
        </View>

        <SectionLabel>Security</SectionLabel>
        <View className={CARD}>
          <SettingRow Icon={ShieldCheck} label="Security & PIN" sub="PIN, Face ID, devices" onPress={() => router.push("/profile/security")} />
          <SettingRow
            Icon={Eye}
            label="Hide balances on Home"
            last
            right={<Toggle value={profile.prefs.hideBalances} onChange={(v) => setPref("hideBalances", v)} />}
          />
        </View>

        <SectionLabel>Preferences</SectionLabel>
        <View className={CARD}>
          <SettingRow Icon={Bell} label="Notifications" onPress={() => router.push("/profile/notifications")} />
          <SettingRow Icon={Settings} label="App settings" sub="Theme, app lock, language" onPress={() => router.push("/profile/app-settings")} />
          <SettingRow Icon={CircleHelp} label="Help & support" onPress={() => router.push("/help")} last />
        </View>

        <View className={`mt-8 ${CARD}`}>
          <SettingRow Icon={LogOut} label="Sign out" danger onPress={() => setSignOutOpen(true)} last />
        </View>
      </ScrollView>

      <BottomSheet visible={signOutOpen} onClose={() => setSignOutOpen(false)}>
        <View className="items-center">
          <View className="h-16 w-16 items-center justify-center rounded-full bg-[#FDE4E4]">
            <LogOut size={26} color="#D92D20" strokeWidth={1.75} />
          </View>
          <Text className="mt-4 text-center font-manrope-semibold text-xl text-ink">Sign out of Hitch?</Text>
          <Text className="mt-2 px-4 text-center font-manrope text-sm text-muted">
            You'll need your phone number and password, or Face ID, to sign back in.
          </Text>
        </View>
        <View className="mt-6 gap-3">
          <Button
            title="Sign out"
            variant="danger"
            onPress={() => {
              setSignOutOpen(false);
              router.replace("/(auth)/sign-in");
            }}
          />
          <Button title="Cancel" variant="secondary" onPress={() => setSignOutOpen(false)} />
        </View>
      </BottomSheet>

      <BottomNav active="profile" />
    </View>
  );
}