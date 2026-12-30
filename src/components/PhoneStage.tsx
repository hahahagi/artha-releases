import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  ArrowUpRight,
  BarChart3,
  Building2,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Download,
  Film,
  Gift,
  Home,
  Landmark,
  Plus,
  ReceiptText,
  Search,
  Settings,
  ShieldBan,
  ShoppingBag,
  Sparkles,
  Utensils,
  Wallet,
  Wifi,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ThemeMode } from "../context/ThemeContext";
import type { StageTabId, StageTabMeta } from "../data/stageTabs";
import {
  DEMO_NOTIFICATIONS,
  evaluateDemoNotification,
} from "../domain/notificationDemoEvaluator";
import type { DemoNotificationId } from "../domain/notificationDemoEvaluator";
import { RupiahCountUp, SmoothTabPanel } from "./motion";

export interface PhoneStageProps {
  activeTab: StageTabMeta;
  theme: ThemeMode;
  onTabChange?: (tabId: StageTabId) => void;
  filterPromo?: boolean;
  onToggleFilterPromo?: () => void;
  selectedNotificationId?: DemoNotificationId;
  onSelectNotification?: (id: DemoNotificationId) => void;
  logoSrc?: string;
}

type InsightMood = "hemat" | "mepet" | "boros";
type TxFilter = "all" | "expense" | "income";
type BudgetSubTab = "month" | "summary";
type InputMode = "expense" | "income" | "transfer";
type DebtFilter = "active" | "paid" | "archive";

interface DummyTxItem {
  readonly id: string;
  readonly day: string;
  readonly dayNet: string;
  readonly dayNetTone: "income" | "expense";
  readonly title: string;
  readonly subtitle: string;
  readonly wallet: string;
  readonly amount: string;
  readonly type: "income" | "expense";
  readonly icon: LucideIcon;
  readonly tone: "coral" | "teal" | "mustard";
}

const INSIGHT_OPTIONS: ReadonlyArray<{
  readonly id: InsightMood;
  readonly label: string;
  readonly summary: string;
  readonly detail: string;
  readonly pace: string;
  readonly badgeClass: string;
}> = [
  {
    id: "hemat",
    label: "Hemat",
    summary: "Tabungan 38% • Makan...",
    detail: "Laju belanja stabil di bawah rata-rata harian bulan lalu.",
    pace: "Rp 58.000 / hari",
    badgeClass: "bg-[var(--teal-bg)] text-[#FAFCE8]",
  },
  {
    id: "mepet",
    label: "Mepet",
    summary: "Budget makan 84% • ...",
    detail: "Sisa kuota bulan ini cukup ketat. Tahan jajan non-esensial.",
    pace: "Rp 82.000 / hari",
    badgeClass: "bg-[var(--mustard-bg)] text-[#181E1B]",
  },
  {
    id: "boros",
    label: "Boros",
    summary: "Jajan naik 28% • Re...",
    detail: "Pengeluaran mingguan melewati target. Cek lagi pos hiburan.",
    pace: "Rp 118.000 / hari",
    badgeClass: "bg-[var(--coral-bg)] text-[#181E1B]",
  },
];

const DUMMY_TRANSACTIONS: ReadonlyArray<DummyTxItem> = [
  {
    id: "tx-1",
    day: "Selasa, 29 Des",
    dayNet: "-Rp 28.000",
    dayNetTone: "expense",
    title: "Makan & Minum",
    subtitle: "Tunai • Kopi & roti",
    wallet: "Tunai",
    amount: "-Rp 43.000",
    type: "expense",
    icon: Utensils,
    tone: "coral",
  },
  {
    id: "tx-2",
    day: "Selasa, 29 Des",
    dayNet: "-Rp 28.000",
    dayNetTone: "expense",
    title: "Pendapatan Lain",
    subtitle: "Bank Jago • Cashback",
    wallet: "Bank Jago",
    amount: "+Rp 15.000",
    type: "income",
    icon: Gift,
    tone: "teal",
  },
  {
    id: "tx-3",
    day: "Senin, 28 Des",
    dayNet: "-Rp 135.000",
    dayNetTone: "expense",
    title: "Transportasi",
    subtitle: "E-Money • Commuter & parkir",
    wallet: "E-Money",
    amount: "-Rp 35.000",
    type: "expense",
    icon: Car,
    tone: "coral",
  },
  {
    id: "tx-4",
    day: "Senin, 28 Des",
    dayNet: "-Rp 135.000",
    dayNetTone: "expense",
    title: "Belanja Harian",
    subtitle: "GoPay • Kebutuhan dapur",
    wallet: "GoPay",
    amount: "-Rp 100.000",
    type: "expense",
    icon: ShoppingBag,
    tone: "mustard",
  },
  {
    id: "tx-5",
    day: "Sabtu, 26 Des",
    dayNet: "+Rp 1.125.000",
    dayNetTone: "income",
    title: "Gaji & Bonus",
    subtitle: "Bank Mandiri • Desain web",
    wallet: "Bank Mandiri",
    amount: "+Rp 1.200.000",
    type: "income",
    icon: ArrowDownLeft,
    tone: "teal",
  },
  {
    id: "tx-6",
    day: "Sabtu, 26 Des",
    dayNet: "+Rp 1.125.000",
    dayNetTone: "income",
    title: "Hiburan",
    subtitle: "Bank Jago • Tiket bioskop",
    wallet: "Bank Jago",
    amount: "-Rp 75.000",
    type: "expense",
    icon: Film,
    tone: "coral",
  },
];

const DUMMY_BUDGETS = [
  {
    id: "b-food",
    label: "Makan & Minum",
    used: "Rp 840.000 / Rp 1.000.000",
    percent: 84,
    icon: Utensils,
    tone: "coral" as const,
    barColor: "var(--mustard-bg)",
    badgeClass: "bg-[var(--mustard-bg)] text-[#181E1B]",
  },
  {
    id: "b-transport",
    label: "Transportasi",
    used: "Rp 260.000 / Rp 500.000",
    percent: 52,
    icon: Car,
    tone: "teal" as const,
    barColor: "var(--teal-bg)",
    badgeClass: "bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]",
  },
  {
    id: "b-internet",
    label: "Kuota & Tagihan",
    used: "Rp 240.000 / Rp 300.000",
    percent: 80,
    icon: ReceiptText,
    tone: "mustard" as const,
    barColor: "var(--mustard-bg)",
    badgeClass: "bg-[var(--mustard-bg)] text-[#181E1B]",
  },
];

const BUDGET_DISTRIBUTION_TOTAL = "Rp 1.450.000";
const BUDGET_DISTRIBUTION_SHORT = "Rp 1,45 jt";

const DUMMY_EXPENSE_DISTRIBUTION: ReadonlyArray<{
  readonly id: string;
  readonly label: string;
  readonly percent: number;
  readonly amount: string;
  readonly color: string;
  readonly showSliceLabel: boolean;
}> = [
  {
    id: "dist-food",
    label: "Makan & Minum",
    percent: 38,
    amount: "Rp 551.000",
    color: "#EC6280",
    showSliceLabel: true,
  },
  {
    id: "dist-bills",
    label: "Tagihan",
    percent: 22,
    amount: "Rp 319.000",
    color: "#8F5700",
    showSliceLabel: true,
  },
  {
    id: "dist-transport",
    label: "Transportasi & Parkir",
    percent: 14,
    amount: "Rp 203.000",
    color: "#6D7165",
    showSliceLabel: true,
  },
  {
    id: "dist-data",
    label: "Kuota Internet",
    percent: 12,
    amount: "Rp 174.000",
    color: "#2B6284",
    showSliceLabel: true,
  },
  {
    id: "dist-fun",
    label: "Hiburan",
    percent: 8,
    amount: "Rp 116.000",
    color: "#C43252",
    showSliceLabel: false,
  },
  {
    id: "dist-other",
    label: "Lainnya",
    percent: 6,
    amount: "Rp 87.000",
    color: "#2E7467",
    showSliceLabel: false,
  },
];

function polarToCartesian(
  cx: number,
  cy: number,
  radius: number,
  angleDeg: number,
) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function describeDonutSlice(
  cx: number,
  cy: number,
  outerRadius: number,
  innerRadius: number,
  startDeg: number,
  endDeg: number,
) {
  const outerStart = polarToCartesian(cx, cy, outerRadius, startDeg);
  const outerEnd = polarToCartesian(cx, cy, outerRadius, endDeg);
  const innerEnd = polarToCartesian(cx, cy, innerRadius, endDeg);
  const innerStart = polarToCartesian(cx, cy, innerRadius, startDeg);
  const largeArcFlag = endDeg - startDeg > 180 ? 1 : 0;

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

const DUMMY_WALLETS = [
  {
    id: "w-cash",
    name: "Tunai",
    type: "Cash",
    balance: "Rp 250.000",
    icon: Wallet,
    tone: "teal" as const,
  },
  {
    id: "w-mandiri",
    name: "Bank Mandiri",
    type: "Bank",
    balance: "Rp 2.400.000",
    icon: Landmark,
    tone: "teal" as const,
  },
  {
    id: "w-gopay",
    name: "GoPay",
    type: "E-Wallet",
    balance: "Rp 320.000",
    icon: CreditCard,
    tone: "coral" as const,
  },
  {
    id: "w-jago",
    name: "Bank Jago",
    type: "Bank",
    balance: "Rp 480.000",
    icon: Building2,
    tone: "mustard" as const,
  },
  {
    id: "w-saving",
    name: "Simpanan Darurat",
    type: "Simpanan",
    balance: "Rp 1.500.000",
    icon: Landmark,
    tone: "teal" as const,
  },
];

const INPUT_WALLETS = [
  {
    id: "tunai",
    name: "Tunai",
    balance: "Rp 250.000",
    label: "Tunai • Rp 250rb",
  },
  {
    id: "mandiri",
    name: "Mandiri",
    balance: "Rp 2.400.000",
    label: "Mandiri • Rp 2,4jt",
  },
  {
    id: "gopay",
    name: "GoPay",
    balance: "Rp 320.000",
    label: "GoPay • Rp 320rb",
  },
] as const;

const INPUT_CATEGORIES = [
  "Makan & Minum",
  "Transportasi",
  "Belanja",
  "Tagihan",
  "Hiburan",
  "Kuota",
  "Simpanan",
  "Lainnya",
];

const DUMMY_DEBTS = {
  active: [
    {
      id: "d-1",
      name: "Cicilan Buku",
      kind: "Utang",
      due: "Jatuh tempo 12 Jan",
      amount: "Rp 250.000",
      tone: "coral" as const,
    },
    {
      id: "d-2",
      name: "Raka Pratama",
      kind: "Piutang",
      due: "Jatuh tempo 5 Jan",
      amount: "Rp 150.000",
      tone: "teal" as const,
    },
  ],
  paid: [
    {
      id: "d-3",
      name: "Kopi tim kantor",
      kind: "Lunas",
      due: "Selesai 18 Des",
      amount: "Rp 65.000",
      tone: "teal" as const,
    },
  ],
};

function iconChipStyle(tone: "coral" | "teal" | "mustard") {
  if (tone === "coral") {
    return "bg-[var(--chip-coral-bg)] text-[var(--expense-text)]";
  }
  if (tone === "mustard") {
    return "bg-[var(--chip-mustard-bg)] text-[#9B6909] dark:text-[#F0C15F]";
  }
  return "bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]";
}

function CurvedWave({ fill }: { fill: string }) {
  return (
    <svg
      viewBox="0 0 320 14"
      preserveAspectRatio="none"
      className="block h-3.5 w-full shrink-0 -mb-px"
      aria-hidden="true"
    >
      <path d="M0 10 Q80 0 160 8 T320 8 L320 14 L0 14 Z" fill={fill} />
    </svg>
  );
}

function PhoneStatusBar({
  bgClass,
  textClass,
}: {
  bgClass: string;
  textClass: string;
}) {
  return (
    <div
      className={`flex h-6 shrink-0 items-center justify-between px-4 text-[10px] font-bold leading-none ${bgClass} ${textClass}`}
      aria-hidden="true"
    >
      <span className="tabular-nums-artha">11:31</span>
      <div className="flex items-center gap-1.5">
        <Wifi className="h-2.5 w-2.5" />
        <span className="inline-flex h-2.5 w-4.5 items-center rounded-[3px] border border-current p-[1px]">
          <span className="h-full w-3 rounded-[1px] bg-current" />
        </span>
      </div>
    </div>
  );
}

function BottomNavBar({
  activeTabId,
  onSelect,
}: {
  activeTabId: StageTabId;
  onSelect: (tabId: StageTabId) => void;
}) {
  const navItems: ReadonlyArray<{
    id: StageTabId;
    label: string;
    icon: LucideIcon;
    isActive: boolean;
  }> = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Home,
      isActive: activeTabId === "dashboard",
    },
    {
      id: "transactions",
      label: "Transaksi",
      icon: ReceiptText,
      isActive: activeTabId === "transactions",
    },
    {
      id: "budget",
      label: "Budget",
      icon: BarChart3,
      isActive: activeTabId === "budget",
    },
    {
      id: "wallets",
      label: "Dompet",
      icon: Wallet,
      isActive: activeTabId === "wallets" || activeTabId === "debts",
    },
  ];

  return (
    <nav
      aria-label="Navigasi dalam layar Artha"
      className="grid shrink-0 grid-cols-4 border-t border-[var(--border-subtle)] bg-[var(--phone-nav-bg)] px-2 py-2"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            data-testid={`phone-nav-${item.id}`}
            aria-current={item.isActive ? "page" : undefined}
            onClick={() => onSelect(item.id)}
            className="flex flex-col items-center gap-0.5 rounded-xl py-0.5 text-[9.5px] font-semibold transition-colors"
          >
            <span
              className={[
                "inline-flex h-6 w-11 items-center justify-center rounded-full transition-colors",
                item.isActive
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "text-[var(--text-secondary)]",
              ].join(" ")}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span
              className={
                item.isActive
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-secondary)]"
              }
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export function PhoneStage({
  activeTab,
  theme,
  onTabChange,
  filterPromo: controlledFilterPromo,
  onToggleFilterPromo,
  selectedNotificationId: controlledNotificationId,
  onSelectNotification,
  logoSrc,
}: PhoneStageProps) {
  const [internalFilterPromo, setInternalFilterPromo] = useState(true);
  const [internalNotificationId, setInternalNotificationId] =
    useState<DemoNotificationId>("bank_ganesha");
  const [insightMood, setInsightMood] = useState<InsightMood>("hemat");
  const [txFilter, setTxFilter] = useState<TxFilter>("all");
  const [txSearch, setTxSearch] = useState("");
  const [budgetSubTab, setBudgetSubTab] = useState<BudgetSubTab>("month");
  const [inputMode, setInputMode] = useState<InputMode>("expense");
  const [selectedInputWallet, setSelectedInputWallet] = useState("tunai");
  const [transferFromId, setTransferFromId] = useState("tunai");
  const [transferToId, setTransferToId] = useState("mandiri");
  const [adminFee, setAdminFee] = useState("0");
  const [selectedCategory, setSelectedCategory] = useState("Makan & Minum");
  const [inputSavedNote, setInputSavedNote] = useState<string | null>(null);
  const [debtFilter, setDebtFilter] = useState<DebtFilter>("active");
  const [sourceToggles, setSourceToggles] = useState<Record<string, boolean>>({
    gopay: true,
    dana: false,
  });

  const filterPromo = controlledFilterPromo ?? internalFilterPromo;
  const selectedNotificationId =
    controlledNotificationId ?? internalNotificationId;

  const baseUrl = import.meta.env.BASE_URL || "/";
  const resolvedLogoSrc =
    logoSrc ??
    `${baseUrl}${theme === "dark" ? "splash_mark_dark.png" : "splash_mark.png"}`;
  const themeLabel = theme === "dark" ? "Pine Night" : "Warm Retro";

  const handleSelectTab = (tabId: StageTabId) => {
    setInputSavedNote(null);
    onTabChange?.(tabId);
  };

  const handleTogglePromo = () => {
    if (onToggleFilterPromo) {
      onToggleFilterPromo();
    } else {
      setInternalFilterPromo((prev) => !prev);
    }
  };

  const handleSelectSample = (id: DemoNotificationId) => {
    if (onSelectNotification) {
      onSelectNotification(id);
    } else {
      setInternalNotificationId(id);
    }
  };

  const cycleInsight = () => {
    setInsightMood((prev) =>
      prev === "hemat" ? "mepet" : prev === "mepet" ? "boros" : "hemat",
    );
  };

  const activeInsight =
    INSIGHT_OPTIONS.find((item) => item.id === insightMood) ??
    INSIGHT_OPTIONS[0];

  const activeSample =
    DEMO_NOTIFICATIONS.find((item) => item.id === selectedNotificationId) ??
    DEMO_NOTIFICATIONS[0];
  const activeEvaluation = evaluateDemoNotification(activeSample, {
    filterPromo,
  });

  const filteredTxGroups = useMemo(() => {
    const query = txSearch.trim().toLowerCase();
    const list = DUMMY_TRANSACTIONS.filter((item) => {
      if (txFilter === "expense" && item.type !== "expense") return false;
      if (txFilter === "income" && item.type !== "income") return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.wallet.toLowerCase().includes(query)
      );
    });

    const groups: Array<{
      day: string;
      dayNet: string;
      dayNetTone: "income" | "expense";
      items: DummyTxItem[];
    }> = [];

    for (const item of list) {
      const existing = groups.find((group) => group.day === item.day);
      if (existing) {
        existing.items.push(item);
      } else {
        groups.push({
          day: item.day,
          dayNet: item.dayNet,
          dayNetTone: item.dayNetTone,
          items: [item],
        });
      }
    }
    return groups;
  }, [txFilter, txSearch]);

  const showBottomNav =
    activeTab.id === "dashboard" ||
    activeTab.id === "transactions" ||
    activeTab.id === "budget" ||
    activeTab.id === "wallets" ||
    activeTab.id === "debts";

  const showFab =
    activeTab.id === "dashboard" ||
    activeTab.id === "transactions" ||
    activeTab.id === "budget";

  const statusBarConfig =
    activeTab.id === "transactions"
      ? { bgClass: "bg-[var(--coral-bg)]", textClass: "text-[#181E1B]" }
      : activeTab.id === "budget"
        ? { bgClass: "bg-[var(--budget-canvas)]", textClass: "text-[#FAFCE8]" }
        : activeTab.id === "wallets" || activeTab.id === "debts"
          ? { bgClass: "bg-[var(--mustard-bg)]", textClass: "text-[#181E1B]" }
          : {
              bgClass: "bg-[var(--bg-canvas)]",
              textClass: "text-[var(--text-primary)]",
            };

  const verdictBadgeClass =
    activeEvaluation.status === "blocked_otp"
      ? "bg-[var(--coral-bg)] text-[#181E1B]"
      : activeEvaluation.status === "filtered_promo"
        ? "bg-[var(--mustard-bg)] text-[#181E1B]"
        : "bg-[var(--teal-bg)] text-[#FAFCE8]";

  const renderDashboardContent = () => (
    <div className="scrollbar-hidden flex-1 overflow-y-auto px-3.5 pb-14 pt-2">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
            <img
              src={resolvedLogoSrc}
              alt=""
              width={24}
              height={24}
              className="h-full w-full object-contain"
              aria-hidden="true"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[12px] font-bold text-[var(--text-primary)]">
              Halo, Artha
            </p>
            <p className="text-[9.5px] text-[var(--text-secondary)]">
              Rab, 30 Des 2026
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bg-subtle)] px-2 py-1 text-[10px] font-semibold text-[var(--text-primary)]">
            <ChevronLeft
              className="h-2.5 w-2.5 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
            <span>Des</span>
            <ChevronRight
              className="h-2.5 w-2.5 text-[var(--text-secondary)]"
              aria-hidden="true"
            />
          </span>
          <button
            type="button"
            onClick={cycleInsight}
            aria-label="Ubah status insight"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Saldo Siap Pakai */}
      <div className="mt-3">
        <p className="text-[10px] font-medium text-[var(--text-secondary)]">
          Saldo Siap Pakai
        </p>
        <p className="mt-0.5 text-[27px] font-extrabold leading-[32px] tracking-[-0.02em] text-[var(--text-primary)]">
          <RupiahCountUp value={3450000} />
        </p>
        <button
          type="button"
          onClick={() => handleSelectTab("wallets")}
          className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <span>Total Aset: Rp 4.950.000 (1 simpanan)</span>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>

      {/* 2 Kartu Pemasukan & Pengeluaran */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
            <ArrowDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="mt-2 text-[9.5px] font-medium text-[var(--text-secondary)]">
            Pemasukan
          </p>
          <p className="text-[11.5px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
            +Rp 5.200.000
          </p>
        </div>

        <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--chip-coral-bg)] text-[var(--expense-text)]">
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <p className="mt-2 text-[9.5px] font-medium text-[var(--text-secondary)]">
            Pengeluaran
          </p>
          <p className="text-[11.5px] font-bold text-[var(--expense-text)] tabular-nums-artha">
            -Rp 1.750.000
          </p>
        </div>
      </div>

      {/* Banner Sisa Budget */}
      <button
        type="button"
        onClick={() => handleSelectTab("budget")}
        className="mt-2.5 flex w-full items-center justify-between rounded-[16px] border border-dashed border-[var(--text-secondary)]/45 bg-[var(--bg-subtle)]/70 px-3 py-2 text-left transition-colors hover:border-[var(--text-primary)]"
      >
        <span className="text-[10.5px] font-medium text-[var(--text-primary)]">
          Sisa Budget Desember
        </span>
        <span className="text-[10.5px] font-bold text-[var(--text-primary)] tabular-nums-artha">
          Rp 460.000 (74%)
        </span>
      </button>

      {/* Banner Insight Hemat/Mepet/Boros */}
      <button
        type="button"
        onClick={cycleInsight}
        className="mt-2 flex w-full items-center gap-2 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-left transition-colors hover:border-[var(--text-secondary)]"
      >
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold ${activeInsight.badgeClass}`}
        >
          {activeInsight.label}
        </span>
        <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-[var(--text-primary)]">
          {activeInsight.summary}
        </span>
        <ChevronRight
          className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]"
          aria-hidden="true"
        />
      </button>

      {/* Grafik Tren Pengeluaran */}
      <div className="mt-2.5 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11.5px] font-bold text-[var(--text-primary)]">
            Tren Pengeluaran
          </p>
          <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[9px] font-semibold text-[var(--text-secondary)]">
            6 Bulan
          </span>
        </div>

        <div className="relative mt-2 pt-3">
          <span className="absolute right-0 top-0 rounded-full bg-[var(--text-primary)] px-2 py-0.5 text-[9px] font-bold text-[var(--bg-canvas)] tabular-nums-artha">
            Rp 1,75 jt
          </span>
          <svg
            viewBox="0 0 240 68"
            className="block h-[66px] w-full overflow-visible"
            role="img"
            aria-label="Grafik tren pengeluaran 6 bulan"
          >
            <defs>
              <linearGradient
                id={`artha-trend-${theme}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="var(--coral-bg)"
                  stopOpacity="0.32"
                />
                <stop
                  offset="100%"
                  stopColor="var(--coral-bg)"
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>
            <path
              d="M4 58 L46 58 L88 57 L130 56 C158 56 176 58 192 48 C208 38 220 26 234 12 L234 62 L4 62 Z"
              fill={`url(#artha-trend-${theme})`}
            />
            <path
              d="M4 58 L46 58 L88 57 L130 56 C158 56 176 58 192 48 C208 38 220 26 234 12"
              fill="none"
              stroke="var(--coral-bg)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle
              cx="234"
              cy="12"
              r="4"
              fill="var(--bg-surface)"
              stroke="var(--text-primary)"
              strokeWidth="2"
            />
          </svg>
          <div className="mt-1 flex items-center justify-between text-[9px] font-medium text-[var(--text-secondary)]">
            <span>Jul</span>
            <span>Agu</span>
            <span>Sep</span>
            <span>Okt</span>
            <span>Nov</span>
            <span className="rounded-full border border-[var(--text-secondary)]/45 px-1.5 py-px font-bold text-[var(--text-primary)]">
              Des
            </span>
          </div>
        </div>
      </div>

      {/* Transaksi Terakhir */}
      <div className="mt-3">
        <div className="mb-1.5 flex items-center justify-between">
          <p className="text-[11.5px] font-bold text-[var(--text-primary)]">
            Transaksi Terakhir
          </p>
          <button
            type="button"
            onClick={() => handleSelectTab("transactions")}
            className="text-[10px] font-semibold text-[var(--text-accent-teal)]"
          >
            Lihat semua
          </button>
        </div>

        <div className="divide-y divide-[var(--border-subtle)] rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          {DUMMY_TRANSACTIONS.slice(0, 2).map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconChipStyle(item.tone)}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[11px] font-bold text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="truncate text-[9.5px] text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <span
                  className={[
                    "shrink-0 text-[10.5px] font-bold tabular-nums-artha",
                    item.type === "income"
                      ? "text-[var(--text-accent-teal)]"
                      : "text-[var(--expense-text)]",
                  ].join(" ")}
                >
                  {item.amount}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderTransactionsContent = () => (
    <div className="scrollbar-hidden flex-1 overflow-y-auto pb-14">
      {/* Coral Curved Header */}
      <div className="bg-[var(--coral-bg)] px-3.5 pb-3 pt-1 text-[#181E1B]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[8.5px] font-bold tracking-[0.08em]">
            ARTHA • CATATAN
          </span>
          <div className="flex items-center gap-1.5">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="inline-flex items-center gap-1 rounded-full bg-black/12 px-2 py-0.5 text-[9.5px] font-bold">
              <ChevronLeft className="h-2.5 w-2.5" aria-hidden="true" />
              <span>Des 2026</span>
              <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
            </span>
          </div>
        </div>
        <h4 className="mt-1.5 text-[18px] font-extrabold leading-tight">
          Riwayat Transaksi
        </h4>
      </div>
      <div className="bg-[var(--coral-bg)]">
        <CurvedWave fill="var(--bg-canvas)" />
      </div>

      <div className="px-3.5 pt-2">
        {/* Search */}
        <label className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5">
          <Search
            className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={txSearch}
            onChange={(event) => setTxSearch(event.target.value)}
            placeholder="Cari catatan, kategori, dompet..."
            aria-label="Cari transaksi simulasi"
            className="w-full bg-transparent text-[10.5px] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none"
          />
        </label>

        {/* Filter Chips */}
        <div className="scrollbar-hidden mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[9.5px] font-semibold text-[var(--text-primary)]">
            <span>Semua Dompet</span>
            <ChevronDown className="h-2.5 w-2.5" aria-hidden="true" />
          </span>
          {(
            [
              { id: "all", label: "Semua" },
              { id: "expense", label: "Keluar" },
              { id: "income", label: "Masuk" },
            ] as const
          ).map((chip) => {
            const active = txFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTxFilter(chip.id)}
                className={[
                  "shrink-0 rounded-full px-3 py-1 text-[9.5px] font-bold transition-colors",
                  active
                    ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
                ].join(" ")}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Grouped list */}
        <div className="mt-2 space-y-3">
          {filteredTxGroups.length === 0 ? (
            <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-5 text-center text-[10.5px] text-[var(--text-secondary)]">
              Tidak ada transaksi yang cocok.
            </div>
          ) : (
            filteredTxGroups.map((group) => (
              <div key={group.day}>
                <div className="mb-1 flex items-center justify-between text-[10px] font-semibold">
                  <span className="text-[var(--text-secondary)]">
                    {group.day}
                  </span>
                  <span
                    className={[
                      "tabular-nums-artha font-bold",
                      group.dayNetTone === "income"
                        ? "text-[var(--text-accent-teal)]"
                        : "text-[var(--expense-text)]",
                    ].join(" ")}
                  >
                    {group.dayNet}
                  </span>
                </div>
                <div className="divide-y divide-[var(--border-subtle)] rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-2 px-3 py-2.5"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconChipStyle(item.tone)}`}
                          >
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 leading-tight">
                            <p className="truncate text-[11px] font-bold text-[var(--text-primary)]">
                              {item.title}
                            </p>
                            <p className="truncate text-[9.5px] text-[var(--text-secondary)]">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        <span
                          className={[
                            "shrink-0 text-[10.5px] font-bold tabular-nums-artha",
                            item.type === "income"
                              ? "text-[var(--text-accent-teal)]"
                              : "text-[var(--expense-text)]",
                          ].join(" ")}
                        >
                          {item.amount}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderBudgetContent = () => {
    let cumulativeAngle = -2;
    const donutSlices = DUMMY_EXPENSE_DISTRIBUTION.map((item) => {
      const startDeg = cumulativeAngle;
      const sweepDeg = (item.percent / 100) * 360;
      const endDeg = startDeg + sweepDeg;
      cumulativeAngle = endDeg;

      const midAngle = startDeg + sweepDeg / 2;
      const labelPos = polarToCartesian(100, 100, 69, midAngle);

      return {
        ...item,
        path: describeDonutSlice(100, 100, 88, 50, startDeg, endDeg),
        labelPos,
      };
    });

    const isSummary = budgetSubTab === "summary";

    return (
      <div
        className={[
          "flex min-h-0 flex-1 flex-col bg-[var(--budget-canvas)] px-3.5 pt-1 text-[#FAFCE8]",
          isSummary
            ? "overflow-hidden"
            : "scrollbar-hidden overflow-y-auto pb-14",
        ].join(" ")}
      >
        <div className="shrink-0">
          {/* Header */}
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[8.5px] font-bold tracking-[0.08em] text-[#FAFCE8]/85">
              ARTHA • ANGGARAN
            </span>
            <div className="flex items-center gap-1">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--budget-pill-track)] px-2 py-0.5 text-[9px] font-semibold text-[#FAFCE8]">
                <ChevronLeft className="h-2.5 w-2.5" aria-hidden="true" />
                <span>Des 2026</span>
                <ChevronRight className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
              <span className="rounded-full bg-[var(--budget-pill-track)] px-2 py-0.5 text-[9px] font-bold text-[#FAFCE8]">
                + Budget
              </span>
            </div>
          </div>

          <h4 className="mt-1.5 text-[18px] font-extrabold leading-tight text-[#FAFCE8]">
            Budget Bulanan
          </h4>

          {/* Segmented switch */}
          <div className="mt-2.5 grid grid-cols-2 rounded-full bg-[var(--budget-pill-track)] p-0.5">
            <button
              type="button"
              onClick={() => setBudgetSubTab("month")}
              aria-pressed={budgetSubTab === "month"}
              className={[
                "rounded-full py-1.5 text-[10px] font-bold transition-colors",
                budgetSubTab === "month"
                  ? "bg-[#FAFCE8] text-[#181E1B]"
                  : "text-[#FAFCE8]/80",
              ].join(" ")}
            >
              Bulan Ini
            </button>
            <button
              type="button"
              onClick={() => setBudgetSubTab("summary")}
              aria-pressed={budgetSubTab === "summary"}
              className={[
                "rounded-full py-1.5 text-[10px] font-bold transition-colors",
                budgetSubTab === "summary"
                  ? "bg-[#FAFCE8] text-[#181E1B]"
                  : "text-[#FAFCE8]/80",
              ].join(" ")}
            >
              Ringkasan
            </button>
          </div>
        </div>

        {budgetSubTab === "month" ? (
          <div className="mt-3 space-y-2.5">
            {DUMMY_BUDGETS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.id}
                  className="rounded-[18px] border border-[var(--border-subtle)]/20 bg-[var(--bg-surface)] p-3 text-[var(--text-primary)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconChipStyle(item.tone)}`}
                      >
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="truncate text-[11px] font-bold">
                          {item.label}
                        </p>
                        <p className="text-[9.5px] text-[var(--text-secondary)] tabular-nums-artha">
                          {item.used}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`inline-flex h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-1.5 text-[9.5px] font-extrabold tabular-nums-artha ${item.badgeClass}`}
                    >
                      {item.percent}%
                    </span>
                  </div>

                  <div className="budget-track-stripe mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.barColor,
                      }}
                    />
                  </div>
                </div>
              );
            })}

            {/* Total Terpakai Coral Card */}
            <div className="flex items-center justify-between gap-2 rounded-[18px] bg-[var(--coral-bg)] p-3 text-[#181E1B]">
              <div className="min-w-0">
                <p className="text-[9.5px] font-bold">Total Terpakai:</p>
                <p className="mt-0.5 text-[12px] font-extrabold tabular-nums-artha">
                  Rp 1.340.000 / Rp 1.800.000
                </p>
                <p className="mt-0.5 text-[9.5px] font-medium">
                  Masih sisa Rp 460.000 dari total Budget.
                </p>
              </div>
              <span className="inline-flex h-8 shrink-0 items-center rounded-full bg-[#181E1B] px-3 text-[11px] font-extrabold text-[#FAFCE8] tabular-nums-artha">
                74%
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[28px] bg-[var(--bg-surface)] text-[var(--text-primary)]">
            <div className="scrollbar-hidden flex-1 overflow-y-auto px-4 pb-16 pt-4">
              <h5 className="text-[14px] font-extrabold leading-tight text-[var(--text-primary)]">
                Distribusi Pengeluaran
              </h5>
              <p className="mt-0.5 text-[10.5px] text-[var(--text-secondary)] tabular-nums-artha">
                Total {BUDGET_DISTRIBUTION_TOTAL} di Desember 2026
              </p>

              {/* Donut Chart */}
              <div className="relative mx-auto mt-3 h-[184px] w-[184px]">
                <svg
                  viewBox="0 0 200 200"
                  className="block h-full w-full"
                  role="img"
                  aria-label="Grafik distribusi pengeluaran Desember 2026"
                >
                  {donutSlices.map((slice) => (
                    <g key={slice.id}>
                      <path
                        d={slice.path}
                        fill={slice.color}
                        stroke="var(--bg-surface)"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                      />
                      {slice.showSliceLabel && (
                        <text
                          x={slice.labelPos.x}
                          y={slice.labelPos.y}
                          textAnchor="middle"
                          dominantBaseline="central"
                          fill="#FFFFFF"
                          fontSize="11.5"
                          fontWeight="700"
                          className="tabular-nums-artha"
                        >
                          {slice.percent}%
                        </text>
                      )}
                    </g>
                  ))}
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[9.5px] font-medium text-[var(--text-secondary)]">
                    Total Keluar
                  </span>
                  <span className="mt-0.5 text-[14px] font-extrabold leading-tight tracking-[-0.01em] text-[var(--text-primary)] tabular-nums-artha">
                    {BUDGET_DISTRIBUTION_SHORT}
                  </span>
                </div>
              </div>

              {/* Category Breakdown */}
              <ul className="mt-3 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                {DUMMY_EXPENSE_DISTRIBUTION.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                        aria-hidden="true"
                      />
                      <span className="truncate text-[11px] font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-2 tabular-nums-artha">
                      <span className="text-[10px] font-medium text-[var(--text-secondary)]">
                        {item.percent}%
                      </span>
                      <span className="text-[11px] font-bold text-[var(--text-primary)]">
                        {item.amount}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderWalletsHeader = (mode: "wallets" | "debts") => (
    <>
      <div className="bg-[var(--mustard-bg)] px-3.5 pb-3 pt-1 text-[#181E1B]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[8.5px] font-bold tracking-[0.08em]">
            ARTHA • MULTI-WALLET
          </span>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#181E1B] px-2.5 py-0.5 text-[9.5px] font-bold text-[#FAFCE8]">
              {mode === "wallets" ? "+ Dompet" : "+ Utang"}
            </span>
            <Settings className="h-3.5 w-3.5" aria-hidden="true" />
          </div>
        </div>
        <h4 className="mt-1.5 text-[18px] font-extrabold leading-tight">
          Dompet &amp; Utang
        </h4>
      </div>
      <div className="bg-[var(--mustard-bg)]">
        <CurvedWave fill="var(--bg-canvas)" />
      </div>

      <div className="px-3.5 pt-2">
        <div className="grid grid-cols-2 rounded-full bg-[var(--bg-subtle)] p-0.5">
          <button
            type="button"
            onClick={() => handleSelectTab("wallets")}
            aria-pressed={mode === "wallets"}
            className={[
              "rounded-full py-1.5 text-[10px] font-bold transition-colors",
              mode === "wallets"
                ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                : "text-[var(--text-secondary)]",
            ].join(" ")}
          >
            Dompet
          </button>
          <button
            type="button"
            onClick={() => handleSelectTab("debts")}
            aria-pressed={mode === "debts"}
            className={[
              "rounded-full py-1.5 text-[10px] font-bold transition-colors",
              mode === "debts"
                ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                : "text-[var(--text-secondary)]",
            ].join(" ")}
          >
            Utang
          </button>
        </div>
      </div>
    </>
  );

  const renderWalletsContent = () => (
    <div className="scrollbar-hidden flex-1 overflow-y-auto pb-4">
      {renderWalletsHeader("wallets")}
      <div className="px-3.5 pt-3">
        <div className="mb-2 flex items-center justify-between text-[11px] font-bold">
          <span className="text-[var(--text-primary)]">Daftar Dompet</span>
          <span className="text-[var(--text-secondary)] tabular-nums-artha">
            Rp 4.950.000
          </span>
        </div>

        <div className="space-y-2">
          {DUMMY_WALLETS.map((wallet) => {
            const Icon = wallet.icon;
            return (
              <div
                key={wallet.id}
                className="flex items-center justify-between gap-2 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${iconChipStyle(wallet.tone)}`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="truncate text-[11px] font-bold text-[var(--text-primary)]">
                      {wallet.name}
                    </p>
                    <p className="text-[9.5px] text-[var(--text-secondary)]">
                      {wallet.type}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-bold text-[var(--text-primary)] tabular-nums-artha">
                  {wallet.balance}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderDebtsContent = () => (
    <div className="scrollbar-hidden flex-1 overflow-y-auto pb-4">
      {renderWalletsHeader("debts")}
      <div className="px-3.5 pt-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
            <p className="text-[9.5px] font-medium text-[var(--text-secondary)]">
              Total Utang
            </p>
            <p className="mt-0.5 text-[12px] font-extrabold text-[var(--expense-text)] tabular-nums-artha">
              Rp 250.000
            </p>
            <span className="mt-1.5 inline-flex rounded-full bg-[var(--chip-coral-bg)] px-2 py-0.5 text-[9px] font-bold text-[var(--expense-text)]">
              1 aktif
            </span>
          </div>

          <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
            <p className="text-[9.5px] font-medium text-[var(--text-secondary)]">
              Total Piutang
            </p>
            <p className="mt-0.5 text-[12px] font-extrabold text-[var(--text-accent-teal)] tabular-nums-artha">
              Rp 150.000
            </p>
            <span className="mt-1.5 inline-flex rounded-full bg-[var(--chip-teal-bg)] px-2 py-0.5 text-[9px] font-bold text-[var(--text-accent-teal)]">
              1 aktif
            </span>
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          {(
            [
              { id: "active", label: "Aktif" },
              { id: "paid", label: "Lunas" },
              { id: "archive", label: "Arsip" },
            ] as const
          ).map((chip) => (
            <button
              key={chip.id}
              type="button"
              aria-pressed={debtFilter === chip.id}
              onClick={() => setDebtFilter(chip.id)}
              className={[
                "rounded-full px-3 py-1 text-[9.5px] font-bold transition-colors",
                debtFilter === chip.id
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
              ].join(" ")}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {debtFilter === "archive" ? (
            <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-6 text-center">
              <p className="text-[11px] font-semibold text-[var(--text-secondary)]">
                Belum ada catatan di arsip.
              </p>
              <button
                type="button"
                onClick={() => handleSelectTab("input")}
                className="mt-3 inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-[10px] font-bold text-[var(--text-primary)]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                <span>Catat Utang / Piutang</span>
              </button>
            </div>
          ) : (
            DUMMY_DEBTS[debtFilter].map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5"
              >
                <div className="min-w-0 leading-tight">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-[11px] font-bold text-[var(--text-primary)]">
                      {item.name}
                    </p>
                    <span
                      className={[
                        "rounded-full px-1.5 py-px text-[8.5px] font-bold",
                        item.tone === "coral"
                          ? "bg-[var(--chip-coral-bg)] text-[var(--expense-text)]"
                          : "bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]",
                      ].join(" ")}
                    >
                      {item.kind}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9.5px] text-[var(--text-secondary)]">
                    {item.due}
                  </p>
                </div>
                <span className="shrink-0 text-[11px] font-bold text-[var(--text-primary)] tabular-nums-artha">
                  {item.amount}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );

  const renderInputContent = () => {
    const modeLabel =
      inputMode === "expense"
        ? "Simpan Pengeluaran"
        : inputMode === "income"
          ? "Simpan Pemasukan"
          : "Simpan Transfer";

    const transferFromWallet =
      INPUT_WALLETS.find((w) => w.id === transferFromId) ?? INPUT_WALLETS[0];
    const transferToWallet =
      INPUT_WALLETS.find((w) => w.id === transferToId) ?? INPUT_WALLETS[1];

    const cycleTransferWallet = (side: "from" | "to") => {
      const currentId = side === "from" ? transferFromId : transferToId;
      const otherId = side === "from" ? transferToId : transferFromId;
      const candidates = INPUT_WALLETS.filter((w) => w.id !== otherId);
      const currentIndex = candidates.findIndex((w) => w.id === currentId);
      const nextWallet = candidates[(currentIndex + 1) % candidates.length];
      if (!nextWallet) return;
      if (side === "from") {
        setTransferFromId(nextWallet.id);
      } else {
        setTransferToId(nextWallet.id);
      }
    };

    const swapTransferWallets = () => {
      setTransferFromId(transferToId);
      setTransferToId(transferFromId);
    };

    const handleAdminFeeChange = (raw: string) => {
      const digits = raw.replace(/\D/g, "").slice(0, 9);
      if (!digits) {
        setAdminFee("0");
        return;
      }
      setAdminFee(Number(digits).toLocaleString("id-ID"));
    };

    return (
      <div className="relative flex flex-1 flex-col overflow-hidden bg-[var(--bg-canvas)]">
        {/* Dimmed Dashboard Peek Behind Sheet */}
        <div
          className="absolute inset-x-0 top-0 px-3.5 pb-2 pt-2 opacity-40"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-1">
                <img
                  src={resolvedLogoSrc}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="leading-tight">
                <p className="text-[11px] font-bold">Halo, Artha</p>
                <p className="text-[8.5px] text-[var(--text-secondary)]">
                  Rab, 30 Des 2026
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[var(--bg-subtle)] px-2 py-0.5 text-[9px] font-bold">
              Des
            </span>
          </div>
          <p className="mt-2.5 text-[9px] text-[var(--text-secondary)]">
            Saldo Siap Pakai
          </p>
          <p className="text-[22px] font-extrabold leading-tight tabular-nums-artha">
            Rp 3.450.000
          </p>
          <p className="mt-0.5 text-[8.5px] text-[var(--text-secondary)]">
            Total Aset: Rp 4.950.000 (1 simpanan)
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--chip-teal-bg)] text-[var(--text-accent-teal)]">
                <ArrowDownLeft className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="mt-1.5 text-[8.5px] text-[var(--text-secondary)]">
                Pemasukan
              </p>
              <p className="text-[10.5px] font-bold text-[var(--text-accent-teal)] tabular-nums-artha">
                +Rp 5.200.000
              </p>
            </div>
            <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[var(--chip-coral-bg)] text-[var(--expense-text)]">
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </span>
              <p className="mt-1.5 text-[8.5px] text-[var(--text-secondary)]">
                Pengeluaran
              </p>
              <p className="text-[10.5px] font-bold text-[var(--expense-text)] tabular-nums-artha">
                -Rp 1.750.000
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between rounded-[14px] border border-dashed border-[var(--text-secondary)]/45 bg-[var(--bg-subtle)]/70 px-2.5 py-1.5">
            <span className="text-[9px] font-medium">
              Sisa Budget Desember
            </span>
            <span className="text-[9px] font-bold tabular-nums-artha">
              Rp 460.000 (74%)
            </span>
          </div>
        </div>

        {/* Overlay Scrim */}
        <div className="absolute inset-0 bg-black/28" aria-hidden="true" />

        {/* Bottom Sheet */}
        <div className="relative z-10 mt-auto flex max-h-[92%] flex-col overflow-hidden rounded-t-[24px] border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 pb-3.5 pt-2">
          <div className="shrink-0">
            <span
              className="mx-auto mb-2 block h-1 w-9 rounded-full bg-[var(--text-secondary)]/45"
              aria-hidden="true"
            />

            <div className="flex items-center justify-between">
              <h4 className="text-[14px] font-extrabold text-[var(--text-primary)]">
                Catat Transaksi
              </h4>
              <button
                type="button"
                onClick={() => handleSelectTab("dashboard")}
                aria-label="Tutup form catat"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hidden">
            {/* Segmented Mode */}
            <div className="mt-2.5 grid grid-cols-3 rounded-full bg-[var(--bg-subtle)] p-0.5">
              {(
                [
                  { id: "expense", label: "Pengeluaran" },
                  { id: "income", label: "Pemasukan" },
                  { id: "transfer", label: "Transfer" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={inputMode === opt.id}
                  onClick={() => {
                    setInputMode(opt.id);
                    setInputSavedNote(null);
                  }}
                  className={[
                    "rounded-full py-1.5 text-[9.5px] font-bold transition-colors",
                    inputMode === opt.id
                      ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                      : "text-[var(--text-secondary)]",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Nominal */}
            <div className="mt-3 flex items-baseline gap-1.5 rounded-[16px] border border-[var(--text-primary)]/45 bg-[var(--bg-surface)] px-3 py-2.5">
              <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                Rp
              </span>
              <span className="text-[22px] font-extrabold tracking-tight text-[var(--text-primary)] tabular-nums-artha">
                {inputMode === "income"
                  ? "250.000"
                  : inputMode === "transfer"
                    ? "100.000"
                    : "45.000"}
              </span>
            </div>

            {inputMode === "transfer" ? (
              <>
                {/* Dari | Tukar | Ke */}
                <div className="mt-3 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleTransferWallet("from")}
                    aria-label={`Dompet asal ${transferFromWallet.name}, ketuk untuk ganti`}
                    className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-left transition-colors hover:border-[var(--text-secondary)]"
                  >
                    <p className="truncate text-[10.5px] font-bold text-[var(--text-primary)]">
                      Dari: {transferFromWallet.name}
                    </p>
                    <p className="mt-0.5 truncate text-[9px] text-[var(--text-secondary)] tabular-nums-artha">
                      {transferFromWallet.balance}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={swapTransferWallets}
                    aria-label="Tukar dompet asal dan tujuan"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--mustard-bg)] text-[#181E1B] transition-opacity hover:opacity-90"
                  >
                    <ArrowLeftRight
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => cycleTransferWallet("to")}
                    aria-label={`Dompet tujuan ${transferToWallet.name}, ketuk untuk ganti`}
                    className="min-w-0 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-left transition-colors hover:border-[var(--text-secondary)]"
                  >
                    <p className="truncate text-[10.5px] font-bold text-[var(--text-primary)]">
                      Ke: {transferToWallet.name}
                    </p>
                    <p className="mt-0.5 truncate text-[9px] text-[var(--text-secondary)] tabular-nums-artha">
                      {transferToWallet.balance}
                    </p>
                  </button>
                </div>

                {/* Biaya Admin (opsional) */}
                <label className="mt-2.5 flex shrink-0 items-center justify-between gap-2 rounded-2xl bg-[var(--bg-subtle)] px-3 py-2.5">
                  <span className="text-[10.5px] font-medium text-[var(--text-secondary)]">
                    Biaya Admin (opsional)
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    aria-label="Biaya Admin (opsional)"
                    value={adminFee}
                    onChange={(e) => handleAdminFeeChange(e.target.value)}
                    className="w-20 bg-transparent text-right text-[11px] font-bold text-[var(--text-primary)] tabular-nums-artha outline-none"
                  />
                </label>
              </>
            ) : (
              <>
                {/* Dompet */}
                <div className="mt-2.5 shrink-0">
                  <p className="text-[9.5px] font-semibold text-[var(--text-secondary)]">
                    Dompet
                  </p>
                  <div className="mt-1.5 flex shrink-0 items-center gap-2 overflow-x-auto py-0.5 scrollbar-hidden">
                    {INPUT_WALLETS.map((wallet) => (
                      <button
                        key={wallet.id}
                        type="button"
                        aria-pressed={selectedInputWallet === wallet.id}
                        onClick={() => setSelectedInputWallet(wallet.id)}
                        className={[
                          "shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[9.5px] font-bold transition-colors",
                          selectedInputWallet === wallet.id
                            ? "bg-[var(--mustard-bg)] text-[#181E1B]"
                            : "border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]",
                        ].join(" ")}
                      >
                        {wallet.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Kategori */}
                <p className="mt-2.5 text-[9.5px] font-semibold text-[var(--text-secondary)]">
                  Kategori
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {INPUT_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    const activeTone =
                      inputMode === "income"
                        ? "bg-[var(--teal-bg)] text-[#FAFCE8]"
                        : "bg-[var(--coral-bg)] text-[#181E1B]";
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(category)}
                        className={[
                          "rounded-full px-2.5 py-1 text-[9.5px] font-bold transition-colors",
                          active
                            ? activeTone
                            : "border border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-primary)]",
                        ].join(" ")}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Date + Note */}
            <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-2">
              <span className="inline-flex items-center gap-1 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-[9.5px] font-semibold text-[var(--text-primary)]">
                <Calendar
                  className="h-3 w-3 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
                <span>30 Des</span>
              </span>
              <span className="flex items-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-2 text-[9.5px] text-[var(--text-secondary)]">
                Catatan (opsional)
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setInputSavedNote(`${modeLabel} tersimpan di simulasi.`)
            }
            className="mt-3 w-full shrink-0 rounded-full bg-[var(--text-primary)] py-2.5 text-[11px] font-bold text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
          >
            {modeLabel}
          </button>

          {inputSavedNote && (
            <p className="mt-2 flex shrink-0 items-center justify-center gap-1 text-[9.5px] font-semibold text-[var(--text-accent-teal)]">
              <Check className="h-3 w-3" aria-hidden="true" />
              <span>{inputSavedNote}</span>
            </p>
          )}
        </div>
      </div>
    );
  };

  const renderNotificationsContent = () => (
    <div className="scrollbar-hidden flex-1 overflow-y-auto px-3.5 pb-4 pt-1">
      {/* Top App Bar */}
      <div className="flex items-center gap-2 pb-2">
        <button
          type="button"
          onClick={() => handleSelectTab("dashboard")}
          aria-label="Kembali ke Dashboard"
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <h4 className="text-[13.5px] font-extrabold text-[var(--text-primary)]">
          Deteksi Notifikasi (Beta)
        </h4>
      </div>

      {/* Status Izin Akses */}
      <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold text-[var(--text-primary)]">
            Status Izin Akses
          </p>
          <span className="rounded-full bg-[var(--chip-teal-bg)] px-2 py-0.5 text-[9px] font-bold text-[var(--text-accent-teal)]">
            Aktif
          </span>
        </div>
        <p className="mt-1 text-[9.5px] leading-[14px] text-[var(--text-secondary)]">
          Notifikasi dari aplikasi pilihan masuk ke Antrean Verifikasi untuk
          ditinjau.
        </p>
        <div className="mt-2.5 rounded-full bg-[var(--text-primary)] py-2 text-center text-[10px] font-bold text-[var(--bg-canvas)]">
          Buka Izin Notifikasi
        </div>
      </div>

      {/* Switch Saring Promo (Synced) */}
      <div className="mt-2.5 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold text-[var(--text-primary)]">
              Saring notifikasi promo
            </p>
            <p className="mt-0.5 text-[9px] leading-[13px] text-[var(--text-secondary)]">
              Abaikan promo, cashback, dan diskon. Kode OTP tetap selalu
              ditolak.
            </p>
          </div>
          <button
            type="button"
            role="switch"
            data-testid="phone-promo-switch"
            aria-checked={filterPromo}
            aria-label="Saring notifikasi promo di layar HP"
            onClick={handleTogglePromo}
            className={[
              "relative inline-flex h-6 w-10 shrink-0 items-center rounded-full border transition-colors",
              filterPromo
                ? "border-[var(--text-primary)] bg-[var(--text-primary)]"
                : "border-[var(--border-subtle)] bg-[var(--bg-subtle)]",
            ].join(" ")}
          >
            <span
              className={[
                "inline-block h-4 w-4 rounded-full transition-transform",
                filterPromo
                  ? "translate-x-5 bg-[var(--bg-canvas)]"
                  : "translate-x-0.5 bg-[var(--text-secondary)]",
              ].join(" ")}
            />
          </button>
        </div>
      </div>

      {/* Simulasi Interaktif Langsung di Dalam HP */}
      <div className="mt-2.5 rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-2.5">
        <p className="text-[9.5px] font-bold text-[var(--text-primary)]">
          Simulasi Notifikasi Masuk
        </p>
        <div className="mt-1.5 grid grid-cols-1 gap-1.5">
          {DEMO_NOTIFICATIONS.map((sample) => {
            const isSelected = sample.id === selectedNotificationId;
            return (
              <button
                key={sample.id}
                type="button"
                data-testid={`phone-sim-${sample.id}`}
                aria-pressed={isSelected}
                onClick={() => handleSelectSample(sample.id)}
                className={[
                  "flex items-center justify-between gap-2 rounded-xl border px-2.5 py-1.5 text-left text-[9.5px] font-bold transition-colors",
                  isSelected
                    ? "border-[var(--text-primary)] bg-[var(--bg-surface)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]",
                ].join(" ")}
              >
                <span className="truncate">{sample.label}</span>
                <span
                  className={[
                    "h-1.5 w-1.5 shrink-0 rounded-full",
                    isSelected
                      ? "bg-[var(--text-accent-teal)]"
                      : "bg-[var(--border-subtle)]",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>

        <div
          data-testid="phone-notification-verdict"
          className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
        >
          <div className="flex items-start gap-1.5">
            {activeEvaluation.entersQueue ? (
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-accent-teal)]"
                aria-hidden="true"
              />
            ) : (
              <ShieldBan
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--expense-text)]"
                aria-hidden="true"
              />
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1">
                <span className="text-[9.5px] font-bold text-[var(--text-primary)]">
                  {activeEvaluation.sample.title}
                </span>
                <span
                  className={`rounded-full px-1.5 py-px text-[8px] font-bold ${verdictBadgeClass}`}
                >
                  {activeEvaluation.badge}
                </span>
              </div>
              <p className="mt-0.5 text-[8.5px] leading-[12px] text-[var(--text-secondary)]">
                {activeEvaluation.explanation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Aplikasi Sumber */}
      <p className="mt-3 mb-1.5 text-[9.5px] font-semibold text-[var(--text-secondary)]">
        Aplikasi Sumber
      </p>
      <div className="space-y-1.5">
        {(
          [
            { id: "gopay", name: "GoPay / Gojek", wallet: "Dompet: GoPay" },
            { id: "dana", name: "DANA", wallet: "Tanpa dompet otomatis" },
          ] as const
        ).map((app) => {
          const on = sourceToggles[app.id];
          return (
            <div
              key={app.id}
              className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-bold text-[var(--text-primary)]">
                  {app.name}
                </span>
                <button
                  type="button"
                  aria-pressed={on}
                  aria-label={`Aktifkan sumber ${app.name}`}
                  onClick={() =>
                    setSourceToggles((prev) => ({
                      ...prev,
                      [app.id]: !prev[app.id],
                    }))
                  }
                  className={[
                    "relative inline-flex h-5 w-8 items-center rounded-full border transition-colors",
                    on
                      ? "border-[var(--text-primary)] bg-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-subtle)]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "inline-block h-3 w-3 rounded-full transition-transform",
                      on
                        ? "translate-x-4 bg-[var(--bg-canvas)]"
                        : "translate-x-0.5 bg-[var(--text-secondary)]",
                    ].join(" ")}
                  />
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between rounded-lg bg-[var(--bg-subtle)] px-2 py-1 text-[9px] text-[var(--text-secondary)]">
                <span>{app.wallet}</span>
                <ChevronDown className="h-2.5 w-2.5" aria-hidden="true" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderScreen = () => {
    switch (activeTab.id) {
      case "transactions":
        return renderTransactionsContent();
      case "budget":
        return renderBudgetContent();
      case "wallets":
        return renderWalletsContent();
      case "debts":
        return renderDebtsContent();
      case "input":
        return renderInputContent();
      case "notifications":
        return renderNotificationsContent();
      case "dashboard":
      default:
        return renderDashboardContent();
    }
  };

  return (
    <figure
      data-testid="stage-phone-stage"
      data-theme-mode={theme}
      className="m-0 mx-auto w-full max-w-[300px] sm:max-w-[312px]"
      aria-label={`Pratinjau interaktif layar ${activeTab.label} Artha mode ${themeLabel}`}
    >
      <div className="rounded-[36px] border border-[var(--border-subtle)] bg-[var(--phone-bezel)] p-2">
        <div className="relative flex h-[620px] w-full flex-col overflow-hidden rounded-[28px] bg-[var(--bg-canvas)] text-[var(--text-primary)]">
          <PhoneStatusBar
            bgClass={statusBarConfig.bgClass}
            textClass={statusBarConfig.textClass}
          />

          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
            <SmoothTabPanel
              panelKey={activeTab.id}
              className="flex min-h-0 flex-1 flex-col overflow-hidden"
            >
              {renderScreen()}
            </SmoothTabPanel>

            {showFab && (
              <button
                type="button"
                data-testid="phone-fab-add"
                aria-label="Catat transaksi baru"
                onClick={() => handleSelectTab("input")}
                className="absolute bottom-3 right-3 z-20 inline-flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--text-primary)] text-[var(--bg-canvas)] transition-opacity hover:opacity-90"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          {showBottomNav && (
            <BottomNavBar
              activeTabId={activeTab.id}
              onSelect={handleSelectTab}
            />
          )}
        </div>
      </div>
    </figure>
  );
}
