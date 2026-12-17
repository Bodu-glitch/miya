"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import {
  Shield,
  LogOut,
  UserPlus,
  Search,
  PlusCircle,
  Zap,
  CheckCircle2,
  Settings,
  Gift,
  Award,
  Trash2,
  Edit3,
  ArrowLeft,
  History,
  AlertCircle,
  X,
} from "lucide-react";
import {
  signInStaff,
  signOutStaff,
  getCurrentStaffSession,
  getLoyaltyCatalog,
  listAllMembers,
  listRecentTransactions,
  createMember,
  addPointsFromBill,
  useUnlockedMemberVoucher,
  instantRedeemAndUseVoucher,
  updateVndPerPoint,
  saveMilestone,
  deleteMilestone,
  saveVoucher,
  deleteVoucher,
  isVoucherCurrentlyValid,
  getVoucherImageDisplay,
  DEMO_ACCOUNTS,
  type StaffSession,
  type LoyaltyCatalog,
  type MemberRecord,
  type PointTransaction,
  type PointMilestone,
  type Voucher,
} from "@/lib/loyaltyStore";
import { isSupabaseConfigured } from "@/lib/supabaseClient";
import { RESTAURANTS } from "@/data/restaurants";
import {
  MilestoneFormBody,
  VoucherFormBody,
  ManagerEditDialog,
  createEmptyMilestoneDraft,
  milestoneToDraft,
  createEmptyVoucherDraft,
  voucherToDraft,
  type MilestoneDraft,
  type VoucherDraft,
} from "@/components/ManagerLoyaltyForms";

function formatVndInput(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  return Number(digits).toLocaleString("en-US");
}

function parseVndInput(raw: string): number {
  const digits = raw.replace(/[^\d]/g, "");
  return digits ? Number(digits) : 0;
}

interface VisitLockEntry {
  dateKey: string;
  earnedThisVisit: number;
  lockedVoucherIds: string[];
}

const VISIT_LOCK_KEY = "miya_pos_visit_locks_v1";

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function readVisitLocks(): Record<string, VisitLockEntry> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(VISIT_LOCK_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, VisitLockEntry>;
    const today = getTodayKey();
    const fresh: Record<string, VisitLockEntry> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (v.dateKey === today) fresh[k] = v;
    }
    return fresh;
  } catch {
    return {};
  }
}

function writeVisitLocks(locks: Record<string, VisitLockEntry>) {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(VISIT_LOCK_KEY, JSON.stringify(locks));
}

export default function StaffLoyaltyPortalPage() {
  const [session, setSession] = useState<StaffSession | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  // Portal state
  const [activeTab, setActiveTab] = useState<"pos" | "manager">("pos");
  const [branchSlug, setBranchSlug] = useState(RESTAURANTS[0].slug);
  const [catalog, setCatalog] = useState<LoyaltyCatalog | null>(null);
  const [members, setMembers] = useState<MemberRecord[]>([]);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [transactions, setTransactions] = useState<PointTransaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Create member form
  const [newPhone, setNewPhone] = useState("");
  const [newName, setNewName] = useState("");
  const [createMemberOpen, setCreateMemberOpen] = useState(false);

  // Earn points form
  const [billAmount, setBillAmount] = useState("");
  const [billNote, setBillNote] = useState("");

  // Feedback banner
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Per-visit lock: points earned & milestone vouchers unlocked during this payment only apply on NEXT visit
  const [visitLocks, setVisitLocks] = useState<Record<string, VisitLockEntry>>({});

  useEffect(() => {
    setVisitLocks(readVisitLocks());
  }, []);

  // Manager forms (Create drafts + Edit modal drafts)
  const [rateInput, setRateInput] = useState("10,000");
  const [newMsDraft, setNewMsDraft] = useState<MilestoneDraft>(createEmptyMilestoneDraft);
  const [editMsDraft, setEditMsDraft] = useState<MilestoneDraft | null>(null);

  const [newVDraft, setNewVDraft] = useState<VoucherDraft>(createEmptyVoucherDraft);
  const [editVDraft, setEditVDraft] = useState<VoucherDraft | null>(null);

  const notify = (type: "success" | "error", text: string) => {
    setToast({ type, text });
  };

  const refreshData = useCallback(
    async (keepMemberId?: string | null) => {
      const [cat, mems] = await Promise.all([getLoyaltyCatalog(), listAllMembers()]);
      setCatalog(cat);
      setRateInput(formatVndInput(String(cat.settings.vndPerPoint)));
      setMembers(mems);

      const targetId = keepMemberId !== undefined ? keepMemberId : selectedMemberId;
      if (targetId && mems.some((m) => m.id === targetId)) {
        setSelectedMemberId(targetId);
        const txs = await listRecentTransactions(targetId);
        setTransactions(txs);
      } else {
        setSelectedMemberId(null);
        setTransactions([]);
      }
    },
    [selectedMemberId]
  );

  useEffect(() => {
    getCurrentStaffSession()
      .then((s) => {
        setSession(s);
        if (s) return refreshData();
      })
      .finally(() => setCheckingAuth(false));
  }, [refreshData]);

  useEffect(() => {
    if (session && selectedMemberId) {
      listRecentTransactions(selectedMemberId).then(setTransactions);
    }
  }, [session, selectedMemberId]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      const s = await signInStaff(email, password);
      setSession(s);
      setActiveTab("pos");
      await refreshData();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Đăng nhập thất bại.");
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await signOutStaff();
    setSession(null);
    setToast(null);
  };

  useEffect(() => {
    if (!createMemberOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCreateMemberOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [createMemberOpen]);

  const handleCreateMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const created = await createMember(newPhone, newName);
      setNewPhone("");
      setNewName("");
      setCreateMemberOpen(false);
      setActiveTab("pos");
      await refreshData(created.id);
      notify("success", `Đã tạo hồ sơ khách hàng ${created.fullName} (${created.phone}).`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể tạo khách hàng.");
    } finally {
      setBusy(false);
    }
  };

  const handleEarnPoints = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMemberId) return;
    const amount = Number(billAmount.replace(/[^\d]/g, ""));
    setBusy(true);
    try {
      const res = await addPointsFromBill({
        memberId: selectedMemberId,
        billAmountVnd: amount,
        branchSlug,
        note: billNote,
      });
      setBillAmount("");
      setBillNote("");

      // Lock newly earned points & newly unlocked milestone vouchers for NEXT visit
      const prevLock = visitLocks[selectedMemberId];
      const nextLock: VisitLockEntry = {
        dateKey: getTodayKey(),
        earnedThisVisit: (prevLock?.earnedThisVisit || 0) + res.pointsEarned,
        lockedVoucherIds: Array.from(
          new Set([
            ...(prevLock?.lockedVoucherIds || []),
            ...res.newlyUnlockedVouchers.map((v) => v.id),
          ])
        ),
      };
      const updatedLocks = { ...visitLocks, [selectedMemberId]: nextLock };
      setVisitLocks(updatedLocks);
      writeVisitLocks(updatedLocks);

      await refreshData(selectedMemberId);
      const unlockedMsg =
        res.newlyUnlockedVouchers.length > 0
          ? ` • Đã mở khóa ${res.newlyUnlockedVouchers.length} voucher mốc mới (áp dụng từ lần ghé sau).`
          : "";
      notify(
        "success",
        `Đã cộng +${res.pointsEarned} điểm (điểm mới cộng sẽ áp dụng từ lần sau).${unlockedMsg}`
      );
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể cộng điểm.");
    } finally {
      setBusy(false);
    }
  };

  const handleUseUnlockedVoucher = async (memberVoucherId: string, title: string) => {
    if (!selectedMemberId) return;
    setBusy(true);
    try {
      await useUnlockedMemberVoucher({ memberVoucherId, branchSlug });
      await refreshData(selectedMemberId);
      notify("success", `Đã xác nhận sử dụng voucher "${title}" cho khách.`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể sử dụng voucher.");
    } finally {
      setBusy(false);
    }
  };

  const handleInstantRedeemAndUse = async (voucher: Voucher) => {
    if (!selectedMemberId) return;
    setBusy(true);
    try {
      await instantRedeemAndUseVoucher({
        memberId: selectedMemberId,
        voucherId: voucher.id,
        branchSlug,
      });
      await refreshData(selectedMemberId);
      notify(
        "success",
        `Đã đổi & sử dụng ngay "${voucher.title}" (-${voucher.pointsCost} điểm) trong 1 bước!`
      );
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể đổi voucher.");
    } finally {
      setBusy(false);
    }
  };

  // Manager handlers
  const handleSaveRate = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedRate = parseVndInput(rateInput);
    if (parsedRate < 1000) {
      notify("error", "Tỷ lệ quy đổi tối thiểu là 1,000 VND = 1 điểm.");
      return;
    }
    setBusy(true);
    try {
      await updateVndPerPoint(parsedRate);
      await refreshData(selectedMemberId);
      notify("success", `Đã cập nhật tỷ lệ: ${parsedRate.toLocaleString("en-US")}đ = 1 điểm.`);
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể cập nhật tỷ lệ.");
    } finally {
      setBusy(false);
    }
  };

  const submitMilestoneDraft = async (draft: MilestoneDraft, isEdit: boolean) => {
    setBusy(true);
    try {
      await saveMilestone({
        id: draft.id,
        title: draft.title,
        titleEn: draft.titleEn,
        titleJp: draft.titleJp,
        pointsRequired: Number(draft.pointsRequired),
        rewardDescription: draft.rewardDescription,
        rewardDescriptionEn: draft.rewardDescriptionEn,
        rewardDescriptionJp: draft.rewardDescriptionJp,
        sortOrder: Number(draft.pointsRequired),
        isActive: draft.isActive,
      });
      if (isEdit) {
        setEditMsDraft(null);
      } else {
        setNewMsDraft(createEmptyMilestoneDraft());
      }
      await refreshData(selectedMemberId);
      notify("success", isEdit ? "Đã cập nhật mốc điểm thành công." : "Đã thêm mốc điểm mới thành công.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể lưu mốc điểm.");
    } finally {
      setBusy(false);
    }
  };

  const handleEditMilestone = (ms: PointMilestone) => {
    setEditMsDraft(milestoneToDraft(ms));
  };

  const handleDeleteMilestone = async (id: string) => {
    setBusy(true);
    try {
      await deleteMilestone(id);
      await refreshData(selectedMemberId);
      notify("success", "Đã xóa mốc điểm.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể xóa mốc điểm.");
    } finally {
      setBusy(false);
    }
  };

  const submitVoucherDraft = async (draft: VoucherDraft, isEdit: boolean) => {
    setBusy(true);
    try {
      await saveVoucher({
        id: draft.id,
        code: draft.code,
        title: draft.title,
        titleEn: draft.titleEn,
        titleJp: draft.titleJp,
        description: draft.description,
        descriptionEn: draft.descriptionEn,
        descriptionJp: draft.descriptionJp,
        type: "redeemable",
        pointsCost: Number(draft.pointsCost),
        milestonePoints: null,
        validFrom: new Date(draft.validFrom + "T00:00:00").toISOString(),
        validUntil: new Date(draft.validUntil + "T23:59:59").toISOString(),
        imageUrl: draft.imageUrl.trim() || null,
        isActive: draft.isActive,
      });
      if (isEdit) {
        setEditVDraft(null);
      } else {
        setNewVDraft(createEmptyVoucherDraft());
      }
      await refreshData(selectedMemberId);
      notify(
        "success",
        isEdit ? "Đã cập nhật voucher đổi điểm thành công." : "Đã thêm voucher đổi điểm thành công."
      );
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể lưu voucher.");
    } finally {
      setBusy(false);
    }
  };

  const handleEditVoucher = (v: Voucher) => {
    setEditVDraft(voucherToDraft(v));
  };

  const handleDeleteVoucher = async (id: string) => {
    setBusy(true);
    try {
      await deleteVoucher(id);
      await refreshData(selectedMemberId);
      notify("success", "Đã xóa voucher.");
    } catch (err) {
      notify("error", err instanceof Error ? err.message : "Không thể xóa voucher.");
    } finally {
      setBusy(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-[70vh] surface-washi flex items-center justify-center text-sm text-[#5A5650]">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  // ============================================================================
  // NOT LOGGED IN: Staff / Manager Email + Password Login Screen
  // ============================================================================
  if (!session) {
    return (
      <div className="min-h-[80vh] surface-washi text-[#1A1918] py-14 px-4">
        <div className="max-w-md mx-auto bg-[#F8F4EC] border border-[#1A1918]/15 p-7 sm:p-8 shadow-lg rounded-sm space-y-6">
          <div>
            <Link
              href="/membership"
              className="inline-flex items-center gap-1.5 text-xs text-[#5A5650] hover:text-[#c41e2a] mb-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Quay lại trang Thành viên</span>
            </Link>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#A61C24]">
              <Shield className="w-4 h-4" />
              <span>CỔNG NỘI BỘ MIYA GROUP</span>
            </div>
            <h1 className="font-editorial text-3xl font-semibold text-[#1A1918] mt-1">
              Đăng Nhập Nhân Viên / Quản Lý
            </h1>
            <p className="text-xs text-[#5A5650] mt-1.5 leading-relaxed">
              Dành cho nhân viên quầy (tích điểm, đổi & dùng voucher cho khách) và quản lý (cấu hình
              mốc điểm & danh mục voucher).
            </p>
          </div>

          {authError && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs rounded-sm flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A1918] mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@miyagroup.vn"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:border-[#c41e2a] focus:outline-none rounded-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#1A1918] mb-1.5">
                Mật khẩu
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:border-[#c41e2a] focus:outline-none rounded-sm"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="w-full py-3 text-xs font-semibold tracking-[0.2em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              {signingIn ? "Đang đăng nhập..." : "Đăng nhập"}
            </button>
          </form>

          {!isSupabaseConfigured && (
            <div className="pt-4 border-t border-[#1A1918]/12 space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                Chế độ Demo (chưa gắn key Supabase) — Bấm để điền nhanh:
              </div>
              <div className="grid grid-cols-1 gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(acc.password);
                    }}
                    className="text-left p-2.5 bg-white hover:bg-amber-50 border border-neutral-300 rounded-sm text-xs transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#1A1918]">{acc.fullName}</span>
                      <span
                        className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-sm ${
                          acc.role === "manager"
                            ? "bg-[#c41e2a] text-white"
                            : "bg-neutral-800 text-white"
                        }`}
                      >
                        {acc.role === "manager" ? "Quản lý" : "Nhân viên"}
                      </span>
                    </div>
                    <div className="text-[11px] text-neutral-500 mt-0.5">
                      {acc.email} / {acc.password}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============================================================================
  // LOGGED IN DASHBOARD (RBAC: Staff vs Manager)
  // ============================================================================
  const isManager = session.role === "manager";
  const vndPerPoint = catalog?.settings.vndPerPoint ?? 10000;
  const parsedBill = Number(billAmount.replace(/[^\d]/g, "")) || 0;
  const previewPoints = Math.floor(parsedBill / vndPerPoint);

  const filteredMembers = members.filter((m) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return m.phone.includes(q.replace(/\D/g, "") || q) || m.fullName.toLowerCase().includes(q);
  });

  const selectedMember = members.find((m) => m.id === selectedMemberId) || null;
  const currentVisitLock = selectedMember ? visitLocks[selectedMember.id] : undefined;
  const earnedThisVisit = currentVisitLock?.earnedThisVisit || 0;
  // Points usable for THIS visit = points BEFORE today's bill payment
  const usablePointsThisVisit = selectedMember
    ? Math.max(0, selectedMember.points - earnedThisVisit)
    : 0;
  const lockedVoucherIdSet = new Set(currentVisitLock?.lockedVoucherIds || []);

  const clearVisitLockForMember = (memberId: string) => {
    const next = { ...visitLocks };
    delete next[memberId];
    setVisitLocks(next);
    writeVisitLocks(next);
  };

  const availableUnlockedVouchers = (selectedMember?.memberVouchers || []).filter(
    (mv) => mv.status === "available"
  );
  const activeRedeemableVouchers = (catalog?.vouchers || []).filter(
    (v) => v.type === "redeemable" && isVoucherCurrentlyValid(v)
  );
  const redeemableCatalogVouchers = (catalog?.vouchers || []).filter(
    (v) => v.type === "redeemable"
  );

  return (
    <div className="min-h-screen surface-washi text-[#1A1918] pb-16">
      {/* Top Staff/Manager Bar */}
      <section className="tex-light-stone border-b border-neutral-300/80 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className={`px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] uppercase rounded-sm ${
                  isManager ? "bg-[#c41e2a] text-white" : "bg-[#1A1918] text-white"
                }`}
              >
                {isManager ? "QUẢN LÝ" : "NHÂN VIÊN"}
              </span>
              <span className="text-xs font-medium text-neutral-600">
                {session.fullName} ({session.email})
              </span>
            </div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-neutral-900">
              Hệ Thống Tích Điểm & Voucher Miya Group
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab("pos")}
              className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm border cursor-pointer transition-colors ${
                activeTab === "pos"
                  ? "bg-[#c41e2a] border-[#c41e2a] text-white"
                  : "bg-white border-neutral-300 text-neutral-800 hover:border-[#c41e2a]"
              }`}
            >
              Quầy Tích Điểm & Đổi Voucher
            </button>

            {isManager && (
              <button
                type="button"
                onClick={() => setActiveTab("manager")}
                className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider uppercase rounded-sm border cursor-pointer transition-colors ${
                  activeTab === "manager"
                    ? "bg-[#1A1918] border-[#1A1918] text-white"
                    : "bg-white border-neutral-300 text-neutral-800 hover:border-[#1A1918]"
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Quản Lý Mốc Điểm & Voucher</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold uppercase tracking-wider bg-white border border-neutral-300 hover:border-red-600 hover:text-red-700 rounded-sm cursor-pointer transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {toast && (
          <div
            className={`p-4 rounded-sm border text-xs font-medium flex items-center justify-between gap-3 ${
              toast.type === "success"
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : "bg-red-50 border-red-300 text-red-900"
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 text-red-700" />
              )}
              <span>{toast.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="underline text-[11px] cursor-pointer"
            >
              Đóng
            </button>
          </div>
        )}

        {/* ====================================================================
            TAB 1: POS / STAFF & MANAGER OPERATIONS
           ==================================================================== */}
        {activeTab === "pos" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Branch selector + Create Member + Member List */}
            <div className="lg:col-span-4 space-y-5">
              {/* Branch Selector */}
              <div className="bg-[#F8F4EC] border border-[#1A1918]/12 p-4 rounded-sm space-y-2">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#A61C24]">
                  Chi nhánh đang phục vụ
                </label>
                <select
                  value={branchSlug}
                  onChange={(e) => setBranchSlug(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                >
                  {RESTAURANTS.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search & Member List */}
              <div className="bg-[#F8F4EC] border border-[#1A1918]/12 p-4 rounded-sm space-y-3">
                <button
                  type="button"
                  onClick={() => setCreateMemberOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-semibold tracking-wider uppercase rounded-sm bg-[#1A1918] hover:bg-[#c41e2a] text-white cursor-pointer transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Tạo khách hàng tích điểm mới</span>
                </button>

                <div className="relative">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tìm theo SĐT hoặc tên khách..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredMembers.length === 0 ? (
                    <div className="text-xs text-[#5A5650] py-4 text-center">
                      Không tìm thấy khách hàng nào.
                    </div>
                  ) : (
                    filteredMembers.map((m) => {
                      const active = m.id === selectedMemberId;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSelectedMemberId(m.id)}
                          className={`w-full text-left p-3 rounded-sm border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                            active
                              ? "bg-[#111113] text-white border-[#c41e2a]"
                              : "bg-white hover:bg-neutral-50 text-[#1A1918] border-neutral-200"
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-sm font-semibold truncate">{m.fullName}</div>
                            <div
                              className={`text-xs ${
                                active ? "text-neutral-300" : "text-neutral-500"
                              }`}
                            >
                              {m.phone}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div
                              className={`text-sm font-bold tabular-nums ${
                                active ? "text-[#E5C687]" : "text-[#c41e2a]"
                              }`}
                            >
                              {m.points} đ
                            </div>
                            <div
                              className={`text-[10px] ${
                                active ? "text-neutral-400" : "text-neutral-500"
                              }`}
                            >
                              Tổng: {m.lifetimePoints}
                            </div>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Selected Member Operations */}
            <div className="lg:col-span-8 space-y-6">
              {!selectedMember ? (
                <div className="relative overflow-hidden bg-[#FAF6EE] border border-[#B08D57]/45 rounded-sm p-8 sm:p-12 shadow-sm text-center space-y-6">
                  {/* Subtle Corner Accents */}
                  <span className="pointer-events-none absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#A61C24]/50" />
                  <span className="pointer-events-none absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-[#A61C24]/50" />
                  <span className="pointer-events-none absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-[#A61C24]/50" />
                  <span className="pointer-events-none absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#A61C24]/50" />

                  <div className="mx-auto w-16 h-16 rounded-full border-2 border-[#B08D57]/70 bg-[#111113] flex items-center justify-center shadow-md">
                    <span className="font-jp text-2xl font-bold text-[#E5C687]">宮</span>
                  </div>

                  <div className="max-w-lg mx-auto space-y-2">
                    <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A61C24]">
                      QUẦY TÍCH ĐIỂM MIYA GROUP
                    </div>
                    <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A1918]">
                      Chưa Chọn Khách Hàng
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5A5650] leading-relaxed">
                      Hãy tìm và bấm chọn một khách hàng ở danh sách bên trái, hoặc tạo hồ sơ mới
                      bằng số điện thoại + tên để bắt đầu cộng điểm và áp dụng voucher.
                    </p>
                  </div>

                  {/* Quick Operational Summary */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-2 text-left">
                    <div className="p-4 bg-white border border-[#1A1918]/10 rounded-sm">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B08D57]">
                        Bước 1
                      </div>
                      <div className="text-xs font-semibold text-[#1A1918] mt-1">
                        Tìm SĐT hoặc Tạo mới
                      </div>
                      <div className="text-[11px] text-[#5A5650] mt-0.5">
                        Hiện có <strong>{members.length}</strong> khách thành viên
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#1A1918]/10 rounded-sm">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B08D57]">
                        Bước 2
                      </div>
                      <div className="text-xs font-semibold text-[#1A1918] mt-1">
                        Nhập tiền hóa đơn
                      </div>
                      <div className="text-[11px] text-[#5A5650] mt-0.5">
                        Quy đổi{" "}
                        <strong>{vndPerPoint.toLocaleString("vi-VN")}đ = 1 điểm</strong>
                      </div>
                    </div>

                    <div className="p-4 bg-white border border-[#1A1918]/10 rounded-sm">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#B08D57]">
                        Bước 3
                      </div>
                      <div className="text-xs font-semibold text-[#1A1918] mt-1">
                        Đổi & dùng voucher
                      </div>
                      <div className="text-[11px] text-[#5A5650] mt-0.5">
                        Trừ điểm và áp dụng ngay trong 1 bước
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Member Summary Header */}
                  <div className="bg-[#111113] text-[#F4EFE6] p-6 rounded-sm border border-[#B08D57]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#B08D57]">
                          KHÁCH HÀNG ĐANG CHỌN
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedMemberId(null)}
                          className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm border border-white/20 text-neutral-300 hover:border-red-400 hover:text-red-300 transition-colors cursor-pointer"
                        >
                          Bỏ chọn
                        </button>
                      </div>
                      <h2 className="font-editorial text-3xl font-semibold mt-0.5">
                        {selectedMember.fullName}
                      </h2>
                      <div className="text-xs text-neutral-300 mt-0.5">{selectedMember.phone}</div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                          Điểm dùng hôm nay
                        </div>
                        <div className="font-editorial text-3xl font-semibold text-[#E5C687] tabular-nums">
                          {usablePointsThisVisit.toLocaleString("vi-VN")}
                        </div>
                        {earnedThisVisit > 0 && (
                          <div className="text-[10px] text-amber-300 mt-0.5">
                            +{earnedThisVisit} đ vừa cộng (dùng lần sau)
                          </div>
                        )}
                      </div>
                      <div className="border-l border-white/15 pl-6">
                        <div className="text-[10px] uppercase tracking-wider text-neutral-400">
                          Tổng điểm hiện có
                        </div>
                        <div className="font-editorial text-2xl font-semibold text-white tabular-nums">
                          {selectedMember.points.toLocaleString("vi-VN")}
                        </div>
                        <div className="text-[10px] text-neutral-400 mt-0.5">
                          Tích lũy: {selectedMember.lifetimePoints.toLocaleString("vi-VN")}
                        </div>
                      </div>
                    </div>
                  </div>

                  {earnedThisVisit > 0 && (
                    <div className="p-3.5 bg-amber-50 border border-amber-300 text-amber-950 text-xs rounded-sm flex flex-wrap items-center justify-between gap-2">
                      <span>
                        <strong>Quy tắc thanh toán:</strong> Khách vừa được cộng{" "}
                        <strong>+{earnedThisVisit} điểm</strong> trong lượt này. Điểm mới cộng và
                        voucher mốc vừa mở khóa sẽ <strong>chỉ áp dụng từ lần ghé sau</strong> (lần
                        này chỉ tính {usablePointsThisVisit.toLocaleString("vi-VN")} điểm trước thanh
                        toán).
                      </span>
                      <button
                        type="button"
                        onClick={() => clearVisitLockForMember(selectedMember.id)}
                        className="text-[11px] font-semibold underline text-amber-900 hover:text-[#c41e2a] cursor-pointer shrink-0"
                      >
                        Khách quay lại lượt mới?
                      </button>
                    </div>
                  )}

                  {/* A. Add Points from Bill Amount */}
                  <form
                    onSubmit={handleEarnPoints}
                    className="bg-[#F8F4EC] border border-[#1A1918]/15 p-5 sm:p-6 rounded-sm space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                        <PlusCircle className="w-4 h-4" />
                        <span>1. Nhập Số Tiền Hóa Đơn → Tự Động Cộng Điểm</span>
                      </div>
                      <span className="text-xs text-[#5A5650]">
                        Tỷ lệ hiện tại:{" "}
                        <strong className="text-[#1A1918]">
                          {vndPerPoint.toLocaleString("vi-VN")}đ = 1 điểm
                        </strong>
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      <div className="sm:col-span-5">
                        <input
                          type="text"
                          inputMode="numeric"
                          required
                          value={billAmount}
                          onChange={(e) => setBillAmount(formatVndInput(e.target.value))}
                          placeholder="Số tiền hóa đơn (VND), VD: 1,000,000"
                          className="w-full px-3.5 py-2.5 text-sm tabular-nums bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-4">
                        <input
                          type="text"
                          value={billNote}
                          onChange={(e) => setBillNote(e.target.value)}
                          placeholder="Ghi chú (không bắt buộc)"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <button
                          type="submit"
                          disabled={busy || previewPoints <= 0}
                          className="w-full h-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wider bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-40"
                        >
                          Cộng +{previewPoints} điểm
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* B. Unlocked Milestone Vouchers (Auto-granted) */}
                  <div className="bg-[#F8F4EC] border border-[#1A1918]/15 p-5 sm:p-6 rounded-sm space-y-4">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A1918]">
                      <Award className="w-4 h-4 text-[#A61C24]" />
                      <span>
                        2. Voucher Mốc Điểm Tự Động Của Khách ({availableUnlockedVouchers.length})
                      </span>
                    </div>

                    {availableUnlockedVouchers.length === 0 ? (
                      <p className="text-xs text-[#5A5650]">
                        Khách hiện chưa có voucher mốc nào chưa dùng. Khi tích điểm chạm mốc mới,
                        voucher sẽ tự động xuất hiện tại đây.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {availableUnlockedVouchers.map((mv) => {
                          const cost = mv.voucher?.pointsCost ?? 0;
                          const isNextVisitOnly = lockedVoucherIdSet.has(mv.voucherId);
                          const canAfford = !isNextVisitOnly && usablePointsThisVisit >= cost;
                          return (
                            <div
                              key={mv.id}
                              className="p-4 bg-white border border-neutral-200 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-amber-100 text-amber-900 rounded-sm">
                                    {mv.voucher?.code}
                                  </span>
                                  <span className="text-sm font-semibold text-[#1A1918]">
                                    {mv.voucher?.title}
                                  </span>
                                  {isNextVisitOnly && (
                                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-300 rounded-sm">
                                      Áp dụng từ lần sau
                                    </span>
                                  )}
                                </div>
                                <div className="text-xs text-[#5A5650] mt-1">
                                  {isNextVisitOnly
                                    ? "Voucher vừa mở khóa sau khi cộng điểm lượt này — khách dùng được từ lần ghé tiếp theo."
                                    : cost > 0
                                    ? `Trừ ${cost} điểm khi khách yêu cầu sử dụng`
                                    : "Tặng miễn phí khi đạt mốc"}
                                </div>
                              </div>
                              <button
                                type="button"
                                disabled={busy || !canAfford}
                                onClick={() =>
                                  handleUseUnlockedVoucher(mv.id, mv.voucher?.title || "Voucher")
                                }
                                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-emerald-700 hover:bg-emerald-800 text-white rounded-sm transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                              >
                                {isNextVisitOnly
                                  ? "Dùng từ lần sau"
                                  : cost > 0
                                  ? `Sử dụng (-${cost} điểm)`
                                  : "Sử dụng voucher"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* C. 1-Step Instant Redeem & Use Voucher */}
                  <div className="bg-[#F8F4EC] border-2 border-[#c41e2a]/40 p-5 sm:p-6 rounded-sm space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                        <Zap className="w-4 h-4" />
                        <span>3. Đổi Điểm & Sử Dụng Voucher Luôn (1 Bước Nhanh)</span>
                      </div>
                      <p className="text-xs text-[#5A5650] mt-1">
                        Khi khách có đủ điểm và yêu cầu dùng ưu đãi ngay tại bàn, bấm nút dưới đây để
                        trừ điểm và ghi nhận đã sử dụng ngay lập tức (không cần qua bước trung gian).
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeRedeemableVouchers.map((v) => {
                        const enoughToday = usablePointsThisVisit >= v.pointsCost;
                        const enoughAfterBill =
                          !enoughToday && selectedMember.points >= v.pointsCost;
                        return (
                          <div
                            key={v.id}
                            className="p-4 bg-white border border-neutral-200 rounded-sm flex flex-col justify-between gap-3"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#111113] text-white rounded-sm">
                                  {v.code}
                                </span>
                                <span className="text-xs font-bold text-[#c41e2a]">
                                  {v.pointsCost} điểm
                                </span>
                              </div>
                              <div className="text-sm font-semibold text-[#1A1918] mt-2">
                                {v.title}
                              </div>
                              <p className="text-[11px] text-[#5A5650] mt-1">{v.description}</p>
                            </div>
                            <button
                              type="button"
                              disabled={busy || !enoughToday}
                              onClick={() => handleInstantRedeemAndUse(v)}
                              className="w-full py-2 text-xs font-semibold uppercase tracking-wider bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                            >
                              {enoughToday
                                ? `Đổi & Dùng Luôn (-${v.pointsCost} điểm)`
                                : enoughAfterBill
                                ? "Đủ điểm sau bill — Dùng từ lần sau"
                                : `Thiếu ${v.pointsCost - usablePointsThisVisit} điểm`}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* D. Transaction History */}
                  <div className="bg-[#F8F4EC] border border-[#1A1918]/12 p-5 sm:p-6 rounded-sm space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1A1918]">
                      <History className="w-4 h-4 text-[#A61C24]" />
                      <span>Lịch Sử Giao Dịch Gần Đây</span>
                    </div>
                    {transactions.length === 0 ? (
                      <p className="text-xs text-[#5A5650]">Chưa có giao dịch nào.</p>
                    ) : (
                      <div className="divide-y divide-neutral-200">
                        {transactions.map((tx) => (
                          <div
                            key={tx.id}
                            className="py-2.5 flex items-center justify-between gap-3 text-xs"
                          >
                            <div>
                              <div className="font-medium text-[#1A1918]">{tx.note}</div>
                              <div className="text-[11px] text-[#5A5650]">
                                {new Date(tx.createdAt).toLocaleString("vi-VN")} •{" "}
                                {RESTAURANTS.find((r) => r.slug === tx.branchSlug)?.shortName ||
                                  tx.branchSlug}
                              </div>
                            </div>
                            <span
                              className={`font-bold tabular-nums shrink-0 ${
                                tx.pointsDelta >= 0 ? "text-emerald-700" : "text-[#c41e2a]"
                              }`}
                            >
                              {tx.pointsDelta >= 0 ? `+${tx.pointsDelta}` : tx.pointsDelta} điểm
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            TAB 2: MANAGER-ONLY SETTINGS, MILESTONES & VOUCHERS
           ==================================================================== */}
        {activeTab === "manager" && isManager && (
          <div className="space-y-8">
            {/* 1. Conversion Rate */}
            <form
              onSubmit={handleSaveRate}
              className="bg-[#F8F4EC] border border-[#1A1918]/15 p-6 rounded-sm flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            >
              <div className="space-y-1 flex-1">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                  Quy Tắc Quy Đổi Điểm (Chỉ Quản Lý)
                </div>
                <p className="text-xs text-[#5A5650]">
                  Số tiền hóa đơn (VND) tương ứng với 1 điểm tích lũy trên toàn hệ thống 5 quán.
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <input
                    type="text"
                    inputMode="numeric"
                    required
                    value={rateInput}
                    onChange={(e) => setRateInput(formatVndInput(e.target.value))}
                    placeholder="VD: 10,000"
                    className="w-44 px-3 py-2 text-sm tabular-nums bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-[#1A1918]">VND = 1 điểm</span>
                </div>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#1A1918] hover:bg-[#c41e2a] text-white rounded-sm cursor-pointer transition-colors"
              >
                Lưu tỷ lệ
              </button>
            </form>

            {/* 2. Manage Milestones */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-[#F8F4EC] border border-[#1A1918]/15 p-6 rounded-sm space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                  <Award className="w-4 h-4" />
                  <span>Thêm Mốc Điểm Mới</span>
                </div>
                <MilestoneFormBody
                  draft={newMsDraft}
                  onChange={setNewMsDraft}
                  onSubmit={() => submitMilestoneDraft(newMsDraft, false)}
                  busy={busy}
                  submitLabel="Thêm mốc điểm"
                  onNotify={notify}
                />
              </div>

              <div className="lg:col-span-7 bg-[#F8F4EC] border border-[#1A1918]/15 p-6 rounded-sm space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1918]">
                  Danh Sách Mốc Điểm ({catalog?.milestones.length || 0})
                </div>
                <div className="space-y-2.5">
                  {(catalog?.milestones || []).map((ms) => (
                    <div
                      key={ms.id}
                      className="p-3.5 bg-white border border-neutral-200 rounded-sm flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-[#c41e2a]">
                            {ms.pointsRequired} điểm
                          </span>
                          <span className="text-sm font-semibold">{ms.title}</span>
                          {!ms.isActive && (
                            <span className="text-[10px] px-1.5 py-0.5 bg-neutral-200 text-neutral-600 rounded-sm">
                              Đang ẩn
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5A5650] mt-1">{ms.rewardDescription}</p>
                        {(ms.titleEn || ms.titleJp) && (
                          <div className="mt-1.5 text-[11px] text-neutral-500 space-y-0.5">
                            {ms.titleEn && <div>EN: {ms.titleEn}</div>}
                            {ms.titleJp && <div>JP: {ms.titleJp}</div>}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditMilestone(ms)}
                          className="p-1.5 text-neutral-600 hover:text-[#1A1918] border border-neutral-200 rounded-sm cursor-pointer"
                          title="Sửa"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMilestone(ms.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 border border-neutral-200 rounded-sm cursor-pointer"
                          title="Xóa"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Manage Redeemable Vouchers */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-[#F8F4EC] border border-[#1A1918]/15 p-6 rounded-sm space-y-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                  <Gift className="w-4 h-4" />
                  <span>Thêm Voucher Đổi Điểm Mới</span>
                </div>
                <VoucherFormBody
                  draft={newVDraft}
                  onChange={setNewVDraft}
                  onSubmit={() => submitVoucherDraft(newVDraft, false)}
                  busy={busy}
                  submitLabel="Thêm voucher"
                  onNotify={notify}
                />
              </div>

              <div className="lg:col-span-7 bg-[#F8F4EC] border border-[#1A1918]/15 p-6 rounded-sm space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1A1918]">
                  Danh Mục Voucher Đổi Điểm ({redeemableCatalogVouchers.length})
                </div>
                <div className="space-y-2.5">
                  {redeemableCatalogVouchers.map((v) => {
                    const valid = isVoucherCurrentlyValid(v);
                    const imgDisplay = getVoucherImageDisplay(v);
                    return (
                      <div
                        key={v.id}
                        className="p-3.5 bg-white border border-neutral-200 rounded-sm flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <img
                            src={imgDisplay.src}
                            alt={v.title}
                            style={{ objectPosition: imgDisplay.objectPosition }}
                            className="w-20 aspect-[16/9] rounded-sm object-cover border border-neutral-200 shrink-0 mt-0.5"
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#111113] text-white rounded-sm">
                                {v.code}
                              </span>
                              <span className="text-sm font-semibold">{v.title}</span>
                              <span
                                className={`text-[10px] px-1.5 py-0.5 rounded-sm font-semibold ${
                                  valid
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-neutral-200 text-neutral-600"
                                }`}
                              >
                                {valid ? "Còn hạn" : "Ẩn / Hết hạn"}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#5A5650] mt-1">
                              Đổi & dùng ngay: -{v.pointsCost} điểm • HSD:{" "}
                              {new Date(v.validUntil).toLocaleDateString("vi-VN")}
                            </div>
                            {(v.titleEn || v.titleJp) && (
                              <div className="mt-1.5 text-[11px] text-neutral-500 space-y-0.5">
                                {v.titleEn && <div>EN: {v.titleEn}</div>}
                                {v.titleJp && <div>JP: {v.titleJp}</div>}
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleEditVoucher(v)}
                            className="p-1.5 text-neutral-600 hover:text-[#1A1918] border border-neutral-200 rounded-sm cursor-pointer"
                            title="Sửa"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteVoucher(v.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 border border-neutral-200 rounded-sm cursor-pointer"
                            title="Xóa"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Edit Milestone Modal Dialog */}
            <ManagerEditDialog
              open={Boolean(editMsDraft)}
              title="Chỉnh Sửa Mốc Điểm"
              icon="milestone"
              onClose={() => setEditMsDraft(null)}
            >
              {editMsDraft && (
                <MilestoneFormBody
                  draft={editMsDraft}
                  onChange={setEditMsDraft}
                  onSubmit={() => submitMilestoneDraft(editMsDraft, true)}
                  busy={busy}
                  submitLabel="Lưu thay đổi"
                  onNotify={notify}
                  onCancel={() => setEditMsDraft(null)}
                />
              )}
            </ManagerEditDialog>

            {/* Edit Voucher Modal Dialog */}
            <ManagerEditDialog
              open={Boolean(editVDraft)}
              title="Chỉnh Sửa Voucher Đổi Điểm"
              icon="voucher"
              onClose={() => setEditVDraft(null)}
            >
              {editVDraft && (
                <VoucherFormBody
                  draft={editVDraft}
                  onChange={setEditVDraft}
                  onSubmit={() => submitVoucherDraft(editVDraft, true)}
                  busy={busy}
                  submitLabel="Lưu thay đổi"
                  onNotify={notify}
                  onCancel={() => setEditVDraft(null)}
                />
              )}
            </ManagerEditDialog>
          </div>
        )}
      </div>

      {/* Create New Member Modal Dialog */}
      {createMemberOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCreateMemberOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-[#F8F4EC] border border-[#1A1918]/20 rounded-sm shadow-2xl overflow-hidden">
            <div className="border-b border-[#1A1918]/12 px-5 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
                <UserPlus className="w-4 h-4" />
                <span>Tạo Khách Hàng Tích Điểm Mới</span>
              </div>
              <button
                type="button"
                onClick={() => setCreateMemberOpen(false)}
                aria-label="Đóng"
                className="p-1 text-neutral-500 hover:text-[#1A1918] rounded-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateMember} className="p-5 space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5650] mb-1">
                  Số điện thoại khách *
                </label>
                <input
                  type="tel"
                  required
                  autoFocus
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="VD: 0909xxxxxx"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#5A5650] mb-1">
                  Tên khách hàng *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Nhập tên khách hàng"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setCreateMemberOpen(false)}
                  className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded-sm cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  {busy ? "Đang tạo..." : "Tạo hồ sơ khách"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
