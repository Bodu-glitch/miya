"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  Award,
  Gift,
  Search,
  CheckCircle2,
  Clock,
  Lock,
  Sparkles,
  Ticket,
  Store,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Heart,
  X,
} from "lucide-react";
import {
  getLoyaltyCatalog,
  lookupMemberByPhone,
  isVoucherCurrentlyValid,
  getVoucherImageDisplay,
  getMilestoneLocalized,
  getVoucherLocalized,
  type LoyaltyCatalog,
  type MemberRecord,
} from "@/lib/loyaltyStore";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import { RESTAURANTS } from "@/data/restaurants";
import { SakuraConfettiBurst } from "@/components/SakuraConfettiBurst";
import { useLanguage } from "@/context/LanguageContext";
import { t, type Locale } from "@/lib/i18n";

const MILESTONE_KANJI = ["初", "縁", "雅", "極", "匠", "宝"];

const COPY = {
  badge: {
    vi: "MIYA GROUP • 会員プログラム",
    en: "MIYA GROUP • MEMBERSHIP",
    jp: "MIYA GROUP • 会員プログラム",
  },
  heroTitlePrefix: {
    vi: "ĐẶC QUYỀN THÀNH VIÊN",
    en: "EXCLUSIVE MEMBERSHIP",
    jp: "会員様限定特典",
  },
  heroDescBefore: {
    vi: "Trải nghiệm tinh thần hiếu khách",
    en: "Experience heartfelt",
    jp: "心からの",
  },
  heroDescMid: {
    vi: "xuyên suốt cả 5 nhà hàng. Tích lũy điểm tự động với tỷ lệ",
    en: "hospitality across all 5 restaurants. Earn points automatically at",
    jp: "を全5店舗で。お会計ごとに自動加算（",
  },
  heroDescAfter: {
    vi: ", tự động mở khóa voucher khi chạm mốc và đổi ưu đãi trực tiếp ngay tại bàn.",
    en: ", automatically unlock milestone rewards, and redeem privileges directly at your table.",
    jp: "）。マイルストーン達成で特典が自動開放され、お席でそのままご利用いただけます。",
  },
  pointUnit: { vi: "điểm", en: "pts", jp: "ポイント" },
  venuesLabel: {
    vi: "5 Cơ sở áp dụng:",
    en: "Valid at 5 venues:",
    jp: "対象5店舗：",
  },
  lookupCta: { vi: "Tra cứu điểm ngay", en: "Check Points Now", jp: "ポイントを照会" },
  staffPortal: {
    vi: "Cổng Nhân viên / Quản lý",
    en: "Staff / Manager Portal",
    jp: "スタッフ・管理者ログイン",
  },
  cardMemberLabel: { vi: "THÀNH VIÊN", en: "MEMBER", jp: "会員様" },
  cardSharedLabel: {
    vi: "TÍCH ĐIỂM CHUNG 5 QUÁN",
    en: "UNIFIED 5-VENUE REWARDS",
    jp: "全5店舗共通ポイント",
  },
  cardGuestFallback: { vi: "Quý Khách Miya", en: "Miya Guest", jp: "Miya ゲスト様" },
  cardPhoneHint: {
    vi: "Đọc SĐT tại quầy",
    en: "Share phone at counter",
    jp: "店頭で電話番号をお伝えください",
  },
  cardPointsLabel: { vi: "ĐIỂM HIỆN CÓ", en: "AVAILABLE PTS", jp: "保有ポイント" },
  cardRateLabel: { vi: "QUY ĐỔI", en: "EARN RATE", jp: "付与率" },
  lookupEyebrow: {
    vi: "ポイント照会 • TRA CỨU THÀNH VIÊN",
    en: "ポイント照会 • MEMBER LOOKUP",
    jp: "ポイント照会 • 会員ステータス確認",
  },
  lookupTitle: {
    vi: "Kiểm Tra Điểm & Voucher Của Bạn",
    en: "Check Your Points & Vouchers",
    jp: "保有ポイント・特典を確認",
  },
  samplePhoneLabel: {
    vi: "Thử nhanh SĐT mẫu:",
    en: "Try sample phone:",
    jp: "サンプル番号で試す：",
  },
  phonePlaceholder: {
    vi: "Nhập số điện thoại bạn đã đăng ký với nhân viên quán...",
    en: "Enter the phone number registered with our staff...",
    jp: "店舗でご登録いただいた電話番号を入力...",
  },
  checking: { vi: "Đang tra cứu...", en: "Checking...", jp: "照会中..." },
  checkBtn: { vi: "Xem điểm", en: "Check Points", jp: "照会する" },
  notFoundBefore: {
    vi: "Chưa tìm thấy hồ sơ với số điện thoại",
    en: "No membership profile found for",
    jp: "該当する会員情報が見つかりませんでした：",
  },
  notFoundAfter: {
    vi: "Khi dùng bữa tại bất kỳ cơ sở nào của Miya Group, quý khách chỉ cần báo nhân viên tạo hồ sơ tích điểm miễn phí trong 5 giây.",
    en: "When dining at any Miya Group restaurant, simply ask our staff to register your phone number in 5 seconds.",
    jp: "Miya Group各店へご来店の際、スタッフにお声がけいただければ5秒で無料登録いたします。",
  },
  viewingProfileOf: {
    vi: "Đang xem hồ sơ của",
    en: "Viewing profile of",
    jp: "表示中の会員様：",
  },
  usablePtsShort: {
    vi: "điểm khả dụng",
    en: "available pts",
    jp: "利用可能ポイント",
  },
  reopenDialog: {
    vi: "Mở lại lộ trình & ưu đãi",
    en: "Reopen Journey & Rewards",
    jp: "ステージ・特典を再表示",
  },
  milestonesEyebrow: {
    vi: "達成特典 • LỘ TRÌNH THĂNG HẠNG",
    en: "達成特典 • REWARD MILESTONES",
    jp: "達成特典 • ランクアップロード",
  },
  milestonesTitle: {
    vi: "Các Mốc Điểm Thành Viên",
    en: "Membership Point Milestones",
    jp: "会員ポイントステージ",
  },
  reachedBadge: { vi: "達成 • Đã đạt", en: "達成 • Reached", jp: "達成済み" },
  nextTierBadge: { vi: "Mốc kế tiếp", en: "Next Milestone", jp: "次のステージ" },
  stationLabel: { vi: "Trạm", en: "Stage", jp: "ステージ" },
  vouchersEyebrow: {
    vi: "有効なクーポン • ƯU ĐÃI ĐANG MỞ",
    en: "有効なクーポン • ACTIVE OFFERS",
    jp: "有効なクーポン • 実施中の特典",
  },
  vouchersTitle: {
    vi: "Voucher Đang Trong Thời Hạn",
    en: "Currently Valid Vouchers",
    jp: "有効期限内のクーポン",
  },
  noVouchers: {
    vi: "Hiện chưa có voucher nào trong thời hạn áp dụng.",
    en: "There are currently no active vouchers.",
    jp: "現在、有効なクーポンはありません。",
  },
  milestoneChip: { vi: "Mốc", en: "Milestone", jp: "達成" },
  redeemChip: { vi: "Đổi", en: "Redeem", jp: "交換" },
  validUntilLabel: { vi: "HSD:", en: "Valid until:", jp: "有効期限：" },
  daysLeftSuffix: { vi: "ngày", en: "days left", jp: "日残り" },
  enoughPtsNow: { vi: "Đủ điểm dùng ngay", en: "Ready to redeem", jp: "今すぐ交換可能" },
  milestoneGift: { vi: "Quà mốc", en: "Milestone gift", jp: "達成特典" },
  staffFooterCta: {
    vi: "Bạn là Nhân viên hoặc Quản lý Miya Group? Đăng nhập tại đây",
    en: "Are you a Miya Group Staff or Manager? Sign in here",
    jp: "Miya Group スタッフ・管理者の方はこちらからログイン",
  },
  // Dialog
  thankYouEyebrow: {
    vi: "ありがとうございます • CẢM ƠN QUÝ KHÁCH",
    en: "ありがとうございます • THANK YOU",
    jp: "ありがとうございます • ご愛顧への感謝",
  },
  thankYouTitle: { vi: "Xin cảm ơn", en: "Thank you,", jp: "いつもありがとうございます、" },
  thankYouSub: {
    vi: "Cảm ơn bạn đã luôn tin yêu và đồng hành cùng hệ thống 5 nhà hàng Miya Group.",
    en: "Thank you for dining with and supporting all 5 Miya Group restaurants.",
    jp: "Miya Group全5店舗をご愛顧いただき誠にありがとうございます。",
  },
  newMemberRank: { vi: "Thành viên mới", en: "New Member", jp: "新規会員" },
  availablePoints: { vi: "Điểm hiện có", en: "Available", jp: "保有ポイント" },
  lifetimePoints: { vi: "Tổng tích lũy", en: "Lifetime", jp: "累計ポイント" },
  roadTitle: {
    vi: "Vị Trí Của Bạn Trên Con Đường Thăng Hạng",
    en: "Your Position on the Loyalty Journey",
    jp: "現在のランクアップ位置",
  },
  allMilestonesReached: {
    vi: "Bạn đã chinh phục tất cả các mốc!",
    en: "You have unlocked every milestone!",
    jp: "すべてのステージを達成されました！",
  },
  youAreHere: { vi: "BẠN ĐANG Ở ĐÂY", en: "YOU ARE HERE", jp: "現在地" },
  startNode: { vi: "Khởi hành", en: "Start", jp: "スタート" },
  journeyProgress: { vi: "Tiến độ hành trình", en: "Journey Progress", jp: "達成進捗" },
  yourUnlockedVouchers: {
    vi: "Voucher mốc hiện có của bạn",
    en: "Your Unlocked Milestone Vouchers",
    jp: "獲得済みの達成特典クーポン",
  },
  noUnlockedYet: {
    vi: "Bạn chưa có voucher mốc nào chưa dùng. Bạn vẫn có thể dùng số điểm hiện có để nhờ nhân viên đổi & áp dụng trực tiếp ưu đãi tại bàn!",
    en: "You have no unused milestone vouchers yet. You can still use your available points to ask staff for instant in-table redemption!",
    jp: "未使用の達成特典はまだありません。保有ポイントを使って、お席でスタッフに直接特典交換をご依頼いただけます。",
  },
  readyToUse: { vi: "Sẵn sàng dùng", en: "Ready to use", jp: "利用可能" },
  freeToUse: { vi: "Miễn phí khi dùng", en: "Complimentary", jp: "ポイント消費なし" },
  counterNote: {
    vi: "* Để tích điểm hoặc sử dụng voucher, quý khách chỉ cần đọc SĐT cho nhân viên tại quầy.",
    en: "* To earn points or redeem vouchers, simply share your phone number with our staff.",
    jp: "※ ポイント加算・特典利用の際は、スタッフまでお電話番号をお伝えください。",
  },
  closeBtn: { vi: "Đóng", en: "Close", jp: "閉じる" },
};

function formatDateByLocale(iso: string, locale: Locale): string {
  try {
    const loc = locale === "jp" ? "ja-JP" : locale === "en" ? "en-GB" : "vi-VN";
    return new Date(iso).toLocaleDateString(loc, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

function getDaysRemaining(iso: string): number {
  const diff = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / 86400_000));
}

export default function MembershipPage() {
  const { locale } = useLanguage();
  const [catalog, setCatalog] = useState<LoyaltyCatalog | null>(null);
  const [loading, setLoading] = useState(true);

  const [phoneInput, setPhoneInput] = useState("");
  const [searching, setSearching] = useState(false);
  const [member, setMember] = useState<MemberRecord | null>(null);
  const [notFoundPhone, setNotFoundPhone] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [welcomeKey, setWelcomeKey] = useState(0);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const milestoneTrackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateMilestoneScrollState = useCallback(() => {
    const el = milestoneTrackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const scrollMilestones = useCallback((dir: "left" | "right") => {
    const el = milestoneTrackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.65));
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!dialogOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDialogOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dialogOpen]);

  useEffect(() => {
    getLoyaltyCatalog()
      .then((data) => setCatalog(data))
      .finally(() => setLoading(false));
  }, []);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneInput.trim()) return;
    setSearching(true);
    setNotFoundPhone(null);
    try {
      const found = await lookupMemberByPhone(phoneInput);
      setMember(found);
      if (found) {
        setWelcomeKey((k) => k + 1);
        setDialogOpen(true);
      } else {
        setNotFoundPhone(phoneInput.trim());
      }
    } finally {
      setSearching(false);
    }
  };

  const handleQuickLookup = async (samplePhone: string) => {
    setPhoneInput(samplePhone);
    setSearching(true);
    setNotFoundPhone(null);
    try {
      const found = await lookupMemberByPhone(samplePhone);
      setMember(found);
      if (found) {
        setWelcomeKey((k) => k + 1);
        setDialogOpen(true);
      } else {
        setNotFoundPhone(samplePhone);
      }
    } finally {
      setSearching(false);
    }
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ rx: -y * 8, ry: x * 10 });
  };

  const resetCardTilt = () => setCardTilt({ rx: 0, ry: 0 });

  const activeMilestones = (catalog?.milestones || []).filter((m) => m.isActive);

  useEffect(() => {
    updateMilestoneScrollState();
    const onResize = () => updateMilestoneScrollState();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeMilestones.length, loading, updateMilestoneScrollState]);

  const validVouchers = (catalog?.vouchers || []).filter((v) =>
    isVoucherCurrentlyValid(v)
  );
  const vndPerPoint = catalog?.settings.vndPerPoint ?? 10000;

  const availableMemberVouchers = (member?.memberVouchers || []).filter(
    (mv) => mv.status === "available" && (!mv.voucher || isVoucherCurrentlyValid(mv.voucher))
  );

  const nextMilestone = member
    ? activeMilestones.find((m) => m.pointsRequired > member.lifetimePoints) || null
    : null;

  const currentRankIndex = member
    ? activeMilestones.reduce(
        (acc, ms, idx) => (member.lifetimePoints >= ms.pointsRequired ? idx : acc),
        -1
      )
    : -1;
  const currentRank = currentRankIndex >= 0 ? activeMilestones[currentRankIndex] : null;
  const currentRankTitle = currentRank
    ? getMilestoneLocalized(currentRank, locale).title
    : t(COPY.newMemberRank, locale);
  const nextMilestoneTitle = nextMilestone
    ? getMilestoneLocalized(nextMilestone, locale).title
    : "";

  // Piecewise-linear exact position along the milestone road: [0, m1, m2, ..., mN]
  const roadPercent = (() => {
    if (!member || activeMilestones.length === 0) return 0;
    const pts = member.lifetimePoints;
    const stops = [0, ...activeMilestones.map((m) => m.pointsRequired)];
    const segments = stops.length - 1;
    if (pts >= stops[segments]) return 100;
    for (let i = 0; i < segments; i++) {
      if (pts <= stops[i + 1]) {
        const segLen = Math.max(1, stops[i + 1] - stops[i]);
        const frac = Math.max(0, Math.min(1, (pts - stops[i]) / segLen));
        return ((i + frac) / segments) * 100;
      }
    }
    return 0;
  })();

  const ptUnit = t(COPY.pointUnit, locale);

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* =====================================================================
          1. JAPANESE EDITORIAL HERO — Dark Sumi Lacquer × Seigaiha × Gold Foil
         ===================================================================== */}
      <section className="relative overflow-hidden jp-seigaiha-dark text-[#F4EFE6] pt-12 pb-14 lg:pt-16 lg:pb-20 border-b border-[#B08D57]/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#c41e2a]/20 blur-[110px]"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute right-0 top-6 w-80 h-44 opacity-30 animate-jp-petal"
          viewBox="0 0 320 180"
          fill="none"
        >
          <path
            d="M320 20 C260 32, 215 62, 160 80 C120 93, 85 96, 48 82"
            stroke="#B08D57"
            strokeWidth="1.5"
          />
          <circle cx="242" cy="40" r="6" fill="#c41e2a" opacity="0.85" />
          <circle cx="196" cy="64" r="4.5" fill="#E5C687" opacity="0.7" />
          <circle cx="152" cy="82" r="7" fill="#c41e2a" opacity="0.8" />
          <circle cx="106" cy="90" r="4" fill="#fca5a5" opacity="0.6" />
          <circle cx="278" cy="30" r="3.5" fill="#E5C687" opacity="0.65" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none hidden xl:flex flex-col items-center gap-2 font-jp text-5xl text-[#B08D57]/[0.07] absolute left-6 top-10 leading-none"
        >
          <span>宮</span>
          <span>会</span>
          <span>員</span>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5 animate-jp-fade-up">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-semibold tracking-[0.24em] uppercase bg-[#c41e2a]/90 text-white rounded-sm">
                  <Award className="w-3.5 h-3.5" />
                  <span>{t(COPY.badge, locale)}</span>
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.06em] text-white leading-[1.08]">
                {t(COPY.heroTitlePrefix, locale)}{" "}
                <span className="text-[#E5C687]">MIYA GROUP</span>
              </h1>

              <div className="vermilion-rule max-w-[200px]" />

              <p className="text-sm sm:text-base text-[#D6D0C6] leading-relaxed max-w-2xl">
                {t(COPY.heroDescBefore, locale)}{" "}
                <span className="text-[#E5C687] font-medium">
                  {locale === "jp" ? "おもてなし" : "Omotenashi"}
                </span>{" "}
                {t(COPY.heroDescMid, locale)}{" "}
                <strong className="text-white">
                  {vndPerPoint.toLocaleString("vi-VN")}
                  {locale === "jp" ? "ドン" : locale === "en" ? " VND" : "đ"} = 1 {ptUnit}
                </strong>
                {t(COPY.heroDescAfter, locale)}
              </p>

              {/* 5 Participating Venues */}
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B08D57] mr-1">
                  <Store className="w-3.5 h-3.5" />
                  {t(COPY.venuesLabel, locale)}
                </span>
                {RESTAURANTS.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/restaurants/${r.slug}`}
                    className="px-2.5 py-1 text-[11px] bg-white/[0.06] hover:bg-[#c41e2a] border border-white/15 hover:border-[#c41e2a] text-[#F4EFE6] rounded-sm transition-all duration-300"
                  >
                    {r.shortName}
                  </Link>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#member-lookup"
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#c41e2a] hover:bg-[#e12635] text-white rounded-sm shadow-[0_8px_24px_rgba(196,30,42,0.4)] transition-all hover:-translate-y-0.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>{t(COPY.lookupCta, locale)}</span>
                </a>
                <Link
                  href="/membership/staff"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.16em] uppercase border border-[#B08D57]/50 hover:border-[#E5C687] bg-black/40 hover:bg-black/70 text-[#E5C687] rounded-sm transition-all"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{t(COPY.staffPortal, locale)}</span>
                </Link>
              </div>
            </div>

            {/* Right: 3D Interactive Luxury Japanese Lacquer Member Card */}
            <div
              className="lg:col-span-5 flex justify-center animate-jp-fade-up"
              style={{ animationDelay: "120ms" }}
            >
              <div
                onMouseMove={handleCardMouseMove}
                onMouseLeave={resetCardTilt}
                style={{
                  transform: `perspective(1000px) rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                  transition: "transform 220ms ease-out",
                }}
                className="relative w-full max-w-[420px] aspect-[1.6/1] rounded-md overflow-hidden border border-[#B08D57]/60 bg-gradient-to-br from-[#1b1918] via-[#101012] to-[#241315] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.7)] flex flex-col justify-between select-none"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-[#E5C687]/18 to-transparent animate-jp-shimmer"
                />
                <div className="pointer-events-none absolute inset-2.5 border border-[#B08D57]/25 rounded-sm" />

                <div className="relative z-10 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full border border-[#c41e2a] bg-black/70 flex items-center justify-center shadow-[0_0_16px_rgba(196,30,42,0.4)]">
                      <span className="font-jp text-lg font-bold text-[#e12635]">宮</span>
                    </div>
                    <div>
                      <div className="font-editorial text-lg font-semibold tracking-[0.2em] text-white leading-none">
                        MIYA GROUP
                      </div>
                      <div className="text-[10px] tracking-[0.24em] text-[#B08D57] uppercase mt-1">
                        OMOTENASHI MEMBER • 会員証
                      </div>
                    </div>
                  </div>
                  <div className="jp-hanko w-8 h-8 rounded-[2px] flex items-center justify-center font-jp text-xs font-bold rotate-[-6deg] bg-[#1a1112]/80">
                    宮印
                  </div>
                </div>

                <div className="relative z-10 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                      {member ? t(COPY.cardMemberLabel, locale) : t(COPY.cardSharedLabel, locale)}
                    </div>
                    <div className="font-editorial text-2xl font-semibold text-white mt-0.5 truncate max-w-[210px]">
                      {member ? member.fullName : t(COPY.cardGuestFallback, locale)}
                    </div>
                    <div className="text-xs tracking-[0.16em] text-[#E5C687] mt-0.5">
                      {member ? member.phone : t(COPY.cardPhoneHint, locale)}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                      {member ? t(COPY.cardPointsLabel, locale) : t(COPY.cardRateLabel, locale)}
                    </div>
                    <div className="font-editorial text-3xl font-semibold text-[#E5C687] tabular-nums leading-none mt-1">
                      {member ? member.points.toLocaleString("vi-VN") : "10K = 1"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. PHONE LOOKUP SECTION — Warm Washi Paper
         ===================================================================== */}
      <section
        id="member-lookup"
        className="jp-seigaiha-light text-[#1A1918] py-12 lg:py-16 border-b border-[#1A1918]/10 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-[#FAF6EE]/95 backdrop-blur-sm border border-[#B08D57]/40 p-6 sm:p-9 shadow-[0_18px_45px_rgba(26,25,24,0.08)] rounded-sm">
            <span className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#A61C24]/60" />
            <span className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#A61C24]/60" />
            <span className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#A61C24]/60" />
            <span className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#A61C24]/60" />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
              <div>
                <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A61C24]">
                  {t(COPY.lookupEyebrow, locale)}
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A1918] mt-1">
                  {t(COPY.lookupTitle, locale)}
                </h2>
              </div>
              <div className="text-xs text-[#5A5650]">
                {t(COPY.samplePhoneLabel, locale)}{" "}
                <button
                  type="button"
                  onClick={() => handleQuickLookup("0909123456")}
                  className="font-semibold text-[#A61C24] hover:underline cursor-pointer"
                >
                  0909123456
                </button>
                {" · "}
                <button
                  type="button"
                  onClick={() => handleQuickLookup("0912345678")}
                  className="font-semibold text-[#A61C24] hover:underline cursor-pointer"
                >
                  0912345678
                </button>
              </div>
            </div>

            <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#A61C24]/70 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder={t(COPY.phonePlaceholder, locale)}
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-white border border-[#1A1918]/20 focus:border-[#c41e2a] focus:ring-2 focus:ring-[#c41e2a]/15 focus:outline-none rounded-sm transition-all"
                />
              </div>
              <button
                type="submit"
                disabled={searching}
                className="px-7 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {searching ? t(COPY.checking, locale) : t(COPY.checkBtn, locale)}
              </button>
            </form>

            {notFoundPhone && (
              <div className="mt-5 p-4 bg-amber-50 border border-amber-300/80 text-amber-950 text-xs flex items-start gap-2.5 rounded-sm animate-jp-fade-up">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                <span>
                  {t(COPY.notFoundBefore, locale)} <strong>{notFoundPhone}</strong>.{" "}
                  {t(COPY.notFoundAfter, locale)}
                </span>
              </div>
            )}

            {member && !dialogOpen && (
              <div className="mt-4 pt-4 border-t border-[#1A1918]/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-[#5A5650]">
                  {t(COPY.viewingProfileOf, locale)}{" "}
                  <strong className="text-[#1A1918]">{member.fullName}</strong> (
                  <strong className="text-[#A61C24]">
                    {member.points.toLocaleString("vi-VN")} {t(COPY.usablePtsShort, locale)}
                  </strong>
                  )
                </span>
                <button
                  type="button"
                  onClick={() => setDialogOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-semibold tracking-[0.14em] uppercase bg-[#111113] hover:bg-[#c41e2a] text-[#F4EFE6] rounded-sm transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#E5C687]" />
                  <span>{t(COPY.reopenDialog, locale)}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. JAPANESE MILESTONE CARDS (Single-row horizontal scroll + arrows)
         ===================================================================== */}
      <section
        id="milestone-journey"
        className="surface-washi-deep text-[#1A1918] py-16 lg:py-20 border-b border-[#1A1918]/10 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A61C24]">
              {t(COPY.milestonesEyebrow, locale)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1A1918]">
              {t(COPY.milestonesTitle, locale)}
            </h2>
            <div className="crimson-rule max-w-[140px] mx-auto pt-1" />
          </div>

          {loading ? (
            <div className="flex flex-nowrap gap-5 overflow-hidden">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-48 w-[275px] lg:w-[calc((100%-60px)/4)] shrink-0 bg-[#FAF6EE] border border-[#1A1918]/10 rounded-sm animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="relative">
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => scrollMilestones("left")}
                  aria-label="Scroll left"
                  className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#111113]/90 hover:bg-[#c41e2a] text-[#F4EFE6] border border-[#B08D57]/60 shadow-lg flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div
                ref={milestoneTrackRef}
                onScroll={updateMilestoneScrollState}
                className="flex flex-nowrap gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar py-2 px-0.5"
              >
                {activeMilestones.map((ms, idx) => {
                  const reached = member ? member.lifetimePoints >= ms.pointsRequired : false;
                  const isNext = nextMilestone?.id === ms.id;
                  const kanji = MILESTONE_KANJI[idx % MILESTONE_KANJI.length];
                  const localized = getMilestoneLocalized(ms, locale);

                  return (
                    <div
                      key={ms.id}
                      style={{ animationDelay: `${idx * 90}ms` }}
                      className={`group relative w-[275px] sm:w-[290px] lg:w-[calc((100%-60px)/4)] shrink-0 snap-start p-6 rounded-sm border flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl animate-jp-fade-up ${
                        reached
                          ? "bg-gradient-to-b from-[#171619] to-[#231416] text-[#F4EFE6] border-[#B08D57] shadow-lg"
                          : isNext
                          ? "bg-[#FAF6EE] text-[#1A1918] border-[#c41e2a] ring-2 ring-[#c41e2a]/15 shadow-md"
                          : "bg-[#FAF6EE] text-[#1A1918] border-[#1A1918]/12 hover:border-[#c41e2a]/60"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-full flex items-center justify-center font-jp text-lg font-bold border-2 transition-transform duration-300 group-hover:scale-110 ${
                            reached
                              ? "bg-[#c41e2a] border-[#E5C687] text-white shadow-[0_0_20px_rgba(196,30,42,0.5)]"
                              : isNext
                              ? "bg-white border-[#c41e2a] text-[#c41e2a]"
                              : "bg-white border-[#B08D57]/70 text-[#A61C24]"
                          }`}
                        >
                          {kanji}
                        </div>

                        {reached ? (
                          <span className="jp-hanko px-2 py-0.5 text-[10px] font-jp font-bold tracking-wider uppercase bg-[#c41e2a]/15 text-[#fca5a5] border-[#e12635] rotate-[-4deg]">
                            {t(COPY.reachedBadge, locale)}
                          </span>
                        ) : isNext ? (
                          <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-white bg-[#c41e2a] px-2.5 py-1 rounded-sm">
                            {t(COPY.nextTierBadge, locale)}
                          </span>
                        ) : (
                          <span className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#A61C24] bg-red-50 px-2.5 py-1 rounded-sm border border-red-200/80">
                            {ms.pointsRequired.toLocaleString("vi-VN")} {ptUnit}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-editorial text-2xl font-semibold leading-snug">
                          {localized.title}
                        </h3>
                        <p
                          className={`text-xs leading-relaxed ${
                            reached ? "text-neutral-300" : "text-[#5A5650]"
                          }`}
                        >
                          {localized.description}
                        </p>
                      </div>

                      <div
                        className={`pt-3 border-t text-[11px] flex items-center justify-between ${
                          reached
                            ? "border-white/10 text-[#E5C687]"
                            : "border-[#1A1918]/10 text-[#5A5650]"
                        }`}
                      >
                        <span>
                          {t(COPY.stationLabel, locale)} {idx + 1}
                        </span>
                        <span className="font-semibold tabular-nums">
                          {ms.pointsRequired.toLocaleString("vi-VN")} PTS
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => scrollMilestones("right")}
                  aria-label="Scroll right"
                  className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#111113]/90 hover:bg-[#c41e2a] text-[#F4EFE6] border border-[#B08D57]/60 shadow-lg flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          4. JAPANESE TICKET VOUCHERS (With Artwork Photo & VI/EN/JP)
         ===================================================================== */}
      <section className="jp-seigaiha-light text-[#1A1918] py-16 lg:py-22 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <div className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A61C24]">
              {t(COPY.vouchersEyebrow, locale)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#1A1918]">
              {t(COPY.vouchersTitle, locale)}
            </h2>
            <div className="crimson-rule max-w-[140px] mx-auto pt-1" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-52 bg-[#FAF6EE] border border-[#1A1918]/10 rounded-sm animate-pulse"
                />
              ))}
            </div>
          ) : validVouchers.length === 0 ? (
            <div className="p-8 bg-[#FAF6EE] border border-[#1A1918]/12 text-center text-sm text-[#5A5650]">
              {t(COPY.noVouchers, locale)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {validVouchers.map((v, idx) => {
                const daysLeft = getDaysRemaining(v.validUntil);
                const isMilestone = v.type === "milestone";
                const canAfford = member ? member.points >= v.pointsCost : false;
                const voucherImg = getVoucherImageDisplay(v);
                const localized = getVoucherLocalized(v, locale);

                return (
                  <div
                    key={v.id}
                    style={{ animationDelay: `${idx * 80}ms` }}
                    className="group relative bg-[#FAF6EE] border border-[#B08D57]/45 hover:border-[#c41e2a] rounded-sm overflow-hidden shadow-sm hover:shadow-[0_20px_45px_rgba(196,30,42,0.14)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between animate-jp-fade-up"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141417]">
                      <img
                        src={voucherImg.src}
                        alt={localized.title}
                        style={{ objectPosition: voucherImg.objectPosition }}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111113]/80 via-[#111113]/20 to-[#111113]/35" />

                      <div
                        className={`absolute top-0 inset-x-0 h-1 ${
                          isMilestone
                            ? "bg-gradient-to-r from-[#B08D57] via-[#E5C687] to-[#B08D57]"
                            : "bg-gradient-to-r from-[#8C151C] via-[#c41e2a] to-[#B08D57]"
                        }`}
                      />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 bg-black/75 backdrop-blur-sm border border-[#B08D57]/50 text-[#F4EFE6] rounded-sm">
                          <Gift className="w-3 h-3 text-[#E5C687]" />
                          {v.code}
                        </span>

                        <span
                          className={`text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-sm backdrop-blur-sm ${
                            isMilestone
                              ? "bg-[#B08D57]/95 text-[#111113]"
                              : "bg-[#c41e2a]/95 text-white"
                          }`}
                        >
                          {isMilestone
                            ? `${t(COPY.milestoneChip, locale)} ${v.milestonePoints} ${ptUnit}`
                            : `${t(COPY.redeemChip, locale)} ${v.pointsCost} ${ptUnit}`}
                        </span>
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute bottom-2.5 right-3 font-jp text-2xl font-bold text-[#E5C687]/80 drop-shadow"
                      >
                        {isMilestone ? "祝" : "優"}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 space-y-2.5 flex-1 relative z-10">
                      <h3 className="font-editorial text-2xl font-semibold text-[#1A1918] group-hover:text-[#A61C24] transition-colors leading-snug">
                        {localized.title}
                      </h3>

                      <p className="text-xs text-[#5A5650] leading-relaxed">
                        {localized.description}
                      </p>
                    </div>

                    <div className="relative flex items-center px-4">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#f6f2eb] border border-[#B08D57]/45 -ml-5.5 shrink-0" />
                      <div className="flex-1 border-t border-dashed border-[#B08D57]/50 mx-2" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#f6f2eb] border border-[#B08D57]/45 -mr-5.5 shrink-0" />
                    </div>

                    <div className="px-5 sm:px-6 py-3.5 flex items-center justify-between gap-2 text-[11px] bg-white/60">
                      <span className="inline-flex items-center gap-1.5 text-[#5A5650]">
                        <Clock className="w-3.5 h-3.5 text-[#A61C24]" />
                        <span>
                          {t(COPY.validUntilLabel, locale)}{" "}
                          <strong className="text-[#1A1918]">
                            {formatDateByLocale(v.validUntil, locale)}
                          </strong>
                          {daysLeft <= 30 && (
                            <span className="ml-1 text-[#c41e2a] font-semibold">
                              ({daysLeft} {t(COPY.daysLeftSuffix, locale)})
                            </span>
                          )}
                        </span>
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 font-semibold ${
                          canAfford ? "text-emerald-700" : "text-[#A61C24]"
                        }`}
                      >
                        <Sparkles className="w-3 h-3" />
                        {canAfford
                          ? t(COPY.enoughPtsNow, locale)
                          : v.pointsCost > 0
                          ? `-${v.pointsCost} ${ptUnit}`
                          : t(COPY.milestoneGift, locale)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-12 text-center">
            <Link
              href="/membership/staff"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#5A5650] hover:text-[#A61C24] transition-colors"
            >
              <span>{t(COPY.staffFooterCta, locale)}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Fast 800ms–1s Sakura & Festive Firework Burst on Phone Lookup */}
      <SakuraConfettiBurst triggerKey={welcomeKey} />

      {/* =====================================================================
          5. MEMBER LOOKUP RESULT DIALOG — Name + Journey Road + Thank You Effect
         ===================================================================== */}
      {dialogOpen && member && (
        <div
          onClick={() => setDialogOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <div
            key={welcomeKey}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-sm border border-[#B08D57]/70 bg-[#FAF6EE] text-[#1A1918] shadow-[0_28px_80px_rgba(0,0,0,0.65)] animate-jp-thankyou"
          >
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-[#c41e2a] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative overflow-hidden jp-seigaiha-dark text-[#F4EFE6] p-6 sm:p-8 border-b border-[#B08D57]/40">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {[
                  { left: "6%", delay: "0s", size: 13 },
                  { left: "20%", delay: "0.7s", size: 10 },
                  { left: "38%", delay: "1.4s", size: 12 },
                  { left: "58%", delay: "0.3s", size: 11 },
                  { left: "76%", delay: "1.1s", size: 14 },
                  { left: "90%", delay: "1.8s", size: 9 },
                ].map((p, idx) => (
                  <svg
                    key={idx}
                    style={{
                      left: p.left,
                      top: "-14px",
                      width: `${p.size}px`,
                      height: `${p.size}px`,
                      animationDelay: p.delay,
                    }}
                    className="absolute animate-jp-sakura"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 2C9 6 5 9 6 14C7 18 10 21 12 22C14 21 17 18 18 14C19 9 15 6 12 2Z"
                      fill={idx % 2 === 0 ? "#fda4af" : "#E5C687"}
                      opacity="0.85"
                    />
                  </svg>
                ))}
                <div className="absolute inset-y-0 -left-1/3 w-1/2 bg-gradient-to-r from-transparent via-[#E5C687]/14 to-transparent animate-jp-shimmer" />
              </div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 pr-8">
                <div className="flex items-start gap-4">
                  <div className="jp-hanko shrink-0 w-14 h-14 rounded-[3px] bg-[#c41e2a]/20 border-[#e12635] text-[#fca5a5] flex items-center justify-center font-jp text-lg font-bold rotate-[-5deg] shadow-[0_0_24px_rgba(196,30,42,0.5)]">
                    感謝
                  </div>
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E5C687]">
                      <Heart className="w-3.5 h-3.5 text-[#e12635] fill-[#e12635]" />
                      <span>{t(COPY.thankYouEyebrow, locale)}</span>
                    </div>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-semibold text-white leading-tight">
                      {t(COPY.thankYouTitle, locale)}{" "}
                      <span className="text-[#E5C687]">
                        {member.fullName}
                        {locale === "jp" ? "様" : "!"}
                      </span>
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed">
                      {t(COPY.thankYouSub, locale)}
                      <span className="ml-1.5 text-[#E5C687] font-medium">
                        ({member.phone} • {currentRankTitle})
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 bg-black/45 border border-[#B08D57]/40 rounded-sm px-5 py-3 shrink-0 self-start md:self-center">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#B08D57]">
                      {t(COPY.availablePoints, locale)}
                    </div>
                    <div className="font-editorial text-3xl font-semibold text-[#E5C687] tabular-nums leading-none mt-1">
                      {member.points.toLocaleString("vi-VN")}
                    </div>
                  </div>
                  <div className="border-l border-white/15 pl-5">
                    <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                      {t(COPY.lifetimePoints, locale)}
                    </div>
                    <div className="font-editorial text-2xl font-semibold text-white tabular-nums leading-none mt-1">
                      {member.lifetimePoints.toLocaleString("vi-VN")}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold tracking-[0.2em] uppercase text-[#A61C24] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    <span>{t(COPY.roadTitle, locale)}</span>
                  </div>
                  <span className="text-xs text-[#5A5650]">
                    {nextMilestone ? (
                      locale === "jp" ? (
                        <>
                          <strong>{nextMilestoneTitle}</strong> まであと{" "}
                          <strong className="text-[#A61C24]">
                            {Math.max(0, nextMilestone.pointsRequired - member.lifetimePoints)}{" "}
                            {ptUnit}
                          </strong>
                        </>
                      ) : locale === "en" ? (
                        <>
                          <strong className="text-[#A61C24]">
                            {Math.max(0, nextMilestone.pointsRequired - member.lifetimePoints)}{" "}
                            {ptUnit}
                          </strong>{" "}
                          away from <strong>{nextMilestoneTitle}</strong>
                        </>
                      ) : (
                        <>
                          Còn{" "}
                          <strong className="text-[#A61C24]">
                            {Math.max(0, nextMilestone.pointsRequired - member.lifetimePoints)}{" "}
                            {ptUnit}
                          </strong>{" "}
                          tới <strong>{nextMilestoneTitle}</strong>
                        </>
                      )
                    ) : (
                      <strong className="text-emerald-700">
                        {t(COPY.allMilestonesReached, locale)}
                      </strong>
                    )}
                  </span>
                </div>

                {/* Horizontal Road (sm+) */}
                <div className="hidden sm:block bg-white border border-[#B08D57]/40 rounded-sm px-8 pt-20 pb-8 shadow-inner">
                  <div className="relative mx-4">
                    <div className="h-3 w-full rounded-full bg-[#E3DACB] border border-[#1A1918]/10 relative">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#8C151C] via-[#c41e2a] to-[#B08D57] transition-all duration-1000 ease-out relative"
                        style={{ width: `${roadPercent}%` }}
                      >
                        {roadPercent > 0 && (
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#E5C687] shadow-[0_0_12px_#e12635]" />
                        )}
                      </div>
                    </div>

                    <div
                      className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-30 transition-all duration-1000 ease-out"
                      style={{ left: `${roadPercent}%` }}
                    >
                      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#111113] text-[#F4EFE6] border border-[#E5C687] px-3 py-1.5 rounded-sm shadow-lg text-center">
                        <div className="flex items-center justify-center gap-1 text-[10px] font-bold tracking-[0.14em] uppercase text-[#E5C687]">
                          <MapPin className="w-3 h-3 text-[#e12635]" />
                          <span>{t(COPY.youAreHere, locale)}</span>
                        </div>
                        <div className="text-xs font-semibold text-white tabular-nums">
                          {member.lifetimePoints.toLocaleString("vi-VN")} {ptUnit}
                        </div>
                        <div className="w-2.5 h-2.5 bg-[#111113] border-r border-b border-[#E5C687] rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
                      </div>
                      <div className="relative flex items-center justify-center">
                        <span className="absolute w-7 h-7 rounded-full bg-[#c41e2a]/50 animate-jp-beacon" />
                        <span className="relative w-5 h-5 rounded-full bg-[#c41e2a] border-2 border-[#FFF8EC] shadow-md" />
                      </div>
                    </div>

                    <div className="relative">
                      <div
                        className="absolute -top-6 -translate-x-1/2 flex flex-col items-center z-20"
                        style={{ left: "0%" }}
                      >
                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-jp text-sm font-bold border-2 bg-[#1A1918] border-[#B08D57] text-[#E5C687] shadow-sm">
                          始
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#5A5650] mt-2 whitespace-nowrap">
                          {t(COPY.startNode, locale)}
                        </span>
                        <span className="text-[11px] font-bold text-[#1A1918]">0</span>
                      </div>

                      {activeMilestones.map((ms, idx) => {
                        const pos = ((idx + 1) / activeMilestones.length) * 100;
                        const reached = member.lifetimePoints >= ms.pointsRequired;
                        const isNext = nextMilestone?.id === ms.id;
                        const kanji = MILESTONE_KANJI[idx % MILESTONE_KANJI.length];
                        const localized = getMilestoneLocalized(ms, locale);
                        return (
                          <div
                            key={ms.id}
                            className="absolute -top-6 -translate-x-1/2 flex flex-col items-center z-20"
                            style={{ left: `${pos}%` }}
                          >
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center font-jp text-sm font-bold border-2 ${
                                reached
                                  ? "bg-[#c41e2a] border-[#E5C687] text-white shadow-[0_0_16px_rgba(196,30,42,0.5)]"
                                  : isNext
                                  ? "bg-white border-[#c41e2a] text-[#c41e2a] ring-4 ring-[#c41e2a]/15"
                                  : "bg-white border-[#1A1918]/25 text-[#5A5650]"
                              }`}
                            >
                              {kanji}
                            </div>
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-wider mt-2 whitespace-nowrap ${
                                reached ? "text-[#A61C24]" : "text-[#5A5650]"
                              }`}
                            >
                              {localized.title}
                            </span>
                            <span className="text-[11px] font-bold text-[#1A1918] tabular-nums">
                              {ms.pointsRequired.toLocaleString("vi-VN")}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="h-14" />
                  </div>
                </div>

                {/* Compact Mobile Road */}
                <div className="sm:hidden bg-white border border-[#B08D57]/40 rounded-sm p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#A61C24]">{t(COPY.journeyProgress, locale)}</span>
                    <span>{Math.round(roadPercent)}%</span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#E3DACB] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#8C151C] via-[#c41e2a] to-[#B08D57]"
                      style={{ width: `${roadPercent}%` }}
                    />
                  </div>
                  <div className="space-y-2 pt-1">
                    {activeMilestones.map((ms, idx) => {
                      const reached = member.lifetimePoints >= ms.pointsRequired;
                      const isNext = nextMilestone?.id === ms.id;
                      const localized = getMilestoneLocalized(ms, locale);
                      return (
                        <div
                          key={ms.id}
                          className={`flex items-center justify-between text-xs px-3 py-2 rounded-sm border ${
                            reached
                              ? "bg-[#171619] text-white border-[#B08D57]"
                              : isNext
                              ? "bg-red-50 text-[#1A1918] border-[#c41e2a]"
                              : "bg-[#FAF6EE] text-[#5A5650] border-neutral-200"
                          }`}
                        >
                          <span className="font-semibold">
                            {MILESTONE_KANJI[idx % MILESTONE_KANJI.length]} • {localized.title}
                          </span>
                          <span className="tabular-nums font-bold">
                            {reached ? t(COPY.reachedBadge, locale) : `${ms.pointsRequired}`}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Member's Unlocked Vouchers */}
              <div className="space-y-2.5">
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#A61C24] flex items-center gap-1.5">
                  <Ticket className="w-4 h-4" />
                  <span>
                    {t(COPY.yourUnlockedVouchers, locale)} ({availableMemberVouchers.length})
                  </span>
                </div>
                {availableMemberVouchers.length === 0 ? (
                  <p className="text-xs text-[#5A5650] bg-white/80 border border-dashed border-[#1A1918]/20 p-3.5 rounded-sm">
                    {t(COPY.noUnlockedYet, locale)}
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {availableMemberVouchers.map((mv) => {
                      const localizedV = mv.voucher
                        ? getVoucherLocalized(mv.voucher, locale)
                        : null;
                      return (
                        <div
                          key={mv.id}
                          className="p-3.5 bg-white border border-[#B08D57]/50 border-l-4 border-l-[#c41e2a] rounded-sm"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-red-50 text-[#c41e2a]">
                              {mv.voucher?.code || "VOUCHER"}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {t(COPY.readyToUse, locale)}
                            </span>
                          </div>
                          <div className="font-editorial text-lg font-semibold text-[#1A1918] mt-1">
                            {localizedV?.title || mv.voucher?.title}
                          </div>
                          {mv.voucher && (
                            <div className="text-[11px] text-[#5A5650] mt-1 flex items-center justify-between">
                              <span>
                                {mv.voucher.pointsCost > 0
                                  ? `-${mv.voucher.pointsCost} ${ptUnit}`
                                  : t(COPY.freeToUse, locale)}
                              </span>
                              <span>
                                {t(COPY.validUntilLabel, locale)}{" "}
                                {formatDateByLocale(mv.voucher.validUntil, locale)}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[#1A1918]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-[#5A5650] italic">
                  {t(COPY.counterNote, locale)}
                </p>
                <button
                  type="button"
                  onClick={() => setDialogOpen(false)}
                  className="px-6 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#111113] hover:bg-[#c41e2a] text-white rounded-sm transition-colors cursor-pointer shrink-0"
                >
                  {t(COPY.closeBtn, locale)}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
