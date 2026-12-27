import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  CreditCard,
  Download,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  Wallet,
  WifiOff,
} from "lucide-react-native";
import { BottomNav } from "../../components/BottomNav";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { Chip } from "../../components/Chip";
import { buildHistory, type HistoryItem, type HistoryStatus } from "../../libs/history";
import type { Currency } from "../../libs/homeData";

const INK = "#0B0F0C";
const FOREST = "#06231B";
const MUTED = "#6B7280";

type ScreenState = "loaded" | "loading" | "empty" | "error";
// Switch to "loading", "empty", or "error" to preview each design state.
const DEMO_STATE: ScreenState = "loaded";

type DateKey = "thisMonth" | "last30" | "last3" | "custom";
type TypeKey = "in" | "out" | "convert" | "card" | "topup";
type StatusKey = HistoryStatus;
type WalletFilter = "All" | Currency;

type Filters = {
  wallet: WalletFilter;
  date: DateKey;
  types: TypeKey[];
  statuses: StatusKey[];
};

const DEFAULT: Filters = { wallet: "All", date: "last30", types: [], statuses: [] };

const DATE_LABEL: Record<DateKey, string> = {
  thisMonth: "This month",
  last30: "Last 30 days",
  last3: "Last 3 months",
  custom: "Custom range",
};
const TYPE_LABEL: Record<TypeKey, string> = {
  in: "Money in",
  out: "Money out",
  convert: "Conversions",
  card: "Card payments",
  topup: "Top ups",
};
const STATUS_LABEL: Record<StatusKey, string> = {
  completed: "Completed",
  pending: "Pending",
  failed: "Failed",
};
const GROUP_ORDER = ["Today", "Yesterday", "This week", "Earlier this month"];
const WALLETS: WalletFilter[] = ["All", "NGN", "USD", "GBP"];

const ALL = buildHistory();

function matchesType(item: HistoryItem, t: TypeKey) {
  switch (t) {
    case "in":
      return item.kind === "money" && item.amountIn;
    case "out":
      return item.kind === "money" && !item.amountIn;
    case "convert":
      return item.kind === "convert";
    case "card":
      return item.kind === "card";
    case "topup":
      return item.kind === "topup";
  }
}

function applyFilters(items: HistoryItem[], f: Filters) {
  return items.filter((i) => {
    if (f.wallet !== "All" && i.currency !== f.wallet) return false;
    if (f.types.length && !f.types.some((t) => matchesType(i, t))) return false;
    if (f.statuses.length && !f.statuses.includes(i.status)) return false;
    return true;
  });
}

// Counts the filters that change results, not the wallet chip or search
function countActive(f: Filters) {
  return (f.date !== "last30" ? 1 : 0) + f.types.length + f.statuses.length;
}

const toggle = <T,>(list: T[], value: T): T[] =>
  list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

function Avatar({ item }: { item: HistoryItem }) {
  if (item.initials) {
    return (
      <View className="h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: item.bg }}>
        <Text className="font-manrope-medium text-sm" style={{ color: item.text }}>
          {item.initials}
        </Text>
      </View>
    );
  }
  const Icon = item.kind === "convert" ? RefreshCw : item.kind === "topup" ? Plus : item.kind === "card" ? CreditCard : Wallet;
  return (
    <View className="h-12 w-12 items-center justify-center rounded-full bg-[#E9ECE7]">
      <Icon size={18} color={FOREST} strokeWidth={1.75} />
    </View>
  );
}

function HistoryRow({ item }: { item: HistoryItem }) {
  const amountClass =
    item.status === "failed" ? "text-muted line-through" : item.amountIn ? "text-[#15803D]" : "text-ink";
  const statusClass =
    item.status === "failed" ? "text-danger" : item.status === "pending" ? "text-[#B7791F]" : item.amountIn ? "text-[#15803D]" : "text-muted";

  return (
    <Pressable
      onPress={() => router.push({ pathname: "/history/receipt", params: { id: item.id } })}
      className="flex-row items-center gap-3 py-3"
    >
      <Avatar item={item} />
      <View className="flex-1">
        <Text className="font-manrope-medium text-base text-ink">{item.title}</Text>
        <Text className="mt-1 font-manrope text-xs text-muted">{item.time}</Text>
      </View>
      <View className="items-end">
        <Text className={`font-manrope-medium text-sm ${amountClass}`}>{item.amount}</Text>
        <Text className={`mt-1 font-manrope text-xs ${statusClass}`}>{item.statusLabel}</Text>
      </View>
    </Pressable>
  );
}

function Skel({ className }: { className: string }) {
  return <View className={`rounded-xl bg-[#E4EAE2] ${className}`} />;
}

export default function HistoryIndex() {
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<ScreenState>(DEMO_STATE);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(DEFAULT);
  const [draft, setDraft] = useState<Filters>(DEFAULT);
  const [sheetOpen, setSheetOpen] = useState(false);

  const source = state === "empty" ? [] : ALL;
  const byFilters = useMemo(() => applyFilters(source, filters), [source, filters]);

  const q = query.trim().toLowerCase();
  const visible = q
    ? byFilters.filter((i) =>
        [i.title, i.time, i.amount, i.statusLabel].some((v) => v.toLowerCase().includes(q))
      )
    : byFilters;

  const activeCount = countActive(filters);
  const draftCount = applyFilters(source, { ...draft, wallet: filters.wallet }).length;

  const openSheet = () => {
    setDraft(filters);
    setSheetOpen(true);
  };
  const showResults = () => {
    setFilters(draft);
    setSheetOpen(false);
  };
  const clearAll = () => setFilters((f) => ({ ...f, date: "last30", types: [], statuses: [] }));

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
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Text className="font-manrope-medium text-2xl text-ink">History</Text>
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={() => router.push("/history/statement")}
              className="h-12 w-12 items-center justify-center rounded-full bg-white"
            >
              <Download size={20} color={INK} strokeWidth={1.75} />
            </Pressable>
            <Pressable onPress={openSheet} className="h-12 w-12 items-center justify-center rounded-full bg-forest">
              <SlidersHorizontal size={20} color="#FFFFFF" strokeWidth={1.75} />
              {activeCount > 0 ? (
                <View className="absolute -right-1 -top-1 h-5 w-5 items-center justify-center rounded-full bg-lime">
                  <Text className="font-manrope-bold text-xs text-night">{activeCount}</Text>
                </View>
              ) : null}
            </Pressable>
          </View>
        </View>

        {/* Search */}
        <View className="mt-6 flex-row items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3">
          <Search size={18} color={MUTED} strokeWidth={1.75} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search name, type or amount"
            placeholderTextColor="#9CA3AF"
            className="flex-1 font-manrope text-base text-ink"
          />
        </View>

        {state === "loading" ? (
          <View className="mt-6">
            <View className="flex-row gap-2">
              {[0, 1, 2, 3].map((i) => (
                <Skel key={i} className="h-10 w-20 rounded-full" />
              ))}
            </View>
            <Skel className="mt-6 h-24 w-full rounded-3xl" />
            <View className="mt-6 rounded-3xl border border-line bg-white p-4">
              {[0, 1, 2, 3].map((i) => (
                <View key={i} className="mb-4 flex-row items-center gap-3">
                  <Skel className="h-12 w-12 rounded-full" />
                  <View className="flex-1 gap-2">
                    <Skel className="h-4 w-40" />
                    <Skel className="h-3 w-24" />
                  </View>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {state === "error" ? (
          <View className="mt-16 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#FDE4E4]">
              <WifiOff size={30} color="#D92D20" strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-xl text-ink">We couldn't load your history</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              Your money is safe. Check your connection and try again.
            </Text>
            <View className="mt-8 w-56">
              <Button title="Try again" variant="forest" onPress={() => setState("loaded")} />
            </View>
          </View>
        ) : null}

        {state === "empty" ? (
          <View className="mt-16 items-center">
            <View className="h-20 w-20 items-center justify-center rounded-full bg-[#DDF5E6]">
              <RotateCcw size={28} color={FOREST} strokeWidth={1.75} />
            </View>
            <Text className="mt-6 font-manrope-semibold text-xl text-ink">No transactions yet</Text>
            <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
              Top up any wallet. Your payments, transfers and conversions will show here.
            </Text>
            <View className="mt-8 w-full">
              <Button title="Top up a wallet" variant="forest" onPress={() => router.push("/topup")} />
            </View>
          </View>
        ) : null}

        {state === "loaded" ? (
          <>
            {/* Wallet chips */}
            <View className="mt-5 flex-row gap-2">
              {WALLETS.map((w) => (
                <Chip
                  key={w}
                  label={w === "All" ? "All wallets" : w}
                  active={filters.wallet === w}
                  onPress={() => setFilters((f) => ({ ...f, wallet: w }))}
                />
              ))}
            </View>

            {/* Active filter chips */}
            {activeCount > 0 ? (
              <View className="mt-4 flex-row flex-wrap items-center gap-2">
                {filters.date !== "last30" ? (
                  <Chip
                    label={DATE_LABEL[filters.date]}
                    active
                    onRemove={() => setFilters((f) => ({ ...f, date: "last30" }))}
                  />
                ) : null}
                {filters.types.map((t) => (
                  <Chip
                    key={t}
                    label={TYPE_LABEL[t]}
                    active
                    onRemove={() => setFilters((f) => ({ ...f, types: f.types.filter((x) => x !== t) }))}
                  />
                ))}
                {filters.statuses.map((s) => (
                  <Chip
                    key={s}
                    label={STATUS_LABEL[s]}
                    active
                    onRemove={() => setFilters((f) => ({ ...f, statuses: f.statuses.filter((x) => x !== s) }))}
                  />
                ))}
                <Pressable onPress={clearAll} className="ml-auto">
                  <Text className="font-manrope-medium text-sm text-ink">Clear all</Text>
                </Pressable>
              </View>
            ) : null}

            {/* Summary, shown for all wallets */}
            {filters.wallet === "All" && activeCount === 0 && !q ? (
              <View className="mt-5 flex-row rounded-3xl bg-forest p-5">
                <View className="flex-1">
                  <Text className="font-manrope text-xs text-white/70">December · money in</Text>
                  <Text className="mt-1 font-manrope-bold text-xl text-lime">₦2,230,000</Text>
                </View>
                <View className="w-px bg-white/20" />
                <View className="flex-1 pl-5">
                  <Text className="font-manrope text-xs text-white/70">December · money out</Text>
                  <Text className="mt-1 font-manrope-bold text-xl text-white">₦413,500</Text>
                </View>
              </View>
            ) : null}

            <Text className="mt-4 font-manrope text-sm text-muted">
              {visible.length} transaction{visible.length === 1 ? "" : "s"}
            </Text>

            {/* Results */}
            {visible.length === 0 && q ? (
              <View className="mt-12 items-center">
                <View className="h-20 w-20 items-center justify-center rounded-full bg-[#E9ECE7]">
                  <SearchX size={30} color={INK} strokeWidth={1.75} />
                </View>
                <Text className="mt-6 font-manrope-semibold text-xl text-ink">No results for “{query}”</Text>
                <Text className="mt-2 px-6 text-center font-manrope text-sm text-muted">
                  Try a person's name, a type like “top up”, or an amount like 50,000.
                </Text>
                <Pressable onPress={() => setQuery("")} className="mt-6 rounded-full bg-[#E9ECE7] px-6 py-3">
                  <Text className="font-manrope-medium text-sm text-ink">Clear search</Text>
                </Pressable>
              </View>
            ) : visible.length === 0 ? (
              <View className="mt-12 items-center">
                <Text className="font-manrope-semibold text-lg text-ink">Nothing matches these filters</Text>
                <Pressable onPress={clearAll} className="mt-6 rounded-full bg-[#E9ECE7] px-6 py-3">
                  <Text className="font-manrope-medium text-sm text-ink">Clear filters</Text>
                </Pressable>
              </View>
            ) : (
              <View className="mt-3 rounded-3xl border border-line bg-white px-4 py-2">
                {GROUP_ORDER.map((group) => {
                  const rows = visible.filter((i) => i.group === group);
                  if (rows.length === 0) return null;
                  return (
                    <View key={group} className="pt-3">
                      <Text className="font-manrope-medium text-xs uppercase tracking-widest text-muted">{group}</Text>
                      {rows.map((item) => (
                        <HistoryRow key={item.id} item={item} />
                      ))}
                    </View>
                  );
                })}
              </View>
            )}
          </>
        ) : null}
      </ScrollView>

      {/* Filter sheet */}
      <BottomSheet visible={sheetOpen} onClose={() => setSheetOpen(false)}>
        <View className="flex-row items-center justify-between">
          <Text className="font-manrope-medium text-lg text-ink">Filter transactions</Text>
          <Pressable onPress={() => setDraft({ ...DEFAULT, wallet: filters.wallet })} hitSlop={8}>
            <Text className="font-manrope-medium text-sm text-ink">Reset</Text>
          </Pressable>
        </View>

        <Text className="mt-6 mb-3 font-manrope-medium text-sm text-ink">Date</Text>
        <View className="flex-row flex-wrap gap-2">
          {(Object.keys(DATE_LABEL) as DateKey[]).map((d) => (
            <Chip key={d} label={DATE_LABEL[d]} active={draft.date === d} onPress={() => setDraft({ ...draft, date: d })} />
          ))}
        </View>

        <Text className="mt-6 mb-3 font-manrope-medium text-sm text-ink">Type</Text>
        <View className="flex-row flex-wrap gap-2">
          {(Object.keys(TYPE_LABEL) as TypeKey[]).map((t) => (
            <Chip
              key={t}
              label={TYPE_LABEL[t]}
              active={draft.types.includes(t)}
              onPress={() => setDraft({ ...draft, types: toggle(draft.types, t) })}
            />
          ))}
        </View>

        <Text className="mt-6 mb-3 font-manrope-medium text-sm text-ink">Status</Text>
        <View className="flex-row flex-wrap gap-2">
          {(Object.keys(STATUS_LABEL) as StatusKey[]).map((s) => (
            <Chip
              key={s}
              label={STATUS_LABEL[s]}
              active={draft.statuses.includes(s)}
              onPress={() => setDraft({ ...draft, statuses: toggle(draft.statuses, s) })}
            />
          ))}
        </View>

        <View className="mt-8">
          <Button
            title={`Show ${draftCount} transaction${draftCount === 1 ? "" : "s"}`}
            variant="forest"
            onPress={showResults}
          />
        </View>
      </BottomSheet>

      <BottomNav active="history" />
    </View>
  );
}