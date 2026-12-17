"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { X, ZoomIn, MapPin, BookOpen, ExternalLink } from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

interface SpacePhoto {
  src: string;
  branchSlug: string;
  branchName: string;
  district: string;
  address: string;
  caption: string;
}

const COPY = {
  eyebrow: {
    vi: "HỆ THỐNG 5 CHI NHÁNH TP.HCM",
    en: "5 DINING DESTINATIONS IN SAIGON",
    jp: "ホーチミン市内 5店舗の空間",
  },
  title: {
    vi: "KHÔNG GIAN QUÁN",
    en: "OUR DINING SPACES",
    jp: "店舗空間ギャラリー",
  },
  subtitle: {
    vi: "Khám phá không gian ấm cúng, quầy bar và phòng riêng tại 5 nhà hàng thuộc hệ thống Miya Group.",
    en: "Explore the intimate timber counters, candlelit bistro tables, and private dining rooms across all 5 Miya Group venues.",
    jp: "木の温もりあふれるカウンターから個室、キャンドル灯るビストロ空間まで5店舗の雰囲気をご覧ください。",
  },
  allVenues: { vi: "Tất cả 5 quán", en: "All 5 Venues", jp: "全5店舗" },
  viewMenu: { vi: "Xem thực đơn", en: "View Menu", jp: "お品書き" },
  facebook: { vi: "Facebook", en: "Facebook", jp: "Facebook" },
};

function DiningSpacesContent() {
  const { locale } = useLanguage();
  const searchParams = useSearchParams();
  const initialBranch = searchParams.get("branch");

  const [selectedSlug, setSelectedSlug] = useState<string>(
    initialBranch && RESTAURANTS.some((r) => r.slug === initialBranch)
      ? initialBranch
      : "all"
  );
  const [lightbox, setLightbox] = useState<SpacePhoto | null>(null);

  useEffect(() => {
    if (initialBranch && RESTAURANTS.some((r) => r.slug === initialBranch)) {
      setSelectedSlug(initialBranch);
    }
  }, [initialBranch]);

  const allPhotos: SpacePhoto[] = RESTAURANTS.flatMap((r) => {
    const uniqueSrcs = Array.from(new Set([r.cover, ...r.gallery]));
    return uniqueSrcs.map((src, idx) => ({
      src,
      branchSlug: r.slug,
      branchName: r.name,
      district: t(r.districtLabel, locale),
      address: r.address,
      caption: `${r.name} — ${t(r.districtLabel, locale)} (#${idx + 1})`,
    }));
  });

  const filteredPhotos =
    selectedSlug === "all"
      ? allPhotos.filter(
          (item, index, arr) => arr.findIndex((x) => x.src === item.src) === index
        )
      : allPhotos.filter((item) => item.branchSlug === selectedSlug);

  const activeRestaurant =
    selectedSlug !== "all"
      ? RESTAURANTS.find((r) => r.slug === selectedSlug)
      : undefined;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header + 5-Venue Filter */}
      <section className="tex-dark-slate text-white py-14 lg:py-20 border-b border-red-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="text-xs font-semibold tracking-[0.26em] text-red-400 uppercase">
              {t(COPY.eyebrow, locale)}
            </div>
            <h1 className="font-editorial text-4xl sm:text-5xl font-semibold tracking-[0.18em] text-white uppercase mt-3">
              {t(COPY.title, locale)}
            </h1>
            <div className="crimson-rule max-w-[140px] mx-auto my-5" />
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {t(COPY.subtitle, locale)}
            </p>
          </div>

          {/* Filter Pills for All + 5 Restaurants */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => setSelectedSlug("all")}
              className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm border transition-all cursor-pointer ${
                selectedSlug === "all"
                  ? "bg-[#c41e2a] border-[#c41e2a] text-white shadow-md"
                  : "bg-black/45 border-white/15 text-neutral-300 hover:border-red-500"
              }`}
            >
              {t(COPY.allVenues, locale)}
            </button>
            {RESTAURANTS.map((r) => (
              <button
                key={r.slug}
                type="button"
                onClick={() => setSelectedSlug(r.slug)}
                className={`px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm border transition-all cursor-pointer ${
                  selectedSlug === r.slug
                    ? "bg-[#c41e2a] border-[#c41e2a] text-white shadow-md"
                    : "bg-black/45 border-white/15 text-neutral-300 hover:border-red-500"
                }`}
              >
                {r.shortName}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Space Photos Grid */}
      <section className="tex-light-stone text-neutral-900 flex-1 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Selected Branch Quick Info Banner */}
          {activeRestaurant && (
            <div className="glass-light-card border border-neutral-300/90 rounded-sm p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-4">
                <img
                  src={activeRestaurant.logo}
                  alt={activeRestaurant.shortName}
                  className="w-12 h-12 rounded-full object-cover border border-[#c41e2a]/70 shrink-0"
                />
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-neutral-900">
                    {activeRestaurant.name}
                  </h2>
                  <p className="text-xs text-neutral-600 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#c41e2a] shrink-0" />
                    <span>{activeRestaurant.address}</span>
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href={`/menu?branch=${activeRestaurant.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t(COPY.viewMenu, locale)}</span>
                </Link>
                <a
                  href={activeRestaurant.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#1877F2] hover:bg-[#1464cc] text-white rounded-sm transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{t(COPY.facebook, locale)}</span>
                </a>
              </div>
            </div>
          )}

          {/* Photo Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((img, idx) => (
              <button
                key={`${img.branchSlug}-${idx}`}
                type="button"
                onClick={() => setLightbox(img)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-neutral-300/90 hover:border-[#c41e2a] bg-black shadow-md hover:shadow-xl text-left cursor-pointer transition-all"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/55 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="text-[10px] tracking-[0.2em] text-red-400 uppercase font-semibold">
                    {img.district}
                  </div>
                  <div className="font-editorial text-xl tracking-wide mt-0.5">
                    {img.branchName}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="fixed top-5 right-5 z-50 p-2.5 rounded-full bg-white/10 hover:bg-[#c41e2a] text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={lightbox.src}
              alt={lightbox.caption}
              className="max-h-[82vh] w-auto max-w-full object-contain rounded-sm shadow-2xl"
            />
            <div className="text-center text-white">
              <div className="font-editorial text-2xl">{lightbox.branchName}</div>
              <div className="text-xs text-neutral-400 mt-1">{lightbox.address}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={<div className="min-h-screen tex-dark-slate" />}>
      <DiningSpacesContent />
    </Suspense>
  );
}
