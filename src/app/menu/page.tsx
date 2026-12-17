"use client";

import React, { useState, useEffect, useRef, useCallback, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MapPin, Phone, Clock, ExternalLink, Images } from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";
import { getMenuImageBook } from "@/data/menuImages";
import { FlipbookMenu } from "@/components/FlipbookMenu";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { getMenuStageStyle, type MenuPageTheme } from "@/lib/extractMenuColor";

const COPY = {
  eyebrow: {
    vi: "THỰC ĐƠN HỆ THỐNG MIYA GROUP",
    en: "MIYA GROUP MENUS",
    jp: "MIYA GROUP お品書き",
  },
  title: {
    vi: "TINH HOA ẨM THỰC NĂM NHÀ HÀNG",
    en: "CULINARY ARTISTRY ACROSS FIVE VENUES",
    jp: "五つのダイニングが紡ぐお品書き",
  },
  viewingBadge: {
    vi: "Đang xem",
    en: "Viewing",
    jp: "閲覧中",
  },
  facebookBtn: {
    vi: "Facebook nhà hàng",
    en: "Restaurant Facebook",
    jp: "公式Facebook",
  },
  spaceBtn: {
    vi: "Xem không gian quán",
    en: "View Dining Space",
    jp: "店舗空間を見る",
  },
};

function MenuPageContent() {
  const { locale } = useLanguage();
  const searchParams = useSearchParams();
  const initialBranch = searchParams.get("branch");

  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialBranch && RESTAURANTS.some((r) => r.slug === initialBranch)
      ? initialBranch
      : RESTAURANTS[0].slug
  );
  const [pageTheme, setPageTheme] = useState<MenuPageTheme | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const headerSectionRef = useRef<HTMLElement | null>(null);
  const selectorRef = useRef<HTMLDivElement | null>(null);
  const menuStageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = selectorRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "-80px 0px 0px 0px",
        threshold: 0,
      }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollMenuToCenter = useCallback(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const el = menuStageRef.current;
        if (!el) return;
        const navHeight = 80; // sticky Navbar (h-20) — matches FlipbookMenu.scrollSelfToCenter
        const rect = el.getBoundingClientRect();
        const availableHeight = window.innerHeight - navHeight;
        let targetTop = Math.max(
          0,
          window.scrollY + rect.top - navHeight - Math.max(0, (availableHeight - rect.height) / 2)
        );
        // Ensure we scroll cleanly past the top header section so the sticky switcher bar always shows
        if (headerSectionRef.current) {
          const headerBottomDoc =
            window.scrollY + headerSectionRef.current.getBoundingClientRect().bottom;
          targetTop = Math.max(targetTop, headerBottomDoc - navHeight + 2);
        }
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      });
    });
  }, []);

  useEffect(() => {
    if (initialBranch && RESTAURANTS.some((r) => r.slug === initialBranch)) {
      setSelectedSlug(initialBranch);
      scrollMenuToCenter();
    }
  }, [initialBranch, scrollMenuToCenter]);

  const handleSelectRestaurant = (slug: string) => {
    setSelectedSlug(slug);
    scrollMenuToCenter();
  };

  const restaurant =
    RESTAURANTS.find((r) => r.slug === selectedSlug) || RESTAURANTS[0];
  const bookConfig = getMenuImageBook(restaurant.slug);
  const isLightStage = pageTheme ? pageTheme.isLight : bookConfig.isLightStage;
  const dynamicSectionStyle = getMenuStageStyle(pageTheme, "section");

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Sticky Quick-Switch Bar directly below Navbar when scrolled into the Menu */}
      <div
        className={`fixed top-20 inset-x-0 z-40 bg-[#111114]/95 backdrop-blur-md border-b border-[#B08D57]/35 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-300 ${
          showStickyBar
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar">
            {RESTAURANTS.map((r, idx) => {
              const active = r.slug === selectedSlug;
              return (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => handleSelectRestaurant(r.slug)}
                  className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                    active
                      ? "bg-[#c41e2a] border-[#c41e2a] text-white shadow-[0_0_16px_rgba(196,30,42,0.45)]"
                      : "bg-white/5 border-white/15 text-neutral-300 hover:border-[#B08D57]/70 hover:text-white"
                  }`}
                >
                  <span
                    className={`font-editorial text-[10px] tabular-nums ${
                      active ? "text-[#E5C687]" : "text-neutral-500"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{r.shortName}</span>
                  <span
                    className={`font-jp text-[10px] hidden md:inline ${
                      active ? "text-red-100" : "text-[#B08D57]/80"
                    }`}
                  >
                    {r.kanji}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact Light Header + 5-Branch Switcher */}
      <section
        ref={headerSectionRef}
        className="tex-light-stone text-neutral-900 pt-10 pb-8 border-b border-neutral-300/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#b91c1c]">
              {t(COPY.eyebrow, locale)}
            </div>
            <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-[0.12em] text-neutral-900 uppercase mt-2">
              {t(COPY.title, locale)}
            </h1>
            <div className="crimson-rule max-w-[140px] mx-auto mt-4" />
          </div>

          {/* 5-Branch Centered Logo Crest Selector (Matching Home Crest Strip) */}
          <div ref={selectorRef} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {RESTAURANTS.map((r) => {
              const active = r.slug === selectedSlug;
              return (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => handleSelectRestaurant(r.slug)}
                  className={`relative rounded-sm p-5 flex flex-col items-center text-center gap-2.5 transition-all cursor-pointer group ${
                    active
                      ? "bg-white border-2 border-[#c41e2a] shadow-md"
                      : "glass-light-card border border-neutral-300/80 hover:border-[#c41e2a] shadow-sm hover:shadow-md"
                  }`}
                >
                  <img
                    src={r.logo}
                    alt={r.name}
                    className={`w-16 h-16 rounded-full object-cover border-2 transition-colors ${
                      active
                        ? "border-[#c41e2a]"
                        : "border-neutral-300 group-hover:border-[#c41e2a]"
                    }`}
                  />
                  <div
                    className={`text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                      active ? "text-[#c41e2a]" : "text-neutral-900 group-hover:text-[#c41e2a]"
                    }`}
                  >
                    {r.shortName}
                  </div>
                  <div className="text-[11px] text-neutral-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#c41e2a]" />
                    <span>{t(r.districtLabel, locale)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Menu Stage — Full viewport height below Navbar + Sticky Switcher Bar (Venue Info + FlipbookMenu together, Footer stays below) */}
      <section
        style={dynamicSectionStyle}
        className={`flex-1 transition-[background-color,color] duration-700 ${
          pageTheme ? "" : bookConfig.stageBgClass
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100dvh-80px)] flex flex-col justify-center gap-4 pt-16 pb-8">
          {/* Selected Venue Info Bar + 2 Buttons: Facebook + Không gian quán */}
          <div
            className={`px-4 py-3.5 sm:px-5 sm:py-4 rounded-sm border flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors duration-700 ${
              isLightStage
                ? "bg-white/75 border-neutral-900/15 text-neutral-900"
                : "bg-black/45 border-white/12 text-white"
            }`}
          >
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-3">
                <img
                  src={restaurant.logo}
                  alt={restaurant.shortName}
                  className="w-10 h-10 rounded-full object-cover border border-[#c41e2a]/70 shrink-0"
                />
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-wide">
                      {restaurant.name}
                    </h2>
                    <span
                      className={`font-jp text-sm ${
                        isLightStage ? "text-[#b91c1c]" : "text-red-400"
                      }`}
                    >
                      {restaurant.kanji}
                    </span>
                  </div>
                  <div
                    className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs mt-1 ${
                      isLightStage ? "text-neutral-600" : "text-neutral-300"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#c41e2a]" />
                      {restaurant.address}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#c41e2a]" />
                      {t(restaurant.hours, locale)}
                    </span>
                    <a
                      href={restaurant.phoneHref}
                      className="inline-flex items-center gap-1 font-semibold hover:text-[#c41e2a]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#c41e2a]" />
                      {restaurant.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 Action Buttons: 1. Facebook nhà hàng | 2. Xem không gian quán */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={restaurant.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1877F2] hover:bg-[#1464cc] text-white rounded-sm shadow-sm transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{t(COPY.facebookBtn, locale)}</span>
              </a>
              <Link
                href={`/gallery?branch=${restaurant.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm shadow-sm transition-colors"
              >
                <Images className="w-3.5 h-3.5" />
                <span>{t(COPY.spaceBtn, locale)}</span>
              </Link>
            </div>
          </div>

          {/* Real-Image Page-Flip Menu */}
          <div ref={menuStageRef} id="flipbook-menu" className="scroll-mt-32">
            <FlipbookMenu
              restaurantSlug={restaurant.slug}
              restaurantName={restaurant.name}
              onPageThemeChange={setPageTheme}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0B0B0D]" />}>
      <MenuPageContent />
    </Suspense>
  );
}
