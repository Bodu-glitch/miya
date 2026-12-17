import { getSupabaseClient, isSupabaseConfigured } from "./supabaseClient";
import type { Locale } from "./i18n";

export type StaffRole = "staff" | "manager";

export interface StaffSession {
  id: string;
  email: string;
  fullName: string;
  role: StaffRole;
  isDemo: boolean;
}

export interface LoyaltySettings {
  vndPerPoint: number;
}

export interface PointMilestone {
  id: string;
  title: string;
  titleEn?: string | null;
  titleJp?: string | null;
  pointsRequired: number;
  rewardDescription: string;
  rewardDescriptionEn?: string | null;
  rewardDescriptionJp?: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface Voucher {
  id: string;
  code: string;
  title: string;
  titleEn?: string | null;
  titleJp?: string | null;
  description: string;
  descriptionEn?: string | null;
  descriptionJp?: string | null;
  type: "milestone" | "redeemable";
  pointsCost: number;
  milestonePoints: number | null;
  validFrom: string;
  validUntil: string;
  isActive: boolean;
  imageUrl?: string | null;
}

// Built-in fallback translations for the default seeded records (used even before migration_i18n.sql is run)
const DEFAULT_MILESTONE_I18N: Record<
  number,
  { enTitle: string; jpTitle: string; enDesc: string; jpDesc: string }
> = {
  100: {
    enTitle: "First Step Tier",
    jpTitle: "初級ステージ",
    enDesc: "Complimentary 100,000 VND voucher for bills from 500,000 VND across all 5 restaurants",
    jpDesc: "全5店舗で500,000ドン以上のお会計に使える100,000ドン割引券を進呈",
  },
  300: {
    enTitle: "Loyal Guest Tier",
    jpTitle: "ご縁ステージ",
    enDesc: "Complimentary 250,000 VND voucher or 1 curated chilled Sake carafe",
    jpDesc: "250,000ドン割引券または厳選冷酒1本を進呈",
  },
  600: {
    enTitle: "Appreciation Tier",
    jpTitle: "雅ステージ",
    enDesc: "Complimentary 500,000 VND dining voucher for your table at Miya Group",
    jpDesc: "Miya Groupでのご会食に使える500,000ドンお食事券を進呈",
  },
  1200: {
    enTitle: "Grand Connoisseur Tier",
    jpTitle: "極ステージ",
    enDesc: "Special Omakase / Wagyu dining voucher worth 1,200,000 VND",
    jpDesc: "1,200,000ドン相当の特別おまかせ・和牛お食事券を進呈",
  },
};

const DEFAULT_VOUCHER_I18N: Record<
  string,
  { enTitle: string; jpTitle: string; enDesc: string; jpDesc: string }
> = {
  "MIYA-M100": {
    enTitle: "100-Point Milestone — 100,000 VND Off",
    jpTitle: "100ポイント達成特典 — 100,000ドン割引",
    enDesc: "Automatically unlocked at 100 points. Valid across all 5 Miya Group restaurants.",
    jpDesc: "100ポイント達成時に自動付与。Miya Group全5店舗でご利用いただけます。",
  },
  "MIYA-M300": {
    enTitle: "300-Point Milestone — 250,000 VND Off",
    jpTitle: "300ポイント達成特典 — 250,000ドン割引",
    enDesc: "Automatically unlocked at 300 points. Valid on any bill.",
    jpDesc: "300ポイント達成時に自動付与。お会計金額に関わらずご利用いただけます。",
  },
  "MIYA-SAKE50": {
    enTitle: "Redeem 50 Points — 1 Complimentary Sake / Highball",
    jpTitle: "50ポイント交換 — 日本酒またはハイボール1杯進呈",
    enDesc: "Staff redeems points and serves directly at your table in one step.",
    jpDesc: "スタッフがポイントを差し引き、その場で1杯ご提供いたします。",
  },
  "MIYA-OFF150": {
    enTitle: "Redeem 120 Points — Instant 150,000 VND Off",
    jpTitle: "120ポイント交換 — 150,000ドン即時割引",
    enDesc: "Staff deducts 120 points and applies the discount directly to your bill.",
    jpDesc: "120ポイントを差し引き、お会計から150,000ドンを即時割引いたします。",
  },
  "MIYA-WAGYU300": {
    enTitle: "Redeem 300 Points — Special Sashimi / Wagyu Platter",
    jpTitle: "300ポイント交換 — 特選刺身または和牛盛り合わせ",
    enDesc: "Redeemable directly across all 5 Miya Group branches.",
    jpDesc: "Miya Group全5店舗で直接ポイント交換いただけます。",
  },
};

export function getMilestoneLocalized(
  ms: PointMilestone,
  locale: Locale
): { title: string; description: string } {
  const fb = DEFAULT_MILESTONE_I18N[ms.pointsRequired];
  if (locale === "en") {
    return {
      title: ms.titleEn?.trim() || fb?.enTitle || ms.title,
      description: ms.rewardDescriptionEn?.trim() || fb?.enDesc || ms.rewardDescription,
    };
  }
  if (locale === "jp") {
    return {
      title: ms.titleJp?.trim() || fb?.jpTitle || ms.title,
      description: ms.rewardDescriptionJp?.trim() || fb?.jpDesc || ms.rewardDescription,
    };
  }
  return { title: ms.title, description: ms.rewardDescription };
}

export function getVoucherLocalized(
  v: Voucher,
  locale: Locale
): { title: string; description: string } {
  const fb = DEFAULT_VOUCHER_I18N[v.code.toUpperCase()];
  if (locale === "en") {
    return {
      title: v.titleEn?.trim() || fb?.enTitle || v.title,
      description: v.descriptionEn?.trim() || fb?.enDesc || v.description,
    };
  }
  if (locale === "jp") {
    return {
      title: v.titleJp?.trim() || fb?.jpTitle || v.title,
      description: v.descriptionJp?.trim() || fb?.jpDesc || v.description,
    };
  }
  return { title: v.title, description: v.description };
}

export async function autoTranslateLoyaltyItem(params: {
  title: string;
  description: string;
  context: "milestone" | "voucher";
}): Promise<{
  titleEn: string;
  titleJp: string;
  descriptionEn: string;
  descriptionJp: string;
}> {
  const res = await fetch("/api/translate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  const data = (await res.json()) as {
    titleEn?: string;
    titleJp?: string;
    descriptionEn?: string;
    descriptionJp?: string;
    error?: string;
  };
  if (!res.ok || !data.titleEn || !data.titleJp) {
    throw new Error(
      data.error || "Không thể tự động dịch EN/JP bằng Gemini AI. Vui lòng kiểm tra API key."
    );
  }
  return {
    titleEn: data.titleEn,
    titleJp: data.titleJp,
    descriptionEn: data.descriptionEn || "",
    descriptionJp: data.descriptionJp || "",
  };
}

export const DEFAULT_VOUCHER_IMAGES = [
  "/images/gallery/food-sushi-1.jpg",
  "/images/gallery/food-sake-1.jpg",
  "/images/gallery/food-wagyu-1.jpg",
  "/images/restaurants/barrio/food-1.jpg",
  "/images/restaurants/obanzai/food-1.jpg",
  "/images/gallery/food-sushi-2.jpg",
];

export function parseVoucherImageUrl(raw?: string | null): {
  src: string;
  x: number;
  y: number;
  objectPosition: string;
} {
  if (!raw || !raw.trim()) {
    return { src: "", x: 50, y: 50, objectPosition: "50% 50%" };
  }
  const trimmed = raw.trim();
  const match = trimmed.match(/^pos:(\d+(?:\.\d+)?),(\d+(?:\.\d+)?)\|([\s\S]+)$/);
  if (match) {
    const x = Math.min(100, Math.max(0, Number(match[1])));
    const y = Math.min(100, Math.max(0, Number(match[2])));
    return {
      src: match[3],
      x,
      y,
      objectPosition: `${x}% ${y}%`,
    };
  }
  return { src: trimmed, x: 50, y: 50, objectPosition: "50% 50%" };
}

export function serializeVoucherImageUrl(src: string, x: number, y: number): string {
  const cleanSrc = src.trim();
  if (!cleanSrc) return "";
  const cx = Math.round(Math.min(100, Math.max(0, x)));
  const cy = Math.round(Math.min(100, Math.max(0, y)));
  return `pos:${cx},${cy}|${cleanSrc}`;
}

export function getVoucherImage(v: Pick<Voucher, "code" | "title" | "imageUrl">): string {
  const parsed = parseVoucherImageUrl(v.imageUrl);
  if (parsed.src) return parsed.src;
  const key = `${v.code} ${v.title}`.toLowerCase();
  if (key.includes("sake") || key.includes("highball") || key.includes("wine") || key.includes("rượu")) {
    return "/images/gallery/food-sake-1.jpg";
  }
  if (key.includes("wagyu") || key.includes("sashimi") || key.includes("bbq") || key.includes("nướng")) {
    return "/images/gallery/food-wagyu-1.jpg";
  }
  if (key.includes("m100") || key.includes("100.000")) {
    return "/images/gallery/food-sushi-1.jpg";
  }
  if (key.includes("m300") || key.includes("250.000")) {
    return "/images/restaurants/obanzai/food-1.jpg";
  }
  if (key.includes("150") || key.includes("off")) {
    return "/images/restaurants/barrio/food-1.jpg";
  }
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return DEFAULT_VOUCHER_IMAGES[hash % DEFAULT_VOUCHER_IMAGES.length];
}

export function getVoucherImageDisplay(
  v: Pick<Voucher, "code" | "title" | "imageUrl">
): { src: string; objectPosition: string } {
  const parsed = parseVoucherImageUrl(v.imageUrl);
  if (parsed.src) {
    return { src: parsed.src, objectPosition: parsed.objectPosition };
  }
  return { src: getVoucherImage({ ...v, imageUrl: null }), objectPosition: "50% 50%" };
}

export interface MemberVoucher {
  id: string;
  memberId: string;
  voucherId: string;
  status: "available" | "used";
  source: "milestone_auto" | "instant_redeem" | "redeemed";
  pointsDeducted: number;
  usedAt: string | null;
  branchSlug: string | null;
  createdAt: string;
  voucher?: Voucher;
}

export interface MemberRecord {
  id: string;
  phone: string;
  fullName: string;
  points: number;
  lifetimePoints: number;
  createdAt: string;
  memberVouchers: MemberVoucher[];
}

export interface PointTransaction {
  id: string;
  memberId: string;
  branchSlug: string;
  billAmountVnd: number;
  pointsDelta: number;
  actionType: "earn" | "use_voucher" | "instant_redeem_use";
  note: string;
  createdAt: string;
}

export interface LoyaltyCatalog {
  settings: LoyaltySettings;
  milestones: PointMilestone[];
  vouchers: Voucher[];
}

export function normalizePhone(raw: string): string {
  return raw.replace(/\D/g, "");
}

export function isVoucherCurrentlyValid(v: Voucher, now = new Date()): boolean {
  if (!v.isActive) return false;
  const from = new Date(v.validFrom).getTime();
  const until = new Date(v.validUntil).getTime();
  const t = now.getTime();
  return t >= from && t <= until;
}

// ==============================================================================
// Built-in Demo Mode (localStorage) — automatically active when Supabase env is empty
// ==============================================================================
const DEMO_STORAGE_KEY = "miya_loyalty_demo_db_v1";
const DEMO_SESSION_KEY = "miya_loyalty_demo_session_v1";

interface DemoDb {
  settings: LoyaltySettings;
  milestones: PointMilestone[];
  vouchers: Voucher[];
  members: Array<Omit<MemberRecord, "memberVouchers">>;
  memberVouchers: Omit<MemberVoucher, "voucher">[];
  transactions: PointTransaction[];
}

export const DEMO_ACCOUNTS: Array<{
  email: string;
  password: string;
  fullName: string;
  role: StaffRole;
  id: string;
}> = [
  {
    id: "demo-manager-1",
    email: "manager@miyagroup.vn",
    password: "123456",
    fullName: "Quản Lý Miya Group",
    role: "manager",
  },
  {
    id: "demo-staff-1",
    email: "staff@miyagroup.vn",
    password: "123456",
    fullName: "Nhân Viên Quầy Miya",
    role: "staff",
  },
];

function createSeedDemoDb(): DemoDb {
  const now = new Date();
  const in180Days = new Date(now.getTime() + 180 * 86400_000).toISOString();
  const nowIso = now.toISOString();

  const vouchers: Voucher[] = [
    {
      id: "v-m100",
      code: "MIYA-M100",
      title: "Voucher Mốc 100 Điểm — Giảm 100.000đ",
      description:
        "Tự động mở khóa khi đạt mốc 100 điểm. Áp dụng tại cả 5 nhà hàng Miya Group.",
      type: "milestone",
      pointsCost: 50,
      milestonePoints: 100,
      validFrom: nowIso,
      validUntil: in180Days,
      isActive: true,
    },
    {
      id: "v-m300",
      code: "MIYA-M300",
      title: "Voucher Mốc 300 Điểm — Giảm 250.000đ",
      description: "Tự động mở khóa khi đạt mốc 300 điểm. Áp dụng cho hóa đơn bất kỳ.",
      type: "milestone",
      pointsCost: 100,
      milestonePoints: 300,
      validFrom: nowIso,
      validUntil: in180Days,
      isActive: true,
    },
    {
      id: "v-sake50",
      code: "MIYA-SAKE50",
      title: "Đổi 50 Điểm — Tặng 1 Ly Sake / Highball",
      description: "Nhân viên đổi điểm và phục vụ trực tiếp ngay tại bàn.",
      type: "redeemable",
      pointsCost: 50,
      milestonePoints: null,
      validFrom: nowIso,
      validUntil: in180Days,
      isActive: true,
    },
    {
      id: "v-off150",
      code: "MIYA-OFF150",
      title: "Đổi 120 Điểm — Giảm Trực Tiếp 150.000đ",
      description: "Nhân viên trừ 120 điểm và áp dụng giảm ngay trên hóa đơn.",
      type: "redeemable",
      pointsCost: 120,
      milestonePoints: null,
      validFrom: nowIso,
      validUntil: in180Days,
      isActive: true,
    },
    {
      id: "v-wagyu300",
      code: "MIYA-WAGYU300",
      title: "Đổi 300 Điểm — Tặng Phần Sashimi / Wagyu Đặc Biệt",
      description: "Áp dụng đổi trực tiếp tại cả 5 chi nhánh Miya Group.",
      type: "redeemable",
      pointsCost: 300,
      milestonePoints: null,
      validFrom: nowIso,
      validUntil: in180Days,
      isActive: true,
    },
  ];

  return {
    settings: { vndPerPoint: 10000 },
    milestones: [
      {
        id: "ms-1",
        title: "Mốc Khởi Đầu",
        pointsRequired: 100,
        rewardDescription:
          "Tự động mở khóa Voucher Giảm 100.000đ cho hóa đơn từ 500.000đ tại cả 5 nhà hàng",
        sortOrder: 1,
        isActive: true,
      },
      {
        id: "ms-2",
        title: "Mốc Thân Thiết",
        pointsRequired: 300,
        rewardDescription:
          "Tự động mở khóa Voucher Giảm 250.000đ hoặc 1 bình Sake lạnh tuyển chọn",
        sortOrder: 2,
        isActive: true,
      },
      {
        id: "ms-3",
        title: "Mốc Tri Ân",
        pointsRequired: 600,
        rewardDescription: "Ưu đãi Voucher Giảm 500.000đ cho bàn tiệc tại Miya Group",
        sortOrder: 3,
        isActive: true,
      },
      {
        id: "ms-4",
        title: "Mốc Thượng Khách",
        pointsRequired: 1200,
        rewardDescription: "Trải nghiệm Omakase / Wagyu đặc biệt trị giá 1.200.000đ",
        sortOrder: 4,
        isActive: true,
      },
    ],
    vouchers,
    members: [
      {
        id: "mem-1",
        phone: "0909123456",
        fullName: "Nguyễn Minh Anh",
        points: 180,
        lifetimePoints: 180,
        createdAt: nowIso,
      },
      {
        id: "mem-2",
        phone: "0912345678",
        fullName: "Trần Quốc Bảo",
        points: 340,
        lifetimePoints: 340,
        createdAt: nowIso,
      },
    ],
    memberVouchers: [
      {
        id: "mv-seed-1",
        memberId: "mem-1",
        voucherId: "v-m100",
        status: "available",
        source: "milestone_auto",
        pointsDeducted: 0,
        usedAt: null,
        branchSlug: "rikyu-hcm",
        createdAt: nowIso,
      },
      {
        id: "mv-seed-2",
        memberId: "mem-2",
        voucherId: "v-m100",
        status: "available",
        source: "milestone_auto",
        pointsDeducted: 0,
        usedAt: null,
        branchSlug: "miya-1-nguyen-trai",
        createdAt: nowIso,
      },
      {
        id: "mv-seed-3",
        memberId: "mem-2",
        voucherId: "v-m300",
        status: "available",
        source: "milestone_auto",
        pointsDeducted: 0,
        usedAt: null,
        branchSlug: "miya-1-nguyen-trai",
        createdAt: nowIso,
      },
    ],
    transactions: [
      {
        id: "tx-seed-1",
        memberId: "mem-1",
        branchSlug: "rikyu-hcm",
        billAmountVnd: 1800000,
        pointsDelta: 180,
        actionType: "earn",
        note: "Tích điểm hóa đơn tại RIKYU",
        createdAt: nowIso,
      },
    ],
  };
}

function readDemoDb(): DemoDb {
  if (typeof window === "undefined") return createSeedDemoDb();
  try {
    const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
    if (!raw) {
      const seed = createSeedDemoDb();
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as DemoDb;
  } catch {
    return createSeedDemoDb();
  }
}

function writeDemoDb(db: DemoDb) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(db));
}

function hydrateDemoMember(db: DemoDb, m: Omit<MemberRecord, "memberVouchers">): MemberRecord {
  const mvs = db.memberVouchers
    .filter((mv) => mv.memberId === m.id)
    .map((mv) => ({
      ...mv,
      voucher: db.vouchers.find((v) => v.id === mv.voucherId),
    }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { ...m, memberVouchers: mvs };
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ==============================================================================
// Auth (Staff & Manager only — Email + Password)
// ==============================================================================
export async function signInStaff(email: string, password: string): Promise<StaffSession> {
  const trimmedEmail = email.trim().toLowerCase();

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });
    if (error || !data.user) {
      throw new Error(error?.message || "Email hoặc mật khẩu không đúng.");
    }

    const { data: profile, error: profErr } = await supabase
      .from("staff_profiles")
      .select("id, email, full_name, role")
      .eq("id", data.user.id)
      .single();

    if (profErr || !profile) {
      await supabase.auth.signOut();
      throw new Error(
        "Tài khoản này chưa được gán quyền nhân viên/quản lý trong bảng staff_profiles."
      );
    }

    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as StaffRole,
      isDemo: false,
    };
  }

  // Demo mode login
  const match = DEMO_ACCOUNTS.find(
    (a) => a.email === trimmedEmail && a.password === password
  );
  if (!match) {
    throw new Error(
      "Sai email hoặc mật khẩu demo. Thử manager@miyagroup.vn hoặc staff@miyagroup.vn (mật khẩu: 123456)."
    );
  }
  const session: StaffSession = {
    id: match.id,
    email: match.email,
    fullName: match.fullName,
    role: match.role,
    isDemo: true,
  };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
  }
  return session;
}

export async function signOutStaff(): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    await supabase.auth.signOut();
    return;
  }
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(DEMO_SESSION_KEY);
  }
}

export async function getCurrentStaffSession(): Promise<StaffSession | null> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) return null;

    const { data: profile } = await supabase
      .from("staff_profiles")
      .select("id, email, full_name, role")
      .eq("id", session.user.id)
      .single();

    if (!profile) return null;
    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as StaffRole,
      isDemo: false,
    };
  }

  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DEMO_SESSION_KEY);
    return raw ? (JSON.parse(raw) as StaffSession) : null;
  } catch {
    return null;
  }
}

// ==============================================================================
// Public Read (Customers can view milestones, valid vouchers, and lookup own phone)
// ==============================================================================
export async function getLoyaltyCatalog(): Promise<LoyaltyCatalog> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const [settingsRes, msRes, vRes] = await Promise.all([
      supabase.from("loyalty_settings").select("vnd_per_point").eq("id", 1).maybeSingle(),
      supabase
        .from("point_milestones")
        .select("*")
        .order("points_required", { ascending: true }),
      supabase.from("vouchers").select("*").order("created_at", { ascending: true }),
    ]);

    return {
      settings: { vndPerPoint: settingsRes.data?.vnd_per_point ?? 10000 },
      milestones: (msRes.data || []).map((m) => ({
        id: m.id,
        title: m.title,
        titleEn: m.title_en ?? null,
        titleJp: m.title_jp ?? null,
        pointsRequired: m.points_required,
        rewardDescription: m.reward_description,
        rewardDescriptionEn: m.reward_description_en ?? null,
        rewardDescriptionJp: m.reward_description_jp ?? null,
        sortOrder: m.sort_order,
        isActive: m.is_active,
      })),
      vouchers: (vRes.data || []).map((v) => ({
        id: v.id,
        code: v.code,
        title: v.title,
        titleEn: v.title_en ?? null,
        titleJp: v.title_jp ?? null,
        description: v.description,
        descriptionEn: v.description_en ?? null,
        descriptionJp: v.description_jp ?? null,
        type: v.type,
        pointsCost: v.points_cost,
        milestonePoints: v.milestone_points,
        validFrom: v.valid_from,
        validUntil: v.valid_until,
        isActive: v.is_active,
        imageUrl: v.image_url ?? null,
      })),
    };
  }

  const db = readDemoDb();
  return {
    settings: db.settings,
    milestones: [...db.milestones].sort((a, b) => a.pointsRequired - b.pointsRequired),
    vouchers: [...db.vouchers],
  };
}

export async function lookupMemberByPhone(phoneInput: string): Promise<MemberRecord | null> {
  const digits = normalizePhone(phoneInput);
  if (digits.length < 8) return null;

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { data, error } = await supabase.rpc("lookup_member_by_phone", {
      p_phone: digits,
    });
    if (error || !data) return null;
    return {
      id: data.id,
      phone: data.phone,
      fullName: data.full_name,
      points: data.points,
      lifetimePoints: data.lifetime_points,
      createdAt: data.created_at,
      memberVouchers: (data.member_vouchers || []).map(
        (mv: Record<string, unknown>) => {
          const v = mv.voucher as Record<string, unknown> | undefined;
          return {
            id: String(mv.id),
            memberId: String(data.id),
            voucherId: String(mv.voucher_id),
            status: mv.status as "available" | "used",
            source: mv.source as MemberVoucher["source"],
            pointsDeducted: Number(mv.points_deducted || 0),
            usedAt: (mv.used_at as string | null) ?? null,
            branchSlug: null,
            createdAt: String(mv.created_at),
            voucher: v
              ? {
                  id: String(v.id),
                  code: String(v.code),
                  title: String(v.title),
                  titleEn: (v.title_en as string | null) ?? null,
                  titleJp: (v.title_jp as string | null) ?? null,
                  description: String(v.description),
                  descriptionEn: (v.description_en as string | null) ?? null,
                  descriptionJp: (v.description_jp as string | null) ?? null,
                  type: v.type as "milestone" | "redeemable",
                  pointsCost: Number(v.points_cost || 0),
                  milestonePoints:
                    v.milestone_points != null ? Number(v.milestone_points) : null,
                  validFrom: String(v.valid_from),
                  validUntil: String(v.valid_until),
                  isActive: true,
                  imageUrl: (v.image_url as string | null) ?? null,
                }
              : undefined,
          };
        }
      ),
    };
  }

  const db = readDemoDb();
  const found = db.members.find((m) => normalizePhone(m.phone) === digits);
  return found ? hydrateDemoMember(db, found) : null;
}

// ==============================================================================
// Staff & Manager Operations
// ==============================================================================
export async function listAllMembers(): Promise<MemberRecord[]> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const [{ data: members }, { data: mvs }, { data: vouchers }] = await Promise.all([
      supabase.from("members").select("*").order("updated_at", { ascending: false }),
      supabase.from("member_vouchers").select("*").order("created_at", { ascending: false }),
      supabase.from("vouchers").select("*"),
    ]);

    const voucherMap = new Map<string, Voucher>();
    for (const v of vouchers || []) {
      voucherMap.set(v.id, {
        id: v.id,
        code: v.code,
        title: v.title,
        description: v.description,
        type: v.type,
        pointsCost: v.points_cost,
        milestonePoints: v.milestone_points,
        validFrom: v.valid_from,
        validUntil: v.valid_until,
        isActive: v.is_active,
      });
    }

    return (members || []).map((m) => ({
      id: m.id,
      phone: m.phone,
      fullName: m.full_name,
      points: m.points,
      lifetimePoints: m.lifetime_points,
      createdAt: m.created_at,
      memberVouchers: (mvs || [])
        .filter((mv) => mv.member_id === m.id)
        .map((mv) => ({
          id: mv.id,
          memberId: mv.member_id,
          voucherId: mv.voucher_id,
          status: mv.status,
          source: mv.source,
          pointsDeducted: mv.points_deducted,
          usedAt: mv.used_at,
          branchSlug: mv.branch_slug,
          createdAt: mv.created_at,
          voucher: voucherMap.get(mv.voucher_id),
        })),
    }));
  }

  const db = readDemoDb();
  return db.members.map((m) => hydrateDemoMember(db, m));
}

export async function listRecentTransactions(memberId?: string): Promise<PointTransaction[]> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    let query = supabase
      .from("point_transactions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25);
    if (memberId) query = query.eq("member_id", memberId);
    const { data } = await query;
    return (data || []).map((tx) => ({
      id: tx.id,
      memberId: tx.member_id,
      branchSlug: tx.branch_slug,
      billAmountVnd: tx.bill_amount_vnd,
      pointsDelta: tx.points_delta,
      actionType: tx.action_type,
      note: tx.note || "",
      createdAt: tx.created_at,
    }));
  }

  const db = readDemoDb();
  const list = memberId
    ? db.transactions.filter((t) => t.memberId === memberId)
    : db.transactions;
  return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 25);
}

export async function createMember(phone: string, fullName: string): Promise<MemberRecord> {
  const digits = normalizePhone(phone);
  if (digits.length < 9) {
    throw new Error("Số điện thoại không hợp lệ (cần ít nhất 9 chữ số).");
  }
  const cleanName = fullName.trim();
  if (!cleanName) {
    throw new Error("Vui lòng nhập tên khách hàng.");
  }

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    const { data, error } = await supabase
      .from("members")
      .insert({
        phone: digits,
        full_name: cleanName,
        points: 0,
        lifetime_points: 0,
        created_by: user?.id ?? null,
      })
      .select()
      .single();

    if (error) {
      if (error.code === "23505") {
        throw new Error("Số điện thoại này đã tồn tại trong hệ thống thành viên.");
      }
      throw new Error(error.message);
    }

    return {
      id: data.id,
      phone: data.phone,
      fullName: data.full_name,
      points: data.points,
      lifetimePoints: data.lifetime_points,
      createdAt: data.created_at,
      memberVouchers: [],
    };
  }

  const db = readDemoDb();
  if (db.members.some((m) => normalizePhone(m.phone) === digits)) {
    throw new Error("Số điện thoại này đã tồn tại trong hệ thống thành viên.");
  }
  const newMember = {
    id: uid("mem"),
    phone: digits,
    fullName: cleanName,
    points: 0,
    lifetimePoints: 0,
    createdAt: new Date().toISOString(),
  };
  db.members.unshift(newMember);
  writeDemoDb(db);
  return { ...newMember, memberVouchers: [] };
}

export async function addPointsFromBill(params: {
  memberId: string;
  billAmountVnd: number;
  branchSlug: string;
  note?: string;
}): Promise<{
  pointsEarned: number;
  newlyUnlockedVouchers: Voucher[];
}> {
  const { memberId, billAmountVnd, branchSlug, note } = params;
  if (!Number.isFinite(billAmountVnd) || billAmountVnd <= 0) {
    throw new Error("Số tiền hóa đơn phải lớn hơn 0.");
  }

  const catalog = await getLoyaltyCatalog();
  const pointsEarned = Math.floor(billAmountVnd / catalog.settings.vndPerPoint);
  if (pointsEarned <= 0) {
    throw new Error(
      `Hóa đơn tối thiểu ${catalog.settings.vndPerPoint.toLocaleString("vi-VN")}đ để tích 1 điểm.`
    );
  }

  const now = new Date();

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data: member, error: mErr } = await supabase
      .from("members")
      .select("*")
      .eq("id", memberId)
      .single();
    if (mErr || !member) throw new Error("Không tìm thấy khách hàng.");

    const newPoints = member.points + pointsEarned;
    const newLifetime = member.lifetime_points + pointsEarned;

    const { error: uErr } = await supabase
      .from("members")
      .update({
        points: newPoints,
        lifetime_points: newLifetime,
        updated_at: now.toISOString(),
      })
      .eq("id", memberId);
    if (uErr) throw new Error(uErr.message);

    await supabase.from("point_transactions").insert({
      member_id: memberId,
      branch_slug: branchSlug,
      bill_amount_vnd: Math.round(billAmountVnd),
      points_delta: pointsEarned,
      action_type: "earn",
      note:
        note?.trim() ||
        `Tích +${pointsEarned} điểm từ hóa đơn ${Math.round(billAmountVnd).toLocaleString("vi-VN")}đ`,
      handled_by: user?.id ?? null,
    });

    // Auto-grant milestone vouchers that the member newly reached
    const { data: existingMvs } = await supabase
      .from("member_vouchers")
      .select("voucher_id")
      .eq("member_id", memberId)
      .eq("source", "milestone_auto");

    const grantedSet = new Set((existingMvs || []).map((x) => x.voucher_id));
    const newlyUnlockedVouchers = catalog.vouchers.filter(
      (v) =>
        v.type === "milestone" &&
        v.milestonePoints !== null &&
        newLifetime >= v.milestonePoints &&
        isVoucherCurrentlyValid(v, now) &&
        !grantedSet.has(v.id)
    );

    if (newlyUnlockedVouchers.length > 0) {
      await supabase.from("member_vouchers").insert(
        newlyUnlockedVouchers.map((v) => ({
          member_id: memberId,
          voucher_id: v.id,
          status: "available",
          source: "milestone_auto",
          points_deducted: 0,
          handled_by: user?.id ?? null,
          branch_slug: branchSlug,
        }))
      );
    }

    return { pointsEarned, newlyUnlockedVouchers };
  }

  // Demo mode
  const db = readDemoDb();
  const member = db.members.find((m) => m.id === memberId);
  if (!member) throw new Error("Không tìm thấy khách hàng.");

  member.points += pointsEarned;
  member.lifetimePoints += pointsEarned;

  db.transactions.unshift({
    id: uid("tx"),
    memberId,
    branchSlug,
    billAmountVnd: Math.round(billAmountVnd),
    pointsDelta: pointsEarned,
    actionType: "earn",
    note:
      note?.trim() ||
      `Tích +${pointsEarned} điểm từ hóa đơn ${Math.round(billAmountVnd).toLocaleString("vi-VN")}đ`,
    createdAt: now.toISOString(),
  });

  const grantedSet = new Set(
    db.memberVouchers
      .filter((mv) => mv.memberId === memberId && mv.source === "milestone_auto")
      .map((mv) => mv.voucherId)
  );

  const newlyUnlockedVouchers = db.vouchers.filter(
    (v) =>
      v.type === "milestone" &&
      v.milestonePoints !== null &&
      member.lifetimePoints >= v.milestonePoints &&
      isVoucherCurrentlyValid(v, now) &&
      !grantedSet.has(v.id)
  );

  for (const v of newlyUnlockedVouchers) {
    db.memberVouchers.unshift({
      id: uid("mv"),
      memberId,
      voucherId: v.id,
      status: "available",
      source: "milestone_auto",
      pointsDeducted: 0,
      usedAt: null,
      branchSlug,
      createdAt: now.toISOString(),
    });
  }

  writeDemoDb(db);
  return { pointsEarned, newlyUnlockedVouchers };
}

/** Use an already-unlocked milestone voucher (deducts voucher.pointsCost if > 0) */
export async function useUnlockedMemberVoucher(params: {
  memberVoucherId: string;
  branchSlug: string;
}): Promise<void> {
  const { memberVoucherId, branchSlug } = params;
  const now = new Date();

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { data: mv, error: mvErr } = await supabase
      .from("member_vouchers")
      .select("*, vouchers(*), members(*)")
      .eq("id", memberVoucherId)
      .single();

    if (mvErr || !mv) throw new Error("Không tìm thấy voucher của khách.");
    if (mv.status !== "available") throw new Error("Voucher này đã được sử dụng.");

    const v = mv.vouchers;
    const m = mv.members;
    const cost = Number(v.points_cost || 0);
    if (m.points < cost) {
      throw new Error(`Khách chưa đủ điểm (cần ${cost} điểm, hiện có ${m.points} điểm).`);
    }

    if (cost > 0) {
      await supabase
        .from("members")
        .update({ points: m.points - cost, updated_at: now.toISOString() })
        .eq("id", m.id);
    }

    await supabase
      .from("member_vouchers")
      .update({
        status: "used",
        points_deducted: cost,
        used_at: now.toISOString(),
        branch_slug: branchSlug,
        handled_by: user?.id ?? null,
      })
      .eq("id", memberVoucherId);

    await supabase.from("point_transactions").insert({
      member_id: m.id,
      branch_slug: branchSlug,
      bill_amount_vnd: 0,
      points_delta: -cost,
      action_type: "use_voucher",
      note: `Sử dụng voucher: ${v.title}`,
      handled_by: user?.id ?? null,
    });
    return;
  }

  const db = readDemoDb();
  const mv = db.memberVouchers.find((x) => x.id === memberVoucherId);
  if (!mv) throw new Error("Không tìm thấy voucher của khách.");
  if (mv.status !== "available") throw new Error("Voucher này đã được sử dụng.");

  const v = db.vouchers.find((x) => x.id === mv.voucherId);
  const m = db.members.find((x) => x.id === mv.memberId);
  if (!v || !m) throw new Error("Dữ liệu voucher không hợp lệ.");

  if (!isVoucherCurrentlyValid(v, now)) {
    throw new Error("Voucher này đã hết hạn sử dụng.");
  }
  if (m.points < v.pointsCost) {
    throw new Error(`Khách chưa đủ điểm (cần ${v.pointsCost} điểm, hiện có ${m.points} điểm).`);
  }

  m.points -= v.pointsCost;
  mv.status = "used";
  mv.pointsDeducted = v.pointsCost;
  mv.usedAt = now.toISOString();
  mv.branchSlug = branchSlug;

  db.transactions.unshift({
    id: uid("tx"),
    memberId: m.id,
    branchSlug,
    billAmountVnd: 0,
    pointsDelta: -v.pointsCost,
    actionType: "use_voucher",
    note: `Sử dụng voucher: ${v.title}`,
    createdAt: now.toISOString(),
  });

  writeDemoDb(db);
}

/** 1-Step Instant Redeem & Use: deducts points and records voucher as immediately used */
export async function instantRedeemAndUseVoucher(params: {
  memberId: string;
  voucherId: string;
  branchSlug: string;
}): Promise<void> {
  const { memberId, voucherId, branchSlug } = params;
  const now = new Date();

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const [{ data: m }, { data: v }] = await Promise.all([
      supabase.from("members").select("*").eq("id", memberId).single(),
      supabase.from("vouchers").select("*").eq("id", voucherId).single(),
    ]);

    if (!m || !v) throw new Error("Không tìm thấy khách hàng hoặc voucher.");
    const cost = Number(v.points_cost || 0);
    if (m.points < cost) {
      throw new Error(`Khách không đủ điểm (cần ${cost} điểm, hiện có ${m.points} điểm).`);
    }

    await supabase
      .from("members")
      .update({ points: m.points - cost, updated_at: now.toISOString() })
      .eq("id", memberId);

    await supabase.from("member_vouchers").insert({
      member_id: memberId,
      voucher_id: voucherId,
      status: "used",
      source: "instant_redeem",
      points_deducted: cost,
      used_at: now.toISOString(),
      branch_slug: branchSlug,
      handled_by: user?.id ?? null,
    });

    await supabase.from("point_transactions").insert({
      member_id: memberId,
      branch_slug: branchSlug,
      bill_amount_vnd: 0,
      points_delta: -cost,
      action_type: "instant_redeem_use",
      note: `Đổi & dùng ngay (1 bước): ${v.title}`,
      handled_by: user?.id ?? null,
    });
    return;
  }

  const db = readDemoDb();
  const m = db.members.find((x) => x.id === memberId);
  const v = db.vouchers.find((x) => x.id === voucherId);
  if (!m || !v) throw new Error("Không tìm thấy khách hàng hoặc voucher.");
  if (!isVoucherCurrentlyValid(v, now)) {
    throw new Error("Voucher này đã hết hạn hoặc đang tắt.");
  }
  if (m.points < v.pointsCost) {
    throw new Error(`Khách không đủ điểm (cần ${v.pointsCost} điểm, hiện có ${m.points} điểm).`);
  }

  m.points -= v.pointsCost;
  db.memberVouchers.unshift({
    id: uid("mv"),
    memberId,
    voucherId,
    status: "used",
    source: "instant_redeem",
    pointsDeducted: v.pointsCost,
    usedAt: now.toISOString(),
    branchSlug,
    createdAt: now.toISOString(),
  });
  db.transactions.unshift({
    id: uid("tx"),
    memberId,
    branchSlug,
    billAmountVnd: 0,
    pointsDelta: -v.pointsCost,
    actionType: "instant_redeem_use",
    note: `Đổi & dùng ngay (1 bước): ${v.title}`,
    createdAt: now.toISOString(),
  });

  writeDemoDb(db);
}

// ==============================================================================
// Manager-Only Operations (Settings, Milestones, Vouchers)
// ==============================================================================
export async function updateVndPerPoint(vndPerPoint: number): Promise<void> {
  if (!Number.isFinite(vndPerPoint) || vndPerPoint < 1000) {
    throw new Error("Tỷ lệ quy đổi tối thiểu 1.000đ / điểm.");
  }
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { error } = await supabase
      .from("loyalty_settings")
      .update({ vnd_per_point: Math.round(vndPerPoint), updated_at: new Date().toISOString() })
      .eq("id", 1);
    if (error) throw new Error(error.message);
    return;
  }
  const db = readDemoDb();
  db.settings.vndPerPoint = Math.round(vndPerPoint);
  writeDemoDb(db);
}

export async function saveMilestone(
  payload: Omit<PointMilestone, "id"> & { id?: string }
): Promise<void> {
  const pts = Math.round(payload.pointsRequired);
  const autoCode = `MIYA-M${pts}`;
  const nowIso = new Date().toISOString();
  const nextYearIso = new Date(Date.now() + 365 * 86400_000).toISOString();

  const titleVi = payload.title.trim();
  const descVi = payload.rewardDescription.trim();
  let titleEn = (payload.titleEn || "").trim();
  let titleJp = (payload.titleJp || "").trim();
  let descriptionEn = (payload.rewardDescriptionEn || "").trim();
  let descriptionJp = (payload.rewardDescriptionJp || "").trim();

  if (!titleVi || !descVi) {
    throw new Error("Vui lòng nhập đầy đủ tên mốc và mô tả tiếng Việt.");
  }

  // Only call Gemini if EN/JP translations were not already provided/previewed
  if (!titleEn || !titleJp || !descriptionEn || !descriptionJp) {
    const translated = await autoTranslateLoyaltyItem({
      title: titleVi,
      description: descVi,
      context: "milestone",
    });
    titleEn = titleEn || translated.titleEn;
    titleJp = titleJp || translated.titleJp;
    descriptionEn = descriptionEn || translated.descriptionEn;
    descriptionJp = descriptionJp || translated.descriptionJp;
  }

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const rowWithI18n = {
      title: titleVi,
      title_en: titleEn,
      title_jp: titleJp,
      points_required: pts,
      reward_description: descVi,
      reward_description_en: descriptionEn,
      reward_description_jp: descriptionJp,
      sort_order: payload.sortOrder,
      is_active: payload.isActive,
    };
    const { error } = payload.id
      ? await supabase.from("point_milestones").update(rowWithI18n).eq("id", payload.id)
      : await supabase.from("point_milestones").insert(rowWithI18n);

    if (error) {
      if (error.message.includes("column") && error.message.includes("does not exist")) {
        throw new Error(
          "Bảng Supabase chưa có cột đa ngôn ngữ (title_en/title_jp). Vui lòng chạy file supabase/migration_i18n.sql trong SQL Editor của Supabase trước."
        );
      }
      throw new Error(error.message);
    }

    // Automatically sync matching milestone voucher with EN & JP translations
    await supabase.from("vouchers").upsert(
      {
        code: autoCode,
        title: `Voucher ${titleVi} (${pts} điểm)`,
        title_en: `${titleEn} Voucher (${pts} pts)`,
        title_jp: `${titleJp}特典（${pts}ポイント）`,
        description: descVi,
        description_en: descriptionEn,
        description_jp: descriptionJp,
        type: "milestone",
        points_cost: 0,
        milestone_points: pts,
        valid_from: nowIso,
        valid_until: nextYearIso,
        is_active: payload.isActive,
      },
      { onConflict: "code" }
    );
    return;
  }

  const db = readDemoDb();
  const enriched: PointMilestone = {
    ...payload,
    id: payload.id || uid("ms"),
    title: titleVi,
    rewardDescription: descVi,
    titleEn,
    titleJp,
    rewardDescriptionEn: descriptionEn,
    rewardDescriptionJp: descriptionJp,
  };
  if (payload.id) {
    const idx = db.milestones.findIndex((m) => m.id === payload.id);
    if (idx >= 0) db.milestones[idx] = enriched;
  } else {
    db.milestones.push(enriched);
  }

  const existingVIdx = db.vouchers.findIndex(
    (v) => v.type === "milestone" && (v.code === autoCode || v.milestonePoints === pts)
  );
  const syncedVoucher: Voucher = {
    id: existingVIdx >= 0 ? db.vouchers[existingVIdx].id : uid("v"),
    code: autoCode,
    title: `Voucher ${titleVi} (${pts} điểm)`,
    titleEn: `${titleEn} Voucher (${pts} pts)`,
    titleJp: `${titleJp}特典（${pts}ポイント）`,
    description: descVi,
    descriptionEn,
    descriptionJp,
    type: "milestone",
    pointsCost: 0,
    milestonePoints: pts,
    validFrom: nowIso,
    validUntil: nextYearIso,
    isActive: payload.isActive,
  };
  if (existingVIdx >= 0) {
    db.vouchers[existingVIdx] = syncedVoucher;
  } else {
    db.vouchers.unshift(syncedVoucher);
  }
  writeDemoDb(db);
}

export async function deleteMilestone(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { error } = await supabase.from("point_milestones").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = readDemoDb();
  db.milestones = db.milestones.filter((m) => m.id !== id);
  writeDemoDb(db);
}

export async function saveVoucher(
  payload: Omit<Voucher, "id"> & { id?: string }
): Promise<void> {
  const titleVi = payload.title.trim();
  const descVi = payload.description.trim();
  let titleEn = (payload.titleEn || "").trim();
  let titleJp = (payload.titleJp || "").trim();
  let descriptionEn = (payload.descriptionEn || "").trim();
  let descriptionJp = (payload.descriptionJp || "").trim();
  const imageUrl = payload.imageUrl?.trim() || null;

  if (!payload.code.trim() || !titleVi || !descVi) {
    throw new Error("Vui lòng nhập đầy đủ mã, tên và mô tả voucher.");
  }

  // Only call Gemini if EN/JP translations were not already provided/previewed
  if (!titleEn || !titleJp || !descriptionEn || !descriptionJp) {
    const translated = await autoTranslateLoyaltyItem({
      title: titleVi,
      description: descVi,
      context: "voucher",
    });
    titleEn = titleEn || translated.titleEn;
    titleJp = titleJp || translated.titleJp;
    descriptionEn = descriptionEn || translated.descriptionEn;
    descriptionJp = descriptionJp || translated.descriptionJp;
  }

  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const baseRow = {
      code: payload.code.trim().toUpperCase(),
      title: titleVi,
      title_en: titleEn,
      title_jp: titleJp,
      description: descVi,
      description_en: descriptionEn,
      description_jp: descriptionJp,
      type: payload.type,
      points_cost: Math.max(0, Math.round(payload.pointsCost)),
      milestone_points:
        payload.type === "milestone" && payload.milestonePoints
          ? Math.round(payload.milestonePoints)
          : null,
      valid_from: payload.validFrom,
      valid_until: payload.validUntil,
      is_active: payload.isActive,
    };
    const rowWithImage = { ...baseRow, image_url: imageUrl };
    let { error } = payload.id
      ? await supabase.from("vouchers").update(rowWithImage).eq("id", payload.id)
      : await supabase.from("vouchers").insert(rowWithImage);

    // Fallback if Supabase vouchers table doesn't have image_url column yet
    if (error && error.message.includes("image_url") && error.message.includes("does not exist")) {
      const retry = payload.id
        ? await supabase.from("vouchers").update(baseRow).eq("id", payload.id)
        : await supabase.from("vouchers").insert(baseRow);
      error = retry.error;
      if (!error && imageUrl) {
        throw new Error(
          "Đã lưu voucher nhưng bảng Supabase chưa có cột image_url để lưu ảnh. Vui lòng chạy file supabase/migration_i18n.sql trong SQL Editor của Supabase."
        );
      }
    }

    if (error) {
      if (error.message.includes("column") && error.message.includes("does not exist")) {
        throw new Error(
          "Bảng Supabase chưa có cột đa ngôn ngữ (title_en/title_jp). Vui lòng chạy file supabase/migration_i18n.sql trong SQL Editor của Supabase trước."
        );
      }
      throw new Error(error.message);
    }
    return;
  }

  const db = readDemoDb();
  const normalized: Voucher = {
    ...payload,
    id: payload.id || uid("v"),
    code: payload.code.trim().toUpperCase(),
    title: titleVi,
    description: descVi,
    titleEn,
    titleJp,
    descriptionEn,
    descriptionJp,
    imageUrl,
    milestonePoints:
      payload.type === "milestone" && payload.milestonePoints
        ? Math.round(payload.milestonePoints)
        : null,
  };
  if (payload.id) {
    const idx = db.vouchers.findIndex((v) => v.id === payload.id);
    if (idx >= 0) db.vouchers[idx] = normalized;
  } else {
    db.vouchers.unshift(normalized);
  }
  writeDemoDb(db);
}

export async function deleteVoucher(id: string): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = getSupabaseClient()!;
    const { error } = await supabase.from("vouchers").delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const db = readDemoDb();
  db.vouchers = db.vouchers.filter((v) => v.id !== id);
  writeDemoDb(db);
}
