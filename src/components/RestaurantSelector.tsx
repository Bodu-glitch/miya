"use client";

import React from "react";
import { MapPin, Check } from "lucide-react";
import { RESTAURANTS, type Restaurant } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { t } from "@/lib/i18n";

interface RestaurantSelectorProps {
  selectedSlug: string;
  onSelect: (slug: string) => void;
  allowAll?: boolean;
  allLabel?: { vi: string; en: string; jp: string };
}

export function RestaurantSelector({
  selectedSlug,
  onSelect,
  allowAll = false,
  allLabel = { vi: "Tất cả 5 nhà hàng", en: "All 5 Restaurants", jp: "全5店舗" },
}: RestaurantSelectorProps) {
  const { locale } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-red-400">
          {locale === "vi"
            ? "CHỌN NHÀ HÀNG TRONG HỆ THỐNG MIYA GROUP"
            : locale === "en"
            ? "SELECT A MIYA GROUP RESTAURANT"
            : "MIYA GROUP 店舗を選択"}
        </span>
        {allowAll && (
          <button
            type="button"
            onClick={() => onSelect("all")}
            className={`px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase rounded-sm border transition-all cursor-pointer ${
              selectedSlug === "all"
                ? "bg-[#c41e2a] border-[#c41e2a] text-white"
                : "bg-black/50 border-white/20 text-neutral-300 hover:border-red-500"
            }`}
          >
            {t(allLabel, locale)}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {RESTAURANTS.map((r: Restaurant) => {
          const active = selectedSlug === r.slug;
          return (
            <button
              key={r.slug}
              type="button"
              onClick={() => onSelect(r.slug)}
              className={`group relative overflow-hidden rounded-sm border text-left p-3.5 transition-all cursor-pointer ${
                active
                  ? "border-red-500 bg-gradient-to-br from-[#3b0b10]/90 via-black/85 to-black/95 shadow-[0_0_24px_rgba(196,30,42,0.35)]"
                  : "border-white/15 bg-black/60 hover:border-red-700/70 hover:bg-black/80"
              }`}
            >
              {/* Active crimson top bar */}
              <div
                className={`absolute inset-x-0 top-0 h-0.5 transition-all ${
                  active ? "bg-[#e12635]" : "bg-transparent group-hover:bg-red-800/60"
                }`}
              />
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <img
                    src={r.logo}
                    alt={r.name}
                    className={`w-11 h-11 rounded-full object-cover border transition-colors ${
                      active ? "border-red-500" : "border-white/20"
                    }`}
                  />
                  {active && (
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#c41e2a] text-white flex items-center justify-center border border-black">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-xs font-bold tracking-[0.1em] uppercase truncate ${
                        active ? "text-white" : "text-neutral-200 group-hover:text-white"
                      }`}
                    >
                      {r.shortName}
                    </span>
                    <span className="font-jp text-[10px] text-neutral-400 shrink-0">
                      {r.kanji}
                    </span>
                  </div>
                  <div className="text-[11px] text-neutral-400 flex items-center gap-1 mt-1 truncate">
                    <MapPin className="w-3 h-3 text-red-500 shrink-0" />
                    <span className="truncate">{t(r.districtLabel, locale)}</span>
                  </div>
                  <div className="text-[10px] text-red-400/90 uppercase tracking-wider truncate mt-0.5">
                    {t(r.accentBadge, locale)}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
