"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, Phone, ArrowRight, BookOpen } from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

const COPY = {
  eyebrow: {
    vi: "DANH MỤC 5 NHÀ HÀNG MIYA GROUP",
    en: "MIYA GROUP — 5 DINING VENUES",
    jp: "MIYA GROUP 5店舗一覧",
  },
  title: {
    vi: "KHÁM PHÁ 5 KHÔNG GIAN ẨM THỰC",
    en: "EXPLORE OUR 5 RESTAURANTS",
    jp: "5つのダイニング空間",
  },
  subtitle: {
    vi: "Chọn một nhà hàng bên dưới để xem trọn vẹn thực đơn lật trang, hình ảnh không gian quán và vị trí bản đồ chi tiết.",
    en: "Select a restaurant below to explore its flipbook menu, dining space photos, and exact map location.",
    jp: "各店舗のページから、お品書き・店舗空間の写真・アクセス地図をご覧いただけます。",
  },
  exploreBtn: { vi: "Xem nhà hàng", en: "Explore Venue", jp: "店舗詳細を見る" },
  menuBtn: { vi: "Xem thực đơn", en: "View Menu", jp: "お品書き" },
};

export default function RestaurantsDirectoryPage() {
  const { locale } = useLanguage();

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Light Stone Editorial Header */}
      <section className="tex-light-stone text-neutral-900 pt-12 pb-10 border-b border-neutral-300/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="text-xs font-semibold tracking-[0.24em] uppercase text-[#b91c1c]">
            {t(COPY.eyebrow, locale)}
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold tracking-[0.12em] text-neutral-900 uppercase mt-2">
            {t(COPY.title, locale)}
          </h1>
          <div className="crimson-rule max-w-[140px] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-neutral-600 mt-4 leading-relaxed">
            {t(COPY.subtitle, locale)}
          </p>
        </div>
      </section>

      {/* 5-Restaurant Cards */}
      <section className="surface-washi text-[#1A1918] py-14 lg:py-20 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {RESTAURANTS.map((r, idx) => (
            <div
              key={r.slug}
              className="group bg-[#F8F4EC] border border-[#1A1918]/12 hover:border-[#A61C24]/70 transition-all shadow-sm hover:shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Banner Thumbnail */}
              <Link
                href={`/restaurants/${r.slug}`}
                className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto min-h-[240px] bg-[#111113] overflow-hidden block"
              >
                <img
                  src={r.banner || r.cover}
                  alt={r.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase bg-[#c41e2a] text-white">
                    0{idx + 1} • {t(r.districtLabel, locale)}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-red-200">
                    {t(r.accentBadge, locale)}
                  </span>
                  <span className="font-jp text-2xl text-white/85">{r.kanji}</span>
                </div>
              </Link>

              {/* Details */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={r.logo}
                      alt={r.shortName}
                      className="w-11 h-11 rounded-full object-cover border border-[#c41e2a]/60 shrink-0"
                    />
                    <div>
                      <Link
                        href={`/restaurants/${r.slug}`}
                        className="font-editorial text-2xl sm:text-3xl font-semibold text-[#1A1918] group-hover:text-[#c41e2a] transition-colors"
                      >
                        {r.name}
                      </Link>
                      <div className="text-xs tracking-[0.14em] uppercase text-[#B08D57] font-semibold">
                        {t(r.cuisineLabel, locale)}
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-[#5A5650] leading-relaxed">
                    {t(r.summary, locale)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#1A1918]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#c41e2a] shrink-0 mt-0.5" />
                      <span>{r.address}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#c41e2a] shrink-0 mt-0.5" />
                      <span>{t(r.hours, locale)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#c41e2a] shrink-0" />
                      <a href={r.phoneHref} className="font-semibold hover:text-[#c41e2a]">
                        {r.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#1A1918]/10">
                  <Link
                    href={`/restaurants/${r.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.18em] uppercase bg-[#c41e2a] hover:bg-[#a31621] text-white rounded-sm transition-colors"
                  >
                    <span>{t(COPY.exploreBtn, locale)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/restaurants/${r.slug}#flipbook-menu`}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.18em] uppercase border border-[#1A1918]/25 hover:border-[#c41e2a] text-[#1A1918] hover:text-[#c41e2a] rounded-sm transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t(COPY.menuBtn, locale)}</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
