import { View } from "react-native";
import { ArrowDownLeft, Bell, CreditCard, Mail, ShieldCheck, TrendingUp } from "lucide-react-native";
import { SectionLabel, CARD, SettingsScaffold } from "../../components/SettingsScaffold";
import { SettingRow } from "../../components/SettingRow";
import { Toggle } from "../../components/Toggle";
import { setPref, useProfile } from "../../libs/profile";

export default function NotificationSettings() {
  const { prefs } = useProfile();

  return (
    <SettingsScaffold title="Notifications" subtitle="Choose what we tell you about">
      <SectionLabel>Push notifications</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={ArrowDownLeft} label="Money in and out" right={<Toggle value={prefs.notifMoneyInOut} onChange={(v) => setPref("notifMoneyInOut", v)} />} />
        <SettingRow Icon={CreditCard} label="Card payments" right={<Toggle value={prefs.notifCardPayments} onChange={(v) => setPref("notifCardPayments", v)} />} />
        <SettingRow Icon={ShieldCheck} label="Security alerts" sub="New sign-ins and PIN changes" right={<View />} />
        <SettingRow Icon={TrendingUp} label="Rate alerts" sub="When USD or GBP rates move" last right={<Toggle value={prefs.rateAlerts} onChange={(v) => setPref("rateAlerts", v)} />} />
      </View>

      <SectionLabel>Email</SectionLabel>
      <View className={CARD}>
        <SettingRow Icon={Mail} label="Monthly statement" right={<Toggle value={prefs.emailMonthly} onChange={(v) => setPref("emailMonthly", v)} />} />
        <SettingRow Icon={Bell} label="News and offers" last right={<Toggle value={prefs.emailNews} onChange={(v) => setPref("emailNews", v)} />} />
      </View>
    </SettingsScaffold>
  );
}