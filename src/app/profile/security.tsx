import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { KeyRound, Lock, MessageSquare, Smartphone, ScanFace } from "lucide-react-native";
import { SectionLabel, CARD, SettingsScaffold } from "../../components/SettingsScaffold";
import { SettingRow } from "../../components/SettingRow";
import { Toggle } from "../../components/Toggle";
import { setPref, useProfile } from "../../libs/profile";

export default function Security() {
  const profile = useProfile();
  const [devices, setDevices] = useState([{ id: "samsung", name: "Samsung Galaxy S23", sub: "Last active 2 Nov · Abuja" }]);

  return (
    <SettingsScaffold title="Security" subtitle="Protect your money and account">
      <SectionLabel>PIN & password</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={KeyRound} label="Change transaction PIN" sub="Used to approve payments" onPress={() => router.push("/profile/change-pin")} />
        <SettingRow Icon={Lock} label="Change password" sub="Last changed 3 months ago" onPress={() => {}} last />
      </View>

      <SectionLabel>Sign-in</SectionLabel>
      <View className={CARD}>
        <SettingRow
          Icon={ScanFace}
          label="Sign in with Face ID"
          right={<Toggle value={profile.prefs.faceIdSignIn} onChange={(v) => setPref("faceIdSignIn", v)} />}
        />
        <SettingRow
          Icon={MessageSquare}
          label="Two-step verification"
          sub="Code by SMS on new devices"
          last
          right={<Toggle value={profile.prefs.twoStep} onChange={(v) => setPref("twoStep", v)} />}
        />
      </View>

      <SectionLabel>Devices</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={Smartphone} label="iPhone 15" sub="This device · Lagos" right={<Text className="font-manrope-medium text-sm text-[#15803D]">Active</Text>} />
        {devices.map((d, i) => (
          <SettingRow
            key={d.id}
            Icon={Smartphone}
            label={d.name}
            sub={d.sub}
            last={i === devices.length - 1}
            right={
              <Pressable onPress={() => setDevices((list) => list.filter((x) => x.id !== d.id))} hitSlop={8}>
                <Text className="font-manrope-medium text-sm text-danger">Sign out</Text>
              </Pressable>
            }
          />
        ))}
      </View>

      <Pressable onPress={() => router.push("/profile/close")} className="mt-10 items-center">
        <Text className="font-manrope-medium text-sm text-danger">Close my account</Text>
      </Pressable>
    </SettingsScaffold>
  );
}