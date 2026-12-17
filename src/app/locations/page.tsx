"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  BookOpen,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

const COPY = {
  eyebrow: { vi: "VỊ TRÍ 5 CƠ SỞ TẠI TP.HCM", en: "5 LOCATIONS IN HO CHI MINH CITY", jp: "ホーチミン市内の5店舗" },
  title: { vi: "Bản Đồ & Địa Chỉ Nhà Hàng", en: "Our Saigon Locations", jp: "店舗一覧・アクセス" },
  subtitle: {
    vi: "Hiện diện tại Phố Nhật Lê Thánh Tôn, trung tâm Bến Thành (Quận 1) và khu ẩm thực Bình Thạnh.",
    en: "Located across Little Tokyo Le Thanh Ton, central Ben Thanh (District 1), and Binh Thanh's dining quarter.",
    jp: "レタントン日本人街、ベンタイン中心部（1区）、ビンタイン区にて皆様をお迎えします。",
  },
  all: { vi: "Tất cả (5)", en: "All Venues (5)", jp: "すべて (5)" },
  d1: { vi: "Quận 1 (3)", en: "District 1 (3)", jp: "1区 (3)" },
  bt: { vi: "Bình Thạnh (2)", en: "Binh Thanh (2)", jp: "ビンタイン区 (2)" },
  details: { vi: "Trang nhà hàng", en: "Venue Details", jp: "店舗詳細" },
  menu: { vi: "Thực đơn", en: "Menu", jp: "メニュー" },
  reserve: { vi: "Đặt bàn", en: "Reserve", jp: "予約" },
  directions: { vi: "Chỉ đường", en: "Google Maps", jp: "地図" },
};

export default function LocationsPage() {
  const { locale } = useLanguage();
  const [districtFilter, setDistrictFilter] = useState<"all" | "district-1" | "binh-thanh">("all");

  const filtered =
    districtFilter === "all"
      ? RESTAURANTS
      : RESTAURANTS.filter((r) => r.district === districtFilter);

  return (
    <div className="w-full">
      {/* Header */}
      <section className="surface-washi text-[#1A1918] py-16 border-b border-[#1A1918]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A61C24]">
                {t(COPY.eyebrow, locale)}
              </div>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold text-[#1A1918]">
                {t(COPY.title, locale)}
              </h1>
              <p className="text-sm sm:text-base text-[#5A5650] leading-relaxed">
                {t(COPY.subtitle, locale)}
              </p>
            </div>

            {/* District Filter */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: COPY.all },
                  { id: "district-1", label: COPY.d1 },
                  { id: "binh-thanh", label: COPY.bt },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setDistrictFilter(tab.id)}
                  className={`px-4 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                    districtFilter === tab.id
                      ? "bg-[#1A1918] border-[#1A1918] text-[#F4EFE6]"
                      : "bg-[#F8F4EC] border-[#1A1918]/18 text-[#5A5650] hover:border-[#A61C24] hover:text-[#1A1918]"
                  }`}
                >
                  {t(tab.label, locale)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Venues List */}
      <section className="surface-washi-deep text-[#1A1918] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {filtered.map((r) => (
            <div
              key={r.slug}
              className="bg-[#F6F2EB] border border-[#1A1918]/14 grid grid-cols-1 lg:grid-cols-12 overflow-hidden"
            >
              {/* Venue Cover */}
              <div className="lg:col-span-4 relative min-h-[240px] bg-[#111113] overflow-hidden">
                <img
                  src={r.cover}
                  alt={r.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] uppercase bg-[#111113]/88 text-[#F4EFE6]">
                  {t(r.districtLabel, locale)}
                </span>
              </div>

              {/* Details */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      href={`/restaurants/${r.slug}`}
                      className="font-editorial text-3xl font-semibold text-[#1A1918] hover:text-[#A61C24] transition-colors"
                    >
                      {r.name}
                    </Link>
                    <span className="font-jp text-sm text-[#B08D57] shrink-0">
                      {r.kanji}
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#A61C24] uppercase tracking-[0.14em]">
                    {t(r.cuisineLabel, locale)}
                  </div>
                  <p className="text-xs sm:text-sm text-[#5A5650] leading-relaxed">
                    {t(r.summary, locale)}
                  </p>
                </div>

                <div className="space-y-2.5 text-xs border-t border-[#1A1918]/10 pt-4">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#A61C24] shrink-0 mt-0.5" />
                    <span className="text-[#1A1918]">{r.address}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-[#A61C24] shrink-0" />
                    <span className="text-[#5A5650]">{t(r.hours, locale)}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#A61C24] shrink-0" />
                    <a
                      href={r.phoneHref}
                      className="font-semibold text-sm text-[#1A1918] hover:text-[#A61C24]"
                    >
                      {r.phone}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link
                    href={`/restaurants/${r.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase bg-[#1A1918] hover:bg-[#A61C24] text-[#F4EFE6] transition-colors"
                  >
                    <span>{t(COPY.details, locale)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/menu?branch=${r.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase border border-[#1A1918]/20 hover:border-[#A61C24] hover:text-[#A61C24] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t(COPY.menu, locale)}</span>
                  </Link>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="lg:col-span-3 min-h-[240px] border-t lg:border-t-0 lg:border-l border-[#1A1918]/12 flex flex-col bg-[#EDE7DC]">
                <iframe
                  title={`Map of ${r.name}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    r.mapEmbedQuery
                  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
                  className="w-full flex-1 min-h-[200px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  href={r.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-[#1A1918] hover:bg-[#A61C24] text-[#F4EFE6] text-[10px] font-semibold tracking-[0.18em] uppercase flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3 h-3" />
                  <span>{t(COPY.directions, locale)}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
