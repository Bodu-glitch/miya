"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Award, Phone, MapPin } from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_COPY, t } from "@/lib/i18n";

const MEMBER_FOOTER_COPY = {
  title: {
    vi: "ĐIỂM THÀNH VIÊN CỦA BẠN",
    en: "YOUR MEMBER POINTS",
    jp: "会員ポイント照会",
  },
  desc: {
    vi: "Tra cứu điểm tích lũy, quyền lợi theo mốc và voucher đổi điểm áp dụng trên toàn hệ thống 5 nhà hàng Miya Group.",
    en: "Check your loyalty points, milestone rewards, and redeemable vouchers across all 5 Miya Group restaurants.",
    jp: "全5店舗共通のポイント残高・達成特典・交換クーポンを電話番号ひとつでいつでもご確認いただけます。",
  },
  cta: {
    vi: "XEM ĐIỂM THÀNH VIÊN",
    en: "CHECK MY POINTS",
    jp: "ポイントを見る",
  },
};

export function Footer() {
  const { locale } = useLanguage();

  return (
    <footer className="bg-[#111113] text-[#F4EFE6] border-t border-[#F4EFE6]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-[#B08D57]/60 flex items-center justify-center font-jp text-xl text-[#B08D57]">
                宮
              </div>
              <div>
                <div className="font-editorial text-2xl font-semibold tracking-[0.2em] uppercase">
                  MIYA GROUP
                </div>
                <div className="text-[10px] tracking-[0.25em] uppercase text-[#A8A29A]">
                  HO CHI MINH CITY
                </div>
              </div>
            </div>

            <p className="text-sm text-[#A8A29A] leading-relaxed max-w-sm">
              {t(SITE_COPY.footer.tagline, locale)}
            </p>

            <div className="flex flex-wrap gap-5 pt-2 text-[11px] tracking-[0.18em] uppercase text-[#A8A29A]">
              <Link href="/menu" className="hover:text-[#F4EFE6] transition-colors">
                {t(SITE_COPY.nav.menu, locale)}
              </Link>
              <Link href="/locations" className="hover:text-[#F4EFE6] transition-colors">
                {t(SITE_COPY.nav.locations, locale)}
              </Link>
              <Link href="/gallery" className="hover:text-[#F4EFE6] transition-colors">
                {t(SITE_COPY.nav.gallery, locale)}
              </Link>
              <Link href="/about" className="hover:text-[#F4EFE6] transition-colors">
                {t(SITE_COPY.nav.about, locale)}
              </Link>
            </div>
          </div>

          {/* 5 Restaurants Directory */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B08D57]">
              {t(SITE_COPY.footer.branchesTitle, locale)}
            </div>
            <div className="divide-y divide-[#F4EFE6]/10 border-t border-b border-[#F4EFE6]/10">
              {RESTAURANTS.map((r) => (
                <div
                  key={r.slug}
                  className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <Link
                      href={`/restaurants/${r.slug}`}
                      className="inline-flex items-center gap-1.5 font-editorial text-lg text-[#F4EFE6] hover:text-[#B08D57] transition-colors"
                    >
                      <span>{r.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                    </Link>
                    <div className="flex items-center gap-1.5 text-xs text-[#A8A29A] mt-0.5">
                      <MapPin className="w-3 h-3 text-[#A61C24] shrink-0" />
                      <span className="truncate max-w-xs">{r.address}</span>
                    </div>
                  </div>
                  <a
                    href={r.phoneHref}
                    className="inline-flex items-center gap-1.5 text-xs text-[#F4EFE6]/85 hover:text-[#B08D57] transition-colors shrink-0"
                  >
                    <Phone className="w-3 h-3 text-[#B08D57]" />
                    <span>{r.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Member Points Lookup Column */}
          <div className="lg:col-span-3 space-y-4">
            <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#B08D57]">
              {t(MEMBER_FOOTER_COPY.title, locale)}
            </div>
            <p className="text-xs text-[#A8A29A] leading-relaxed">
              {t(MEMBER_FOOTER_COPY.desc, locale)}
            </p>
            <div className="pt-1">
              <Link
                href="/membership#member-lookup"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-[11px] font-semibold tracking-[0.2em] uppercase border border-[#B08D57] text-[#F4EFE6] hover:bg-[#B08D57] hover:text-[#111113] transition-colors"
              >
                <Award className="w-3.5 h-3.5" />
                <span>{t(MEMBER_FOOTER_COPY.cta, locale)}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-6 border-t border-[#F4EFE6]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8A29A]">
          <div>{t(SITE_COPY.footer.rights, locale)}</div>
          <div className="font-jp tracking-[0.3em] text-[#B08D57]/70">
            旬 • 匠 • 心
          </div>
        </div>
      </div>
    </footer>
  );
}
