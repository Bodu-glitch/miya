"use client";

import React, { useState, useRef, useCallback } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  BookOpen,
  Navigation,
  ExternalLink,
  ArrowRight,
  X,
  Mail,
} from "lucide-react";
import { RESTAURANTS, getRestaurantBySlug } from "@/data/restaurants";
import { getMenuImageBook } from "@/data/menuImages";
import { FlipbookMenu } from "@/components/FlipbookMenu";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";
import { getMenuStageStyle, type MenuPageTheme } from "@/lib/extractMenuColor";

const COPY = {
  viewMenu: { vi: "Xem Thực Đơn", en: "View Menu", jp: "お品書きを見る" },
  directions: { vi: "Chỉ Đường", en: "Directions", jp: "アクセス" },
  menuEyebrow: { vi: "THỰC ĐƠN ĐẦY ĐỦ", en: "COMPLETE MENU", jp: "グランドメニュー" },
  menuHeading: { vi: "Lật Từng Trang Thực Đơn", en: "Flip Through Our Menu", jp: "お品書きをめくる" },
  galleryEyebrow: { vi: "KHÔNG GIAN QUÁN", en: "DINING SPACE", jp: "店舗空間" },
  galleryHeading: { vi: "Không Gian & Khoảnh Khắc Tại Quán", en: "Inside the Restaurant", jp: "店内の風景" },
  viewAllPhotos: { vi: "Xem tất cả", en: "View All", jp: "すべて見る" },
  locationEyebrow: { vi: "VỊ TRÍ NHÀ HÀNG", en: "RESTAURANT LOCATION", jp: "店舗情報・アクセス" },
  locationHeading: { vi: "Tìm Đường Đến Nhà Hàng", en: "Find Us in Saigon", jp: "アクセス・ご予約" },
  openMaps: { vi: "Mở Google Maps", en: "Open Google Maps", jp: "Googleマップで見る" },
};

export function RestaurantDetailView({ slug }: { slug: string }) {
  const { locale } = useLanguage();
  const restaurant = getRestaurantBySlug(slug) || RESTAURANTS[0];
  const bookConfig = getMenuImageBook(restaurant.slug);

  const [lightboxImg, setLightboxImg] = useState<string | null>(null);
  const [pageTheme, setPageTheme] = useState<MenuPageTheme | null>(null);
  const menuStageRef = useRef<HTMLDivElement | null>(null);

  const isLightStage = pageTheme ? pageTheme.isLight : bookConfig.isLightStage;
  const dynamicSectionStyle = getMenuStageStyle(pageTheme, "section");

  const scrollMenuToCenter = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = menuStageRef.current;
    if (!el) return;
    const navHeight = 80;
    const rect = el.getBoundingClientRect();
    const availableHeight = window.innerHeight - navHeight;
    const targetTop =
      window.scrollY +
      rect.top -
      navHeight -
      Math.max(0, (availableHeight - rect.height) / 2);
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  }, []);

  const previewPhotos = restaurant.gallery.slice(0, 4);

  return (
    <div className="w-full">
      {/* 1. BANNER */}
      <section className="relative min-h-[76vh] flex items-end bg-[#111113] text-[#F4EFE6] overflow-hidden pt-28 pb-16 sm:pb-20">
        <img
          src={restaurant.banner || restaurant.cover}
          alt={restaurant.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-[1.01]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111113] via-[#111113]/50 to-[#111113]/30" />

        {/* Subtle Kanji Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none font-jp text-[160px] sm:text-[240px] leading-none text-[#F4EFE6]/[0.05] absolute right-4 sm:right-12 top-24"
        >
          {restaurant.kanji}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 text-[10px] font-semibold tracking-[0.22em] uppercase bg-[#A61C24] text-[#F4EFE6]">
                {t(restaurant.accentBadge, locale)}
              </span>
              <span className="text-xs tracking-[0.18em] uppercase text-[#B08D57]">
                {t(restaurant.cuisineLabel, locale)}
              </span>
            </div>

            <div className="flex items-baseline gap-4 flex-wrap">
              <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-[0.04em] leading-[1.06]">
                {restaurant.name}
              </h1>
              <span className="font-jp text-xl sm:text-2xl text-[#B08D57] tracking-[0.25em]">
                {restaurant.kanji}
              </span>
            </div>

            <p className="text-base sm:text-lg text-[#F4EFE6]/85 leading-relaxed max-w-2xl">
              {t(restaurant.tagline, locale)}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#D6D0C6] pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#B08D57]" />
                {t(restaurant.hours, locale)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#B08D57]" />
                {restaurant.address}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="#flipbook-menu"
                onClick={scrollMenuToCenter}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.2em] uppercase bg-[#A61C24] hover:bg-[#8C151C] text-[#F4EFE6] transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t(COPY.viewMenu, locale)}</span>
              </a>
              <a
                href="#restaurant-location"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-xs font-semibold tracking-[0.18em] uppercase border border-[#F4EFE6]/25 hover:border-[#F4EFE6]/70 text-[#F4EFE6]/90 hover:text-[#F4EFE6] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{t(COPY.directions, locale)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THỰC ĐƠN (Flipbook Menu with dynamic solid outer color + blurred inner backdrop) */}
      <section
        id="flipbook-menu"
        style={dynamicSectionStyle}
        className={`py-14 lg:py-20 scroll-mt-20 transition-[background-color,color] duration-700 ${
          pageTheme ? "" : bookConfig.stageBgClass
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2.5">
            <div
              className={`text-[11px] font-semibold tracking-[0.26em] uppercase ${
                isLightStage ? "text-[#A61C24]" : "text-[#B08D57]"
              }`}
            >
              {t(COPY.menuEyebrow, locale)} • {restaurant.shortName}
            </div>
            <h2
              className={`font-editorial text-3xl sm:text-5xl font-semibold ${
                isLightStage ? "text-[#1A1918]" : "text-[#F4EFE6]"
              }`}
            >
              {t(COPY.menuHeading, locale)}
            </h2>
            <div className="vermilion-rule max-w-xs mx-auto pt-1" />
          </div>

          <div ref={menuStageRef}>
            <FlipbookMenu
              restaurantSlug={restaurant.slug}
              restaurantName={restaurant.name}
              onPageThemeChange={setPageTheme}
            />
          </div>
        </div>
      </section>

      {/* 3. VÀI HÌNH KHÔNG GIAN QUÁN + NÚT XEM TẤT CẢ */}
      <section className="surface-washi-deep text-[#1A1918] py-16 lg:py-20 border-y border-[#1A1918]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A61C24] mb-2">
                {t(COPY.galleryEyebrow, locale)} • {restaurant.shortName}
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A1918]">
                {t(COPY.galleryHeading, locale)}
              </h2>
            </div>
            <Link
              href={`/gallery?branch=${restaurant.slug}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase bg-[#A61C24] hover:bg-[#8C151C] text-white rounded-sm transition-colors self-start sm:self-auto"
            >
              <span>{t(COPY.viewAllPhotos, locale)}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {previewPhotos.map((imgSrc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg(imgSrc)}
                className="group relative aspect-[4/3] overflow-hidden border border-[#1A1918]/12 bg-[#111113] cursor-pointer"
              >
                <img
                  src={imgSrc}
                  alt={`${restaurant.name} space ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#111113]/0 group-hover:bg-[#111113]/20 transition-colors" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VỊ TRÍ NHÀ HÀNG (followed directly by Footer from layout.tsx) */}
      <section id="restaurant-location" className="surface-washi text-[#1A1918] py-16 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A61C24]">
                  {t(COPY.locationEyebrow, locale)}
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#1A1918]">
                  {t(COPY.locationHeading, locale)}
                </h2>
                <div className="w-12 h-[1px] bg-[#B08D57]" />
              </div>

              <div className="space-y-4 text-sm border-y border-[#1A1918]/12 py-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A61C24] shrink-0 mt-1" />
                  <span className="text-[#1A1918] leading-relaxed">{restaurant.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#A61C24] shrink-0" />
                  <a
                    href={restaurant.phoneHref}
                    className="font-editorial text-xl font-semibold text-[#1A1918] hover:text-[#A61C24] transition-colors"
                  >
                    {restaurant.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#A61C24] shrink-0" />
                  <span className="text-[#5A5650]">{t(restaurant.hours, locale)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#A61C24] shrink-0" />
                  <a
                    href={`mailto:${restaurant.email}`}
                    className="text-[#5A5650] hover:text-[#1A1918] transition-colors"
                  >
                    {restaurant.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={restaurant.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#1A1918] hover:bg-[#A61C24] text-[#F4EFE6] transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>{t(COPY.openMaps, locale)}</span>
                </a>
                <a
                  href={restaurant.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase border border-[#1A1918]/25 hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {restaurant.tiktokUrl && (
                  <a
                    href={restaurant.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase border border-[#1A1918]/25 hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
                  >
                    <span>TikTok</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7 min-h-[340px] border border-[#1A1918]/15 bg-[#EDE7DC] overflow-hidden">
              <iframe
                title={`Map of ${restaurant.name}`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  restaurant.mapEmbedQuery
                )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                className="w-full h-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 bg-[#111113]/92 flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxImg(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 border border-[#F4EFE6]/30 text-[#F4EFE6] hover:border-[#B08D57] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImg}
            alt={restaurant.name}
            className="max-h-[85vh] max-w-full object-contain border border-[#F4EFE6]/15"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
