import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Eye, Globe, LineChart, Lock, Moon, FileText, Info, ScanFace, Trash2, Wallet } from "lucide-react-native";
import { SectionLabel, CARD, SettingsScaffold } from "../../components/SettingsScaffold";
import { SettingRow } from "../../components/SettingRow";
import { Toggle } from "../../components/Toggle";
import { setPref, useProfile, type Prefs } from "../../libs/profile";

// Cycles through a preference's options on each tap
function next<T>(options: readonly T[], current: T): T {
  return options[(options.indexOf(current) + 1) % options.length];
}

const APPEARANCE = ["Light", "Dark", "System"] as const;
const LANGUAGE = ["English", "Yoruba", "Hausa"] as const;
const TOTALS = ["Naira (₦)", "US dollar ($)"] as const;
const LOCK = ["Immediately", "1 minute", "5 minutes"] as const;

export default function AppSettings() {
  const { prefs } = useProfile();
  const [cleared, setCleared] = useState(false);

  return (
    <SettingsScaffold title="App settings" subtitle="How Hitch looks and behaves">
      <SectionLabel>Display</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={Moon} label="Appearance" onPress={() => setPref("appearance", next(APPEARANCE, prefs.appearance as Prefs["appearance"]))} right={<Text className="font-manrope text-sm text-muted">{prefs.appearance} ›</Text>} />
        <SettingRow Icon={Globe} label="Language" onPress={() => setPref("language", next(LANGUAGE, prefs.language as Prefs["language"]))} right={<Text className="font-manrope text-sm text-muted">{prefs.language} ›</Text>} />
        <SettingRow Icon={Wallet} label="Show totals in" onPress={() => setPref("totalsIn", next(TOTALS, prefs.totalsIn as Prefs["totalsIn"]))} right={<Text className="font-manrope text-sm text-muted">{prefs.totalsIn} ›</Text>} />
        <SettingRow Icon={Eye} label="Hide balances on Home" last right={<Toggle value={prefs.hideBalances} onChange={(v) => setPref("hideBalances", v)} />} />
      </View>

      <SectionLabel>App lock & alerts</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={ScanFace} label="Unlock with Face ID" right={<Toggle value={prefs.faceIdUnlock} onChange={(v) => setPref("faceIdUnlock", v)} />} />
        <SettingRow Icon={Lock} label="Lock app after" onPress={() => setPref("lockAfter", next(LOCK, prefs.lockAfter as Prefs["lockAfter"]))} right={<Text className="font-manrope text-sm text-muted">{prefs.lockAfter} ›</Text>} />
        <SettingRow Icon={LineChart} label="Rate alerts" sub="When USD or GBP moves 2%" last right={<Toggle value={prefs.rateAlerts} onChange={(v) => setPref("rateAlerts", v)} />} />
      </View>

      <SectionLabel>Storage & about</SectionLabel>
      <View className={CARD}>
        <SettingRow
          Icon={Trash2}
          label="Clear cached data"
          sub={cleared ? "Cleared" : "24 MB"}
          last={false}
          right={
            <Pressable onPress={() => setCleared(true)} className="rounded-full border border-line bg-white px-4 py-2">
              <Text className="font-manrope-medium text-sm text-ink">Clear</Text>
            </Pressable>
          }
        />
        <SettingRow Icon={FileText} label="Terms & privacy" onPress={() => {}} />
        <SettingRow Icon={Info} label="About Hitch" sub="Version 1.0.0" onPress={() => {}} last />
      </View>
    </SettingsScaffold>
  );
}