"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Award,
  Gift,
  Sparkles,
  Loader2,
  X,
  Upload,
  Image as ImageIcon,
  Move,
  RotateCcw,
} from "lucide-react";
import {
  autoTranslateLoyaltyItem,
  parseVoucherImageUrl,
  serializeVoucherImageUrl,
  type PointMilestone,
  type Voucher,
} from "@/lib/loyaltyStore";
import type { Locale } from "@/lib/i18n";

const LANGS: { code: Locale; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "jp", label: "JP" },
];

export function toDateInputValue(iso: string): string {
  try {
    return new Date(iso).toISOString().slice(0, 10);
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

async function compressImageFileToDataUrl(file: File, maxWidth = 720): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không thể đọc file ảnh."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("File ảnh không hợp lệ."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// ==============================================================================
// Reusable VI | EN | JP Badge + Auto-Translate Top Bar
// ==============================================================================
function LangTranslateBar({
  activeLang,
  onChangeLang,
  completed,
  translating,
  canTranslate,
  onAutoTranslate,
}: {
  activeLang: Locale;
  onChangeLang: (lang: Locale) => void;
  completed: Record<Locale, boolean>;
  translating: boolean;
  canTranslate: boolean;
  onAutoTranslate: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-neutral-200">
      {/* Dark VI | EN | JP badge matching Navbar style */}
      <div className="inline-flex items-center border border-neutral-800 rounded-sm bg-[#111113] p-0.5 shadow-xs">
        {LANGS.map((item) => {
          const isActive = activeLang === item.code;
          const isDone = completed[item.code];
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLang(item.code)}
              className={`relative inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold tracking-wider rounded-sm transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#c41e2a] text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              <span>{item.label}</span>
              {isDone && (
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? "bg-emerald-200" : "bg-emerald-400"
                  }`}
                  title={`Đã nhập đủ ${item.label}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Separate Auto-Translate Button */}
      <button
        type="button"
        disabled={translating || !canTranslate}
        onClick={onAutoTranslate}
        title={
          canTranslate
            ? "Dịch tự động từ Tiếng Việt sang EN & JP bằng Gemini AI"
            : "Nhập tiêu đề và mô tả Tiếng Việt trước khi dịch"
        }
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider bg-[#1A1918] hover:bg-[#c41e2a] text-[#E5C687] hover:text-white rounded-sm transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
      >
        {translating ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
            <span>Đang dịch AI...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tự động dịch AI</span>
          </>
        )}
      </button>
    </div>
  );
}

// ==============================================================================
// Reusable Voucher Image Uploader + Drag-to-Reposition (16:9 Preview)
// ==============================================================================
function VoucherImagePicker({
  imageUrl,
  onChange,
  onError,
}: {
  imageUrl: string;
  onChange: (nextUrl: string) => void;
  onError: (msg: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    startClientX: number;
    startClientY: number;
    startPosX: number;
    startPosY: number;
  } | null>(null);

  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [fileOver, setFileOver] = useState(false);

  const parsed = parseVoucherImageUrl(imageUrl);
  const hasImage = Boolean(parsed.src);

  const processFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      onError("Vui lòng chọn file hình ảnh (JPG, PNG, WebP...).");
      return;
    }
    setUploading(true);
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 800);
      onChange(serializeVoucherImageUrl(dataUrl, 50, 50));
    } catch (err) {
      onError(err instanceof Error ? err.message : "Không thể tải ảnh lên.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) await processFile(file);
  };

  const handleDropFile = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setFileOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await processFile(file);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!hasImage) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStateRef.current = {
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPosX: parsed.x,
      startPosY: parsed.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragStateRef.current || !frameRef.current || !hasImage) return;
    const rect = frameRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dx = e.clientX - dragStateRef.current.startClientX;
    const dy = e.clientY - dragStateRef.current.startClientY;

    // Natural drag feel: dragging image down reveals top (smaller y%), dragging right reveals left (smaller x%)
    const nextX = Math.min(
      100,
      Math.max(0, dragStateRef.current.startPosX - (dx / rect.width) * 100)
    );
    const nextY = Math.min(
      100,
      Math.max(0, dragStateRef.current.startPosY - (dy / rect.height) * 100)
    );

    onChange(serializeVoucherImageUrl(parsed.src, nextX, nextY));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragging(false);
    dragStateRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="space-y-2 p-3 bg-white border border-neutral-200 rounded-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <label className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#1A1918]">
            <ImageIcon className="w-3.5 h-3.5 text-[#c41e2a]" />
            <span>Hình ảnh voucher</span>
          </label>
          <span className="px-2 py-0.5 text-[10px] font-semibold bg-[#F8F4EC] border border-[#B08D57]/50 text-[#7a5b2b] rounded-sm">
            Khuyến nghị 16:9 (1200×675px)
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-[#1A1918] hover:bg-[#c41e2a] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {uploading ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              <Upload className="w-3 h-3" />
            )}
            <span>{hasImage ? "Đổi ảnh" : "Tải ảnh lên"}</span>
          </button>
          {hasImage && (
            <>
              <button
                type="button"
                onClick={() => onChange(serializeVoucherImageUrl(parsed.src, 50, 50))}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-neutral-600 hover:text-[#1A1918] border border-neutral-200 rounded-sm cursor-pointer"
                title="Căn giữa lại ảnh"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-neutral-600 hover:text-red-600 border border-neutral-200 rounded-sm cursor-pointer"
                title="Xóa ảnh"
              >
                <X className="w-3 h-3" />
                <span>Xóa</span>
              </button>
            </>
          )}
        </div>
      </div>

      {hasImage ? (
        <div className="space-y-1.5">
          <div
            ref={frameRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative aspect-[16/9] w-full rounded-sm overflow-hidden border border-neutral-300 bg-[#141417] select-none touch-none ${
              dragging ? "cursor-grabbing ring-2 ring-[#c41e2a]" : "cursor-grab"
            }`}
          >
            <img
              src={parsed.src}
              alt="Voucher preview"
              draggable={false}
              style={{ objectPosition: parsed.objectPosition }}
              className="w-full h-full object-cover pointer-events-none select-none"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between gap-2 text-[10px] text-white">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-black/70 backdrop-blur-xs rounded-sm">
                <Move className="w-3 h-3 text-[#E5C687]" />
                <span>Kéo ảnh để chỉnh góc hiển thị</span>
              </span>
              <span className="px-1.5 py-0.5 bg-black/70 rounded-sm tabular-nums text-neutral-200">
                {Math.round(parsed.x)}% • {Math.round(parsed.y)}%
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setFileOver(true);
          }}
          onDragLeave={() => setFileOver(false)}
          onDrop={handleDropFile}
          className={`aspect-[16/9] w-full rounded-sm border-2 border-dashed flex flex-col items-center justify-center gap-2 text-center px-4 cursor-pointer transition-colors ${
            fileOver
              ? "border-[#c41e2a] bg-red-50/60 text-[#c41e2a]"
              : "border-neutral-300 bg-[#F8F4EC]/60 hover:border-[#c41e2a] text-[#5A5650]"
          }`}
        >
          {uploading ? (
            <Loader2 className="w-6 h-6 animate-spin text-[#c41e2a]" />
          ) : (
            <Upload className="w-6 h-6 text-[#c41e2a]" />
          )}
          <div className="text-xs font-semibold text-[#1A1918]">
            Bấm để tải ảnh lên hoặc kéo thả file vào đây
          </div>
          <div className="text-[11px] text-[#5A5650]">
            Tỷ lệ khuyến nghị: <strong className="text-[#1A1918]">16:9</strong> (VD: 1200×675px hoặc 1600×900px)
          </div>
          <div className="text-[10px] text-neutral-500">
            Hỗ trợ JPG, PNG, WebP — sau khi tải lên có thể kéo chỉnh vị trí ảnh
          </div>
        </div>
      )}
    </div>
  );
}

// ==============================================================================
// Milestone Form (Used for both Create card & Edit Dialog)
// ==============================================================================
export interface MilestoneDraft {
  id?: string;
  title: string;
  titleEn: string;
  titleJp: string;
  pointsRequired: string;
  rewardDescription: string;
  rewardDescriptionEn: string;
  rewardDescriptionJp: string;
  isActive: boolean;
}

export function createEmptyMilestoneDraft(): MilestoneDraft {
  return {
    title: "",
    titleEn: "",
    titleJp: "",
    pointsRequired: "100",
    rewardDescription: "",
    rewardDescriptionEn: "",
    rewardDescriptionJp: "",
    isActive: true,
  };
}

export function milestoneToDraft(ms: PointMilestone): MilestoneDraft {
  return {
    id: ms.id,
    title: ms.title || "",
    titleEn: ms.titleEn || "",
    titleJp: ms.titleJp || "",
    pointsRequired: String(ms.pointsRequired),
    rewardDescription: ms.rewardDescription || "",
    rewardDescriptionEn: ms.rewardDescriptionEn || "",
    rewardDescriptionJp: ms.rewardDescriptionJp || "",
    isActive: ms.isActive,
  };
}

export function MilestoneFormBody({
  draft,
  onChange,
  onSubmit,
  busy,
  submitLabel,
  onNotify,
  onCancel,
}: {
  draft: MilestoneDraft;
  onChange: (next: MilestoneDraft) => void;
  onSubmit: () => void;
  busy: boolean;
  submitLabel: string;
  onNotify: (type: "success" | "error", text: string) => void;
  onCancel?: () => void;
}) {
  const [lang, setLang] = useState<Locale>("vi");
  const [translating, setTranslating] = useState(false);

  const completed: Record<Locale, boolean> = {
    vi: Boolean(draft.title.trim() && draft.rewardDescription.trim()),
    en: Boolean(draft.titleEn.trim() && draft.rewardDescriptionEn.trim()),
    jp: Boolean(draft.titleJp.trim() && draft.rewardDescriptionJp.trim()),
  };

  const missingLangs = LANGS.filter((l) => !completed[l.code]).map((l) => l.label);
  const validPoints = Number(draft.pointsRequired) >= 1;
  const isFormComplete = missingLangs.length === 0 && validPoints;

  const handleAutoTranslate = async () => {
    if (!completed.vi) {
      onNotify("error", "Vui lòng nhập đầy đủ tên mốc và mô tả Tiếng Việt trước khi dịch.");
      return;
    }
    setTranslating(true);
    try {
      const res = await autoTranslateLoyaltyItem({
        title: draft.title.trim(),
        description: draft.rewardDescription.trim(),
        context: "milestone",
      });
      onChange({
        ...draft,
        titleEn: res.titleEn,
        titleJp: res.titleJp,
        rewardDescriptionEn: res.descriptionEn,
        rewardDescriptionJp: res.descriptionJp,
      });
      onNotify("success", "Đã dịch tự động sang EN & JP! Chuyển badge VI / EN / JP để xem trước.");
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : "Không thể dịch tự động.");
    } finally {
      setTranslating(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validPoints) {
      onNotify("error", "Số điểm cần đạt phải lớn hơn hoặc bằng 1.");
      return;
    }
    if (missingLangs.length > 0) {
      onNotify(
        "error",
        `Vui lòng nhập đủ tiêu đề và mô tả cho cả 3 ngôn ngữ (còn thiếu: ${missingLangs.join(", ")}). Bạn có thể bấm "Tự động dịch AI".`
      );
      return;
    }
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-3.5">
      <LangTranslateBar
        activeLang={lang}
        onChangeLang={setLang}
        completed={completed}
        translating={translating}
        canTranslate={completed.vi}
        onAutoTranslate={handleAutoTranslate}
      />

      {lang === "vi" && (
        <>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => onChange({ ...draft, title: e.target.value })}
            placeholder="Tên mốc Tiếng Việt (VD: Mốc Vàng)"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.rewardDescription}
            onChange={(e) => onChange({ ...draft, rewardDescription: e.target.value })}
            placeholder="Mô tả quyền lợi khi đạt mốc (Tiếng Việt)..."
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      {lang === "en" && (
        <>
          <input
            type="text"
            value={draft.titleEn}
            onChange={(e) => onChange({ ...draft, titleEn: e.target.value })}
            placeholder="Milestone Title in English (e.g., Gold Tier)"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.rewardDescriptionEn}
            onChange={(e) => onChange({ ...draft, rewardDescriptionEn: e.target.value })}
            placeholder="Reward description in English..."
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      {lang === "jp" && (
        <>
          <input
            type="text"
            value={draft.titleJp}
            onChange={(e) => onChange({ ...draft, titleJp: e.target.value })}
            placeholder="日本語ステージ名（例：ゴールドステージ）"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.rewardDescriptionJp}
            onChange={(e) => onChange({ ...draft, rewardDescriptionJp: e.target.value })}
            placeholder="達成時の特典内容（日本語）..."
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      <div>
        <label className="block text-[11px] text-[#5A5650] mb-1">Số điểm cần đạt</label>
        <input
          type="number"
          min={1}
          value={draft.pointsRequired}
          onChange={(e) => onChange({ ...draft, pointsRequired: e.target.value })}
          placeholder="Số điểm cần đạt (VD: 500)"
          className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-[#1A1918]">
        <input
          type="checkbox"
          checked={draft.isActive}
          onChange={(e) => onChange({ ...draft, isActive: e.target.checked })}
        />
        <span>Hiển thị cho khách hàng</span>
      </label>

      {missingLangs.length > 0 && (
        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-sm">
          Cần nhập đủ 3 ngôn ngữ để lưu (đang thiếu: <strong>{missingLangs.join(", ")}</strong>).
          Nhập Tiếng Việt rồi bấm <strong>Tự động dịch AI</strong> để điền nhanh EN & JP.
        </p>
      )}

      <div className="flex items-center gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded-sm cursor-pointer"
          >
            Hủy
          </button>
        )}
        <button
          type="submit"
          disabled={busy || translating || !isFormComplete}
          className="flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
        >
          {busy ? "Đang lưu..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

// ==============================================================================
// Voucher Form (Used for both Create card & Edit Dialog)
// ==============================================================================
export interface VoucherDraft {
  id?: string;
  code: string;
  pointsCost: string;
  title: string;
  titleEn: string;
  titleJp: string;
  description: string;
  descriptionEn: string;
  descriptionJp: string;
  validFrom: string;
  validUntil: string;
  imageUrl: string;
  isActive: boolean;
}

export function createEmptyVoucherDraft(): VoucherDraft {
  return {
    code: "",
    pointsCost: "50",
    title: "",
    titleEn: "",
    titleJp: "",
    description: "",
    descriptionEn: "",
    descriptionJp: "",
    validFrom: toDateInputValue(new Date().toISOString()),
    validUntil: toDateInputValue(new Date(Date.now() + 90 * 86400_000).toISOString()),
    imageUrl: "",
    isActive: true,
  };
}

export function voucherToDraft(v: Voucher): VoucherDraft {
  return {
    id: v.id,
    code: v.code || "",
    pointsCost: String(v.pointsCost),
    title: v.title || "",
    titleEn: v.titleEn || "",
    titleJp: v.titleJp || "",
    description: v.description || "",
    descriptionEn: v.descriptionEn || "",
    descriptionJp: v.descriptionJp || "",
    validFrom: toDateInputValue(v.validFrom),
    validUntil: toDateInputValue(v.validUntil),
    imageUrl: v.imageUrl || "",
    isActive: v.isActive,
  };
}

export function VoucherFormBody({
  draft,
  onChange,
  onSubmit,
  busy,
  submitLabel,
  onNotify,
  onCancel,
}: {
  draft: VoucherDraft;
  onChange: (next: VoucherDraft) => void;
  onSubmit: () => void;
  busy: boolean;
  submitLabel: string;
  onNotify: (type: "success" | "error", text: string) => void;
  onCancel?: () => void;
}) {
  const [lang, setLang] = useState<Locale>("vi");
  const [translating, setTranslating] = useState(false);

  const completed: Record<Locale, boolean> = {
    vi: Boolean(draft.title.trim() && draft.description.trim()),
    en: Boolean(draft.titleEn.trim() && draft.descriptionEn.trim()),
    jp: Boolean(draft.titleJp.trim() && draft.descriptionJp.trim()),
  };

  const missingLangs = LANGS.filter((l) => !completed[l.code]).map((l) => l.label);
  const validBasics =
    Boolean(draft.code.trim()) &&
    Number(draft.pointsCost) >= 1 &&
    Boolean(draft.validFrom) &&
    Boolean(draft.validUntil);
  const isFormComplete = missingLangs.length === 0 && validBasics;

  const handleAutoTranslate = async () => {
    if (!completed.vi) {
      onNotify(
        "error",
        "Vui lòng nhập đầy đủ tên voucher và mô tả Tiếng Việt trước khi bấm Tự động dịch AI."
      );
      return;
    }
    setTranslating(true);
    try {
      const res = await autoTranslateLoyaltyItem({
        title: draft.title.trim(),
        description: draft.description.trim(),
        context: "voucher",
      });
      onChange({
        ...draft,
        titleEn: res.titleEn,
        titleJp: res.titleJp,
        descriptionEn: res.descriptionEn,
        descriptionJp: res.descriptionJp,
      });
      onNotify("success", "Đã dịch tự động sang EN & JP! Chuyển badge VI / EN / JP để xem trước.");
    } catch (err) {
      onNotify("error", err instanceof Error ? err.message : "Không thể dịch tự động.");
    } finally {
      setTranslating(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validBasics) {
      onNotify("error", "Vui lòng nhập đủ mã voucher, số điểm đổi và thời gian hiệu lực.");
      return;
    }
    if (missingLangs.length > 0) {
      onNotify(
        "error",
        `Vui lòng nhập đủ tên & mô tả cho cả 3 ngôn ngữ (còn thiếu: ${missingLangs.join(", ")}). Bạn có thể bấm "Tự động dịch AI".`
      );
      return;
    }
    onSubmit();
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-3.5">
      <LangTranslateBar
        activeLang={lang}
        onChangeLang={setLang}
        completed={completed}
        translating={translating}
        canTranslate={completed.vi}
        onAutoTranslate={handleAutoTranslate}
      />

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] text-[#5A5650] mb-1">Mã voucher *</label>
          <input
            type="text"
            value={draft.code}
            onChange={(e) => onChange({ ...draft, code: e.target.value })}
            placeholder="VD: MIYA-200"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm uppercase focus:border-[#c41e2a] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#5A5650] mb-1">Số điểm đổi *</label>
          <input
            type="number"
            min={1}
            value={draft.pointsCost}
            onChange={(e) => onChange({ ...draft, pointsCost: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </div>
      </div>

      {lang === "vi" && (
        <>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => onChange({ ...draft, title: e.target.value })}
            placeholder="Tên voucher Tiếng Việt (VD: Giảm 200.000đ hóa đơn) *"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.description}
            onChange={(e) => onChange({ ...draft, description: e.target.value })}
            placeholder="Mô tả / điều kiện áp dụng (Tiếng Việt) *"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      {lang === "en" && (
        <>
          <input
            type="text"
            value={draft.titleEn}
            onChange={(e) => onChange({ ...draft, titleEn: e.target.value })}
            placeholder="Voucher Title in English *"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.descriptionEn}
            onChange={(e) => onChange({ ...draft, descriptionEn: e.target.value })}
            placeholder="Description / terms in English *"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      {lang === "jp" && (
        <>
          <input
            type="text"
            value={draft.titleJp}
            onChange={(e) => onChange({ ...draft, titleJp: e.target.value })}
            placeholder="日本語クーポン名 *"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
          <textarea
            rows={2}
            value={draft.descriptionJp}
            onChange={(e) => onChange({ ...draft, descriptionJp: e.target.value })}
            placeholder="説明・利用条件（日本語）*"
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </>
      )}

      {/* Image Upload + Drag-to-Reposition */}
      <VoucherImagePicker
        imageUrl={draft.imageUrl}
        onChange={(nextUrl) => onChange({ ...draft, imageUrl: nextUrl })}
        onError={(msg) => onNotify("error", msg)}
      />

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] text-[#5A5650] mb-1">Từ ngày *</label>
          <input
            type="date"
            value={draft.validFrom}
            onChange={(e) => onChange({ ...draft, validFrom: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#5A5650] mb-1">Đến ngày *</label>
          <input
            type="date"
            value={draft.validUntil}
            onChange={(e) => onChange({ ...draft, validUntil: e.target.value })}
            className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-sm focus:border-[#c41e2a] focus:outline-none"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs text-[#1A1918]">
        <input
          type="checkbox"
          checked={draft.isActive}
          onChange={(e) => onChange({ ...draft, isActive: e.target.checked })}
        />
        <span>Đang kích hoạt</span>
      </label>

      {(!validBasics || missingLangs.length > 0) && (
        <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-sm">
          {!validBasics
            ? "Vui lòng nhập đầy đủ mã voucher, số điểm đổi và ngày hiệu lực."
            : (
              <>
                Cần nhập đủ 3 ngôn ngữ để lưu (đang thiếu:{" "}
                <strong>{missingLangs.join(", ")}</strong>). Nhập Tiếng Việt rồi bấm{" "}
                <strong>Tự động dịch AI</strong> để điền nhanh EN & JP.
              </>
            )}
        </p>
      )}

      <div className="flex items-center gap-2 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-neutral-300 text-neutral-700 hover:bg-neutral-100 rounded-sm cursor-pointer"
          >
            Hủy
          </button>
        )}
        <button
          type="submit"
          disabled={busy || translating || !isFormComplete}
          className="flex-1 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
        >
          {busy ? "Đang lưu..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

// ==============================================================================
// Modal Dialog Wrapper for Editing Milestones & Vouchers
// ==============================================================================
export function ManagerEditDialog({
  open,
  title,
  icon,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  icon: "milestone" | "voucher";
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#F8F4EC] border border-[#1A1918]/20 rounded-sm shadow-2xl">
        <div className="sticky top-0 z-10 bg-[#F8F4EC] border-b border-[#1A1918]/12 px-5 py-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A61C24]">
            {icon === "milestone" ? (
              <Award className="w-4 h-4" />
            ) : (
              <Gift className="w-4 h-4" />
            )}
            <span>{title}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="p-1 text-neutral-500 hover:text-[#1A1918] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
