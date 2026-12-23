"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { HeroSlider } from "@/components/HeroSlider";
import {
  RESTAURANTS,
  CULINARY_HIGHLIGHTS,
} from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_COPY, t } from "@/lib/i18n";

const SHOWCASE_COPY = {
  eyebrow: { vi: "HỆ THỐNG 5 NHÀ HÀNG", en: "FIVE DINING DESTINATIONS", jp: "5つのダイニング" },
  title: { vi: "BỐN SẮC THÁI, NĂM KHÔNG GIAN ĐỘC BẢN", en: "FOUR CONCEPTS, FIVE DISTINCT SANCTUARIES", jp: "4つの個性、5つの空間" },
  viewVenue: { vi: "Khám phá nhà hàng", en: "Explore Venue", jp: "店舗詳細へ" },
  viewFlipbook: { vi: "Thực đơn sách", en: "Flipbook Menu", jp: "お品書き" },
};

export default function HomePage() {
  const { locale } = useLanguage();
  const [activeVenueIdx, setActiveVenueIdx] = useState(0);
  const activeVenue = RESTAURANTS[activeVenueIdx];

  return (
    <div className="flex flex-col">
      {/* 1. HERO ZOOMSLIDER (Sakuri-Style Ken Burns Zoom-In & Crossfade) */}
      <HeroSlider />

      {/* 2. HỆ THỐNG 5 NHÀ HÀNG — Interactive 2-Column Showcase over Light Stone */}
      <section
        id="venues-showcase"
        className="tex-light-stone text-neutral-900 py-20 lg:py-28 border-t border-neutral-300/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.22em] text-[#b91c1c] uppercase">
              <span className="w-6 h-[2px] bg-[#c41e2a]" />
              <span>{t(SHOWCASE_COPY.eyebrow, locale)}</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.08em] text-neutral-900 uppercase mt-3 leading-snug">
              {t(SHOWCASE_COPY.title, locale)}
            </h2>
            <div className="w-16 h-0.5 bg-[#c41e2a] mt-5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Editorial List of 5 Venues */}
            <div className="lg:col-span-5 border-t border-neutral-300/90">
              {RESTAURANTS.map((r, idx) => {
                const isSelected = idx === activeVenueIdx;
                return (
                  <button
                    key={r.slug}
                    type="button"
                    onClick={() => setActiveVenueIdx(idx)}
                    className={`w-full text-left py-5 px-4 border-b border-neutral-300/90 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected
                        ? "glass-light-card border-l-2 border-l-[#c41e2a] shadow-sm"
                        : "hover:bg-white/50"
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-sm font-semibold tabular-nums tracking-wider ${
                          isSelected ? "text-[#c41e2a]" : "text-neutral-500"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="font-editorial text-2xl font-semibold tracking-wide text-neutral-900">
                            {r.name}
                          </span>
                          <span className="font-jp text-xs text-[#b91c1c]/80">
                            {r.kanji}
                          </span>
                        </div>
                        <div className="text-xs text-neutral-600 mt-0.5 truncate">
                          {t(r.districtLabel, locale)} • {t(r.cuisineLabel, locale)}
                        </div>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected
                          ? "text-[#c41e2a] translate-x-1"
                          : "text-neutral-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Framed Editorial Venue Preview */}
            <div className="lg:col-span-7 glass-light-card border border-neutral-300/80 rounded-sm overflow-hidden shadow-lg">
              <div className="relative aspect-[16/10] bg-[#111113] overflow-hidden">
                <img
                  src={activeVenue.banner || activeVenue.cover}
                  alt={activeVenue.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-white">
                  <div>
                    <span className="inline-block px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase bg-[#c41e2a] rounded-sm mb-2">
                      {t(activeVenue.accentBadge, locale)}
                    </span>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-wide">
                      {activeVenue.name}
                    </h3>
                  </div>
                  <span className="font-jp text-3xl text-red-300/90 hidden sm:block">
                    {activeVenue.kanji}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed min-h-[4.75rem]">
                  {t(activeVenue.summary, locale)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-800 pt-4 border-t border-neutral-300/80">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#c41e2a] shrink-0 mt-0.5" />
                    <span>{activeVenue.address}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#c41e2a] shrink-0 mt-0.5" />
                    <span>{t(activeVenue.hours, locale)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#c41e2a] shrink-0" />
                    <a href={activeVenue.phoneHref} className="font-semibold hover:text-[#c41e2a]">
                      {activeVenue.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <Sparkles className="w-3.5 h-3.5 text-[#c41e2a] shrink-0" />
                    <span className="text-neutral-600 truncate">{t(activeVenue.vibe, locale)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={`/restaurants/${activeVenue.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm shadow-sm transition-colors"
                  >
                    <span>{t(SHOWCASE_COPY.viewVenue, locale)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/menu?branch=${activeVenue.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase border border-neutral-400 hover:border-[#c41e2a] text-neutral-800 hover:text-[#c41e2a] rounded-sm transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t(SHOWCASE_COPY.viewFlipbook, locale)}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CULINARY HIGHLIGHTS (Original 3x2 Square Grid over Dark Basalt Slate) */}
      <section className="tex-dark-slate py-20 lg:py-28 relative overflow-hidden border-t border-red-900/40">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 w-[460px] h-[460px] opacity-20"
          viewBox="0 0 400 400"
          fill="none"
        >
          {[180, 160, 140, 120, 100].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="#c41e2a" strokeWidth="1" />
          ))}
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 bottom-10 w-[520px] h-[520px] opacity-15"
          viewBox="0 0 400 400"
          fill="none"
        >
          {[190, 170, 150, 130, 110].map((r) => (
            <circle key={r} cx="200" cy="200" r={r} stroke="#e12635" strokeWidth="1" />
          ))}
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs tracking-[0.26em] text-red-400 uppercase font-semibold">
              {t(SITE_COPY.culinarySection.eyebrow, locale)}
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.22em] text-white uppercase mt-3">
              {t(SITE_COPY.culinarySection.title, locale)}
            </h2>
            <div className="crimson-rule max-w-[140px] mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9">
            {CULINARY_HIGHLIGHTS.map((item) => (
              <Link
                key={item.id}
                href={`/menu?category=${item.category}`}
                className="group block text-center"
              >
                <div className="relative aspect-square overflow-hidden rounded-sm border border-white/10 group-hover:border-red-500/80 shadow-2xl transition-all">
                  <img
                    src={item.image}
                    alt={t(item.title, locale)}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15 opacity-70 group-hover:opacity-45 transition-opacity" />
                  <div className="absolute bottom-3 left-3 right-3 text-left">
                    <span className="inline-block px-2.5 py-1 text-[10px] tracking-[0.18em] uppercase bg-black/75 border border-red-800/60 text-red-300 rounded-sm">
                      {t(item.subtitle, locale)}
                    </span>
                  </div>
                </div>
                <h3 className="font-editorial text-xl tracking-[0.2em] text-neutral-200 group-hover:text-red-400 uppercase mt-4 transition-colors">
                  {t(item.title, locale)}
                </h3>
              </Link>
            ))}
          </div>

          <div className="text-center mt-14">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase bg-[#c41e2a] hover:bg-[#e12635] text-white rounded-sm shadow-[0_8px_25px_rgba(196,30,42,0.4)] transition-all"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t(SITE_COPY.culinarySection.cta, locale)}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. GALLERY PREVIEW (Original THƯ VIỆN ẢNH — Light Textured Stone Band) */}
      <section className="tex-light-stone text-neutral-900 py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs tracking-[0.26em] text-[#b91c1c] uppercase font-semibold">
              {t(SITE_COPY.gallerySection.eyebrow, locale)}
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.22em] text-neutral-900 uppercase mt-3">
              {t(SITE_COPY.gallerySection.title, locale)}
            </h2>
            <div className="crimson-rule max-w-[140px] mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              {
                title: { vi: "Không Gian 5 Nhà Hàng", en: "5 Dining Spaces", jp: "5店舗の空間" },
                desc: {
                  vi: "Từ quầy gỗ ấm cúng tại Phố Nhật Lê Thánh Tôn đến ánh nến lãng mạn tại Barrio Bình Thạnh.",
                  en: "From warm timber counters in Little Tokyo to candlelit wine tables in Binh Thanh.",
                  jp: "レタントン通りの和空間からキャンドル灯るビストロまで。",
                },
                image: "/images/restaurants/obanzai/cover.png",
              },
              {
                title: { vi: "Tinh Hoa Sushi & Sashimi", en: "Sushi & Sashimi Craft", jp: "寿司・刺身の技" },
                desc: {
                  vi: "Hải sản tươi tuyển chọn mỗi ngày cùng kỹ nghệ cắt lát và nắm cơm chuẩn Nhật.",
                  en: "Daily selected seafood prepared with precision knife work and warm shari rice.",
                  jp: "毎日仕入れる新鮮な海の幸と熟練の職人技。",
                },
                image: "/images/gallery/food-sushi-1.jpg",
              },
              {
                title: { vi: "Sake, Vang & Món Nướng", en: "Sake, Wine & Grill", jp: "銘酒と焼き物" },
                desc: {
                  vi: "Sự kết hợp hoàn hảo giữa Sake Junmai, rượu vang tuyển chọn, Wagyu và BBQ Nhật Bản.",
                  en: "Harmonious pairings of Junmai sake, curated wines, Wagyu and Japanese BBQ.",
                  jp: "純米酒や厳選ワインと楽しむ和牛・本格BBQ。",
                },
                image: "/images/restaurants/barrio/food-1.jpg",
              },
            ].map((card, i) => (
              <Link
                key={i}
                href="/gallery"
                className="group glass-light-card border border-neutral-300/80 rounded-sm overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={card.image}
                    alt={t(card.title, locale)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="font-editorial text-2xl font-semibold text-neutral-900 group-hover:text-[#c41e2a] transition-colors">
                    {t(card.title, locale)}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                    {t(card.desc, locale)}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3 text-xs font-semibold tracking-[0.18em] uppercase border-2 border-[#c41e2a] text-[#c41e2a] hover:bg-[#c41e2a] hover:text-white rounded-sm transition-colors"
            >
              <span>{t(SITE_COPY.gallerySection.viewGallery, locale)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Japanese-inspired bold ornamental divider sharing the same background */}
        <div
          aria-hidden="true"
          className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 my-16 flex items-center justify-center gap-4"
        >
          {/* Left tapered crimson-ink line + diamond finial */}
          <div className="flex-1 flex items-center">
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-neutral-700/75 to-[#c41e2a]" />
            <span className="w-2 h-2 rotate-45 bg-[#c41e2a] shrink-0 -ml-1" />
          </div>

          {/* Center Japanese Kamon / Kumiko Crest */}
          <div className="flex items-center gap-3 shrink-0">
            <svg className="w-7 h-4 text-[#b91c1c]" viewBox="0 0 28 16" fill="none">
              <path d="M2 8 Q7 2 14 8 Q21 14 26 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8 Q7 14 14 8 Q21 2 26 8" stroke="#262626" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            </svg>

            <div className="relative w-11 h-11 flex items-center justify-center">
              <div className="absolute inset-0 rotate-45 border-2 border-[#c41e2a] bg-white/80 shadow-sm" />
              <div className="absolute inset-1.5 rotate-45 border border-neutral-800/70" />
              <span className="relative font-jp text-sm font-bold text-[#b91c1c] leading-none">
                宮
              </span>
            </div>

            <svg className="w-7 h-4 text-[#b91c1c]" viewBox="0 0 28 16" fill="none">
              <path d="M2 8 Q7 14 14 8 Q21 2 26 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8 Q7 2 14 8 Q21 14 26 8" stroke="#262626" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            </svg>
          </div>

          {/* Right diamond finial + tapered crimson-ink line */}
          <div className="flex-1 flex items-center">
            <span className="w-2 h-2 rotate-45 bg-[#c41e2a] shrink-0 -mr-1" />
            <div className="h-[2px] w-full bg-gradient-to-l from-transparent via-neutral-700/75 to-[#c41e2a]" />
          </div>
        </div>

        {/* 5. RESTAURANT SYSTEM CREST STRIP (Shared Light Stone BG) */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.22em] text-[#b91c1c] uppercase">
              {t(SITE_COPY.restaurantsSection.eyebrow, locale)}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {RESTAURANTS.map((r) => (
              <Link
                key={r.slug}
                href={`/restaurants/${r.slug}`}
                className="glass-light-card border border-neutral-300/80 hover:border-[#c41e2a] rounded-sm p-4 flex flex-col items-center text-center gap-2.5 shadow-sm hover:shadow-md transition-all group"
              >
                <img
                  src={r.logo}
                  alt={r.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-neutral-300 group-hover:border-[#c41e2a] transition-colors"
                />
                <div className="text-xs font-bold tracking-[0.1em] text-neutral-900 uppercase">
                  {r.shortName}
                </div>
                <div className="text-[11px] text-neutral-600 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#c41e2a]" />
                  <span>{t(r.districtLabel, locale)}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
