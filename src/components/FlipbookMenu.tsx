"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, BookOpen } from "lucide-react";
import { getMenuImageBook, getMenuPageUrl } from "@/data/menuImages";
import { useLanguage } from "@/context/LanguageContext";
import {
  extractMenuPageTheme,
  blendMenuPageThemes,
  getMenuStageStyle,
  type MenuPageTheme,
} from "@/lib/extractMenuColor";

interface FlipbookMenuProps {
  restaurantSlug: string;
  restaurantName: string;
  onPageThemeChange?: (theme: MenuPageTheme | null) => void;
}

interface Spread {
  left: number | null;
  right: number | null;
}

interface TurningState {
  dir: "next" | "prev";
  fromIdx: number;
  toIdx: number;
}

const TURN_DURATION_MS = 720;

export function FlipbookMenu({
  restaurantSlug,
  restaurantName,
  onPageThemeChange,
}: FlipbookMenuProps) {
  const { locale } = useLanguage();
  const config = getMenuImageBook(restaurantSlug);

  const [isMobile, setIsMobile] = useState(false);
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [turning, setTurning] = useState<TurningState | null>(null);
  const [zoomedPage, setZoomedPage] = useState<number | null>(null);
  const [pageTheme, setPageTheme] = useState<MenuPageTheme | null>(null);
  const turnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const scrollSelfToCenter = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const navHeight = 80; // sticky Navbar (h-20)
    const rect = el.getBoundingClientRect();
    const availableHeight = window.innerHeight - navHeight;
    const targetTop = Math.max(
      0,
      window.scrollY + rect.top - navHeight - Math.max(0, (availableHeight - rect.height) / 2)
    );
    if (Math.abs(window.scrollY - targetTop) > 4) {
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    setTurning(null);
    setSpreadIdx(0);
    setZoomedPage(null);
  }, [restaurantSlug]);

  useEffect(() => {
    return () => {
      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
    };
  }, []);

  const isSinglePageMode = config.orientation === "landscape" || isMobile;

  const pageRatio = useMemo(() => {
    const parts = config.aspectRatio.split("/").map((s) => Number(s.trim()));
    if (parts.length === 2 && parts[0] > 0 && parts[1] > 0) {
      return parts[0] / parts[1];
    }
    return 0.707;
  }, [config.aspectRatio]);

  // Keep the entire flipbook stage (top bar + book + controls) strictly inside the viewport
  const bookMaxHeight = "clamp(240px, calc(100dvh - 268px), 680px)";

  // Build spreads:
  // - Landscape or Mobile: single page per spread { left: null, right: p }
  // - Portrait Desktop: Cover { left: null, right: 1 }, then { left: 2, right: 3 }, ..., { left: 32, right: null }
  const spreads: Spread[] = useMemo(() => {
    const list: Spread[] = [];
    if (isSinglePageMode) {
      for (let p = 1; p <= config.pageCount; p++) {
        list.push({ left: null, right: p });
      }
      return list;
    }
    list.push({ left: null, right: 1 });
    for (let p = 2; p <= config.pageCount; p += 2) {
      list.push({
        left: p,
        right: p + 1 <= config.pageCount ? p + 1 : null,
      });
    }
    return list;
  }, [isSinglePageMode, config.pageCount]);

  const safeIdx = Math.min(spreadIdx, spreads.length - 1);

  const startTurn = useCallback(
    (targetIdx: number) => {
      scrollSelfToCenter();
      const clamped = Math.max(0, Math.min(spreads.length - 1, targetIdx));
      if (clamped === safeIdx || turning) return;

      const dir: "next" | "prev" = clamped > safeIdx ? "next" : "prev";
      setTurning({ dir, fromIdx: safeIdx, toIdx: clamped });

      if (turnTimerRef.current) clearTimeout(turnTimerRef.current);
      turnTimerRef.current = setTimeout(() => {
        setSpreadIdx(clamped);
        setTurning(null);
      }, TURN_DURATION_MS);
    },
    [safeIdx, spreads.length, turning, scrollSelfToCenter]
  );

  const goNext = useCallback(() => {
    startTurn(safeIdx + 1);
  }, [safeIdx, startTurn]);

  const goPrev = useCallback(() => {
    startTurn(safeIdx - 1);
  }, [safeIdx, startTurn]);

  // Keyboard Left / Right
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (zoomedPage !== null) {
        if (e.key === "Escape") setZoomedPage(null);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, zoomedPage]);

  // Preload adjacent spreads & pre-extract their colors so turning pages never flicker
  useEffect(() => {
    const pagesToLoad: number[] = [];
    for (let offset = -2; offset <= 2; offset++) {
      const s = spreads[safeIdx + offset];
      if (!s) continue;
      if (s.left) pagesToLoad.push(s.left);
      if (s.right) pagesToLoad.push(s.right);
    }
    pagesToLoad.forEach((p) => {
      void extractMenuPageTheme(getMenuPageUrl(config.folder, p));
    });
  }, [safeIdx, spreads, config.folder]);

  const activeDisplayIdx = turning ? turning.toIdx : safeIdx;
  const displaySpread = spreads[activeDisplayIdx] || { left: null, right: 1 };

  const activePageUrls = useMemo(() => {
    const urls: string[] = [];
    if (displaySpread.left) urls.push(getMenuPageUrl(config.folder, displaySpread.left));
    if (displaySpread.right) urls.push(getMenuPageUrl(config.folder, displaySpread.right));
    return urls;
  }, [displaySpread.left, displaySpread.right, config.folder]);

  // Extract & sync stage background color to match the currently visible menu page(s)
  useEffect(() => {
    let cancelled = false;

    Promise.all(activePageUrls.map((u) => extractMenuPageTheme(u))).then((results) => {
      if (cancelled) return;
      const valid = results.filter((r): r is MenuPageTheme => r !== null);
      const blended = blendMenuPageThemes(valid);
      setPageTheme(blended);
      onPageThemeChange?.(blended);
    });

    return () => {
      cancelled = true;
    };
  }, [activePageUrls, onPageThemeChange]);

  const isLight = pageTheme ? pageTheme.isLight : config.isLightStage;
  const dynamicStageStyle = getMenuStageStyle(pageTheme, "stage");

  const pageLabel =
    displaySpread.left && displaySpread.right
      ? `${displaySpread.left}–${displaySpread.right} / ${config.pageCount}`
      : `${displaySpread.left ?? displaySpread.right ?? 1} / ${config.pageCount}`;

  const subtitle =
    locale === "vi"
      ? config.subtitleVi
      : locale === "en"
      ? config.subtitleEn
      : config.subtitleJp;

  // Determine static underlying left/right pages & turning 3D leaf during animation
  const fromSpread = turning ? spreads[turning.fromIdx] : spreads[safeIdx];
  const toSpread = turning ? spreads[turning.toIdx] : spreads[safeIdx];

  // For 2-page desktop portrait book:
  // - When NOT turning: left = fromSpread.left, right = fromSpread.right
  // - When turning NEXT: static left = fromSpread.left, static right = toSpread.right;
  //   turning leaf starts on right (0deg -> -180deg), front = fromSpread.right, back = toSpread.left
  // - When turning PREV: static left = toSpread.left, static right = fromSpread.right;
  //   turning leaf starts on left (0deg -> +180deg), front = fromSpread.left, back = toSpread.right
  const baseLeftPage = turning
    ? turning.dir === "next"
      ? fromSpread?.left ?? null
      : toSpread?.left ?? null
    : fromSpread?.left ?? null;

  const baseRightPage = turning
    ? turning.dir === "next"
      ? toSpread?.right ?? null
      : fromSpread?.right ?? null
    : fromSpread?.right ?? null;

  const leafFrontPage = turning
    ? turning.dir === "next"
      ? fromSpread?.right ?? null
      : fromSpread?.left ?? null
    : null;

  const leafBackPage = turning
    ? turning.dir === "next"
      ? toSpread?.left ?? null
      : toSpread?.right ?? null
    : null;

  const renderPageImg = (
    pageNum: number | null,
    side: "left" | "right" | "single",
    showSpineShadow = true
  ) => {
    if (!pageNum) return null;
    return (
      <div className="relative w-full h-full overflow-hidden">
        <img
          src={getMenuPageUrl(config.folder, pageNum)}
          alt={`${restaurantName} — Page ${pageNum}`}
          className="w-full h-full object-contain object-center block select-none"
          draggable={false}
        />
        {/* Realistic spine shading (hidden on standalone cover/back pages) */}
        {showSpineShadow && side === "left" && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black/40 via-black/12 to-transparent" />
        )}
        {showSpineShadow && side === "right" && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/40 via-black/12 to-transparent" />
        )}
      </div>
    );
  };

  // Single-page (Landscape Obanzai / Mobile) realistic peel
  const renderSinglePageBook = () => {
    const currentP = fromSpread?.right ?? 1;
    const targetP = toSpread?.right ?? 1;

    const singleMaxWidth = config.orientation === "landscape" ? "980px" : "500px";

    return (
      <div
        className="flipbook-book relative shadow-[0_28px_70px_-15px_rgba(0,0,0,0.58)]"
        style={{
          aspectRatio: config.aspectRatio,
          width: `min(100%, ${singleMaxWidth}, calc(${bookMaxHeight} * ${pageRatio}))`,
        }}
      >
        {/* Base underneath page */}
        <div
          className={`absolute inset-0 overflow-hidden ${
            isLight ? "bg-[#f8f4ec]" : "bg-[#111113]"
          }`}
        >
          {renderPageImg(turning ? (turning.dir === "next" ? targetP : currentP) : currentP, "single")}
          {turning && (
            <div className="pointer-events-none absolute inset-0 bg-black animate-under-shadow" />
          )}
        </div>

        {/* Turning physical leaf */}
        {turning && (
          <div
            className={`flipbook-leaf absolute inset-0 z-20 ${
              turning.dir === "next" ? "animate-leaf-next" : "animate-leaf-prev"
            }`}
          >
            {/* Front face */}
            <div
              className={`flipbook-face absolute inset-0 overflow-hidden shadow-2xl ${
                isLight ? "bg-[#f8f4ec]" : "bg-[#111113]"
              }`}
            >
              {renderPageImg(turning.dir === "next" ? currentP : targetP, "single")}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/0 via-white/35 to-black/25 animate-leaf-sheen" />
            </div>
            {/* Back face */}
            <div
              className={`flipbook-face-back absolute inset-0 overflow-hidden ${
                isLight ? "bg-[#eae3d4]" : "bg-[#18181b]"
              }`}
            >
              <div className="w-full h-full opacity-25">
                {renderPageImg(turning.dir === "next" ? currentP : targetP, "single")}
              </div>
            </div>
          </div>
        )}

        {/* Click zones (Left 35% -> Prev, Right 65% -> Next) */}
        {!turning && (
          <>
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIdx === 0}
              aria-label="Previous page"
              className="absolute inset-y-0 left-0 w-[35%] z-10 cursor-pointer disabled:cursor-default group"
            >
              {safeIdx > 0 && (
                <span className="pointer-events-none absolute bottom-3 left-3 w-8 h-8 border-l-2 border-b-2 border-white/0 group-hover:border-white/60 transition-colors" />
              )}
            </button>
            <button
              type="button"
              onClick={goNext}
              disabled={safeIdx >= spreads.length - 1}
              aria-label="Next page"
              className="absolute inset-y-0 right-0 w-[65%] z-10 cursor-pointer disabled:cursor-default group"
            >
              {safeIdx < spreads.length - 1 && (
                <span className="pointer-events-none absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-white/0 group-hover:border-white/60 transition-colors" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setZoomedPage(currentP)}
              title={locale === "vi" ? "Phóng to trang này" : "Zoom page"}
              className="absolute top-3 right-3 z-20 p-2 rounded-sm bg-black/55 hover:bg-[#c41e2a] text-white transition-colors cursor-pointer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    );
  };

  // 2-Page Desktop Portrait Book with true 0° -> ±180° center-spine leaf flip
  const renderTwoPageBook = () => {
    const isCoverClosed = !turning && !baseLeftPage && baseRightPage === 1;
    const pageThicknessLeft = Math.min(8, Math.floor((safeIdx / Math.max(1, spreads.length - 1)) * 8));
    const pageThicknessRight = Math.min(8, 8 - pageThicknessLeft);

    return (
      <div
        className={`flipbook-book relative grid grid-cols-2 transition-transform duration-500 ${
          isCoverClosed ? "-translate-x-[25%]" : "translate-x-0"
        }`}
        style={{
          width: `min(100%, 1040px, calc(${bookMaxHeight} * ${pageRatio * 2}))`,
        }}
      >
        {/* LEFT STATIC PAGE */}
        <div
          style={{
            aspectRatio: config.aspectRatio,
            boxShadow:
              baseLeftPage && pageThicknessLeft > 0
                ? `-${pageThicknessLeft}px 6px 0 -2px ${isLight ? "#e5ddd0" : "#1f1f24"}, -${pageThicknessLeft + 1}px 7px 24px rgba(0,0,0,0.45)`
                : undefined,
          }}
          className={`relative w-full overflow-hidden group ${
            baseLeftPage
              ? isLight
                ? "bg-[#f8f4ec]"
                : "bg-[#111113]"
              : "bg-transparent"
          }`}
        >
          {renderPageImg(baseLeftPage, "left", Boolean(baseRightPage || turning))}

          {/* Shadow cast on newly revealed left page when turning PREV */}
          {turning && turning.dir === "prev" && baseLeftPage && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/70 via-black/25 to-transparent animate-under-shadow" />
          )}

          {/* Click left page to turn back + subtle corner peel cue */}
          {!turning && baseLeftPage && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Turn to previous page"
                className="absolute inset-0 z-10 cursor-pointer"
              />
              {/* Bottom-left page curl hint on hover */}
              <div className="pointer-events-none absolute bottom-0 left-0 w-10 h-10 bg-gradient-to-tr from-black/35 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedPage(baseLeftPage);
                }}
                title={locale === "vi" ? "Phóng to trang trái" : "Zoom left page"}
                className="absolute top-3 left-3 z-20 p-2 rounded-sm bg-black/55 hover:bg-[#c41e2a] text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* RIGHT STATIC PAGE */}
        <div
          style={{
            aspectRatio: config.aspectRatio,
            boxShadow:
              baseRightPage && pageThicknessRight > 0
                ? `${pageThicknessRight}px 6px 0 -2px ${isLight ? "#e5ddd0" : "#1f1f24"}, ${pageThicknessRight + 1}px 7px 24px rgba(0,0,0,0.5)`
                : undefined,
          }}
          className={`relative w-full overflow-hidden group ${
            baseRightPage
              ? isLight
                ? "bg-[#f8f4ec]"
                : "bg-[#111113]"
              : "bg-transparent"
          }`}
        >
          {renderPageImg(baseRightPage, "right", Boolean(baseLeftPage || turning))}

          {/* Shadow cast on newly revealed right page when turning NEXT */}
          {turning && turning.dir === "next" && baseRightPage && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent animate-under-shadow" />
          )}

          {/* Click right page to turn forward + subtle corner peel cue */}
          {!turning && baseRightPage && (
            <>
              <button
                type="button"
                onClick={goNext}
                disabled={safeIdx >= spreads.length - 1}
                aria-label="Turn to next page"
                className="absolute inset-0 z-10 cursor-pointer disabled:cursor-default"
              />
              {safeIdx < spreads.length - 1 && (
                <div className="pointer-events-none absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-tl from-black/35 via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              )}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomedPage(baseRightPage);
                }}
                title={locale === "vi" ? "Phóng to trang phải" : "Zoom right page"}
                className="absolute top-3 right-3 z-20 p-2 rounded-sm bg-black/55 hover:bg-[#c41e2a] text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* 3D PHYSICAL TURNING LEAF (Overlays center spine, rotates full 0deg -> ±180deg) */}
        {turning && (
          <div
            className={`flipbook-leaf absolute top-0 bottom-0 w-1/2 z-30 pointer-events-none ${
              turning.dir === "next"
                ? "right-0 animate-leaf-next"
                : "left-0 animate-leaf-prev"
            }`}
          >
            {/* Front side of the turning sheet (visible 0deg -> 90deg) */}
            <div
              className={`flipbook-face absolute inset-0 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${
                isLight ? "bg-[#f8f4ec]" : "bg-[#111113]"
              }`}
            >
              {renderPageImg(leafFrontPage, turning.dir === "next" ? "right" : "left")}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/10 via-white/30 to-black/20 animate-leaf-sheen" />
            </div>

            {/* Back side of the turning sheet (visible 90deg -> 180deg, lands cleanly on opposite side) */}
            <div
              className={`flipbook-face-back absolute inset-0 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${
                isLight ? "bg-[#f8f4ec]" : "bg-[#111113]"
              }`}
            >
              {renderPageImg(leafBackPage, turning.dir === "next" ? "left" : "right")}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/10 via-white/25 to-black/15 animate-leaf-sheen" />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      style={dynamicStageStyle}
      className={`relative overflow-hidden w-full rounded-sm transition-[background-color,color,border-color] duration-700 py-3 sm:py-4 px-3 sm:px-6 lg:px-8 max-h-[calc(100dvh-96px)] flex flex-col justify-between ${
        pageTheme ? "" : config.stageBgClass
      } ${
        isLight
          ? "text-neutral-900 border border-neutral-900/15"
          : "text-neutral-100 border border-white/12"
      }`}
    >
      {/* Blurred Ambient Menu-Image Backdrop */}
      {activePageUrls.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
          {activePageUrls.length === 2 ? (
            <div className="absolute inset-0 grid grid-cols-2 scale-115 blur-2xl opacity-75">
              {activePageUrls.map((src, idx) => (
                <img
                  key={`${src}-${idx}`}
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ))}
            </div>
          ) : (
            <img
              key={activePageUrls[0]}
              src={activePageUrls[0]}
              alt=""
              className="absolute inset-0 w-full h-full object-cover scale-115 blur-2xl opacity-75"
            />
          )}
          <div
            className={`absolute inset-0 transition-colors duration-700 ${
              isLight ? "bg-white/35" : "bg-black/42"
            }`}
          />
        </div>
      )}

      {/* Top Bar: Subtitle & Page Counter */}
      <div className="relative z-10 w-full max-w-6xl mx-auto mb-2.5 sm:mb-3 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase min-w-0">
          <BookOpen className="w-4 h-4 shrink-0" style={{ color: config.accentColor }} />
          <span
            className={`truncate ${
              isLight ? "text-neutral-700 font-medium" : "text-neutral-300 font-medium"
            }`}
          >
            {subtitle}
          </span>
        </div>
        <div
          className={`px-3 py-1 text-xs font-semibold tracking-[0.16em] tabular-nums rounded-sm border shrink-0 ${
            isLight
              ? "bg-white/80 border-neutral-300 text-neutral-800"
              : "bg-black/50 border-white/15 text-neutral-200"
          }`}
        >
          {locale === "vi" ? "TRANG" : locale === "en" ? "PAGE" : "ページ"} {pageLabel}
        </div>
      </div>

      {/* Main 3D Flipbook Stage */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex-1 min-h-0 flex items-center justify-center">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIdx === 0 || !!turning}
          aria-label="Previous page"
          className={`hidden sm:flex absolute left-0 lg:-left-4 z-40 w-11 h-11 rounded-full items-center justify-center border transition-all cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
            isLight
              ? "bg-white/90 hover:bg-[#b91c1c] hover:text-white border-neutral-300 text-neutral-800 shadow-md"
              : "bg-black/70 hover:bg-[#c41e2a] border-white/20 text-white shadow-xl"
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flipbook-stage w-full flex items-center justify-center sm:px-14 overflow-visible">
          {isSinglePageMode ? renderSinglePageBook() : renderTwoPageBook()}
        </div>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={goNext}
          disabled={safeIdx >= spreads.length - 1 || !!turning}
          aria-label="Next page"
          className={`hidden sm:flex absolute right-0 lg:-right-4 z-40 w-11 h-11 rounded-full items-center justify-center border transition-all cursor-pointer disabled:opacity-25 disabled:cursor-not-allowed ${
            isLight
              ? "bg-white/90 hover:bg-[#b91c1c] hover:text-white border-neutral-300 text-neutral-800 shadow-md"
              : "bg-black/70 hover:bg-[#c41e2a] border-white/20 text-white shadow-xl"
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Scrubber & Prev/Next Controls */}
      <div className="relative z-10 w-full max-w-3xl mx-auto mt-2.5 sm:mt-3 space-y-1.5 shrink-0">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={safeIdx === 0 || !!turning}
            className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-sm border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 ${
              isLight
                ? "bg-white border-neutral-300 hover:border-[#b91c1c] text-neutral-800"
                : "bg-black/50 border-white/15 hover:border-red-500 text-neutral-200"
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">
              {locale === "vi" ? "Trang trước" : locale === "en" ? "Prev" : "前へ"}
            </span>
          </button>

          <input
            type="range"
            min={0}
            max={Math.max(0, spreads.length - 1)}
            value={activeDisplayIdx}
            onChange={(e) => startTurn(Number(e.target.value))}
            aria-label="Menu page slider"
            className="flex-1 h-1.5 rounded-lg appearance-none cursor-pointer accent-[#c41e2a]"
            style={{
              background: isLight ? "rgba(0,0,0,0.16)" : "rgba(255,255,255,0.18)",
            }}
          />

          <button
            type="button"
            onClick={goNext}
            disabled={safeIdx >= spreads.length - 1 || !!turning}
            className={`px-3 py-1.5 text-xs font-semibold tracking-wider uppercase rounded-sm border transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 ${
              isLight
                ? "bg-white border-neutral-300 hover:border-[#b91c1c] text-neutral-800"
                : "bg-black/50 border-white/15 hover:border-red-500 text-neutral-200"
            }`}
          >
            <span className="hidden sm:inline">
              {locale === "vi" ? "Trang sau" : locale === "en" ? "Next" : "次へ"}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p
          className={`text-center text-[11px] tracking-wider ${
            isLight ? "text-neutral-500" : "text-neutral-400"
          }`}
        >
          {locale === "vi"
            ? "Bấm trực tiếp vào trang trái / phải hoặc dùng phím mũi tên ← → để lật từng tờ menu"
            : locale === "en"
            ? "Click left / right page or press ← → arrow keys to turn each page"
            : "左右のページをクリック、または ← → キーでページをめくれます"}
        </p>
      </div>

      {/* Fullscreen Zoom Modal */}
      {zoomedPage !== null && (
        <div
          onClick={() => setZoomedPage(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomedPage(null)}
            aria-label="Close zoom"
            className="fixed top-5 right-5 z-50 p-2.5 rounded-full bg-white/10 hover:bg-[#c41e2a] text-white transition-colors cursor-pointer"
          >
            <Minimize2 className="w-5 h-5" />
          </button>
          <img
            src={getMenuPageUrl(config.folder, zoomedPage)}
            alt={`${restaurantName} — Page ${zoomedPage}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] max-w-[95vw] w-auto h-auto object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
