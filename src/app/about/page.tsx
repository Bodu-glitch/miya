"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { RESTAURANTS, JOURNAL_STORIES } from "@/data/restaurants";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_COPY, t } from "@/lib/i18n";

export default function AboutPage() {
  const { locale } = useLanguage();

  return (
    <div className="w-full">
      {/* Editorial Header */}
      <section className="surface-washi text-[#1A1918] py-16 lg:py-24 border-b border-[#1A1918]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#A61C24]" />
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A61C24]">
                  {t(SITE_COPY.aboutSection.eyebrow, locale)}
                </span>
              </div>
              <h1 className="font-editorial text-4xl sm:text-6xl font-semibold leading-[1.08] text-[#1A1918]">
                {t(SITE_COPY.aboutSection.title, locale)}
              </h1>
              <p className="text-base sm:text-lg text-[#5A5650] leading-relaxed max-w-2xl">
                {t(SITE_COPY.aboutSection.p1, locale)}
              </p>
              <p className="text-sm sm:text-base text-[#5A5650] leading-relaxed max-w-2xl">
                {t(SITE_COPY.aboutSection.p2, locale)}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4 border-t lg:border-t-0 lg:border-l border-[#1A1918]/14 pt-6 lg:pt-0 lg:pl-8">
              <div>
                <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#A61C24]">
                  05
                </div>
                <div className="text-xs text-[#5A5650] mt-1">
                  {t(SITE_COPY.aboutSection.statBranches, locale)}
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#1A1918]">
                  04
                </div>
                <div className="text-xs text-[#5A5650] mt-1">
                  {t(SITE_COPY.aboutSection.statConcepts, locale)}
                </div>
              </div>
              <div>
                <div className="font-editorial text-4xl sm:text-5xl font-semibold text-[#B08D57]">
                  98%
                </div>
                <div className="text-xs text-[#5A5650] mt-1">
                  {t(SITE_COPY.aboutSection.statRating, locale)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Venues Editorial Directory (Dark Sumi Lacquer × Seigaiha) */}
      <section className="relative overflow-hidden jp-seigaiha-dark text-[#F4EFE6] py-20 lg:py-24 border-y border-[#B08D57]/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#c41e2a]/20 blur-[110px]"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 space-y-2">
            <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#B08D57]">
              {t(SITE_COPY.restaurantsSection.eyebrow, locale)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold">
              {t(SITE_COPY.restaurantsSection.title, locale)}
            </h2>
          </div>

          <div className="divide-y divide-[#F4EFE6]/12 border-y border-[#F4EFE6]/12">
            {RESTAURANTS.map((r, idx) => (
              <div
                key={r.slug}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-3">
                  <div className="aspect-[16/10] overflow-hidden border border-[#F4EFE6]/12 bg-[#1A1A1D]">
                    <img
                      src={r.cover}
                      alt={r.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial text-lg text-[#B08D57]">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] uppercase px-2 py-0.5 border border-[#F4EFE6]/20 text-[#A8A29A]">
                      {t(r.districtLabel, locale)}
                    </span>
                    <span className="font-jp text-xs text-[#B08D57]">{r.kanji}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-semibold">
                    {r.name}
                  </h3>
                  <p className="text-sm text-[#A8A29A] leading-relaxed">
                    {t(r.story, locale)}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-wrap lg:flex-col gap-2.5 lg:items-end">
                  <Link
                    href={`/restaurants/${r.slug}`}
                    className="inline-flex items-center justify-center gap-2 w-52 px-4 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap bg-[#A61C24] hover:bg-[#8C151C] text-[#F4EFE6] transition-colors"
                  >
                    <span>{r.shortName}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                  <Link
                    href={`/menu?branch=${r.slug}`}
                    className="inline-flex items-center justify-center gap-2 w-52 px-4 py-2.5 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap border border-[#F4EFE6]/25 hover:border-[#B08D57] text-[#F4EFE6] transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>{t(SITE_COPY.restaurantsSection.viewMenu, locale)}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culinary Journal Stories (Washi Cream) */}
      <section className="surface-washi text-[#1A1918] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 space-y-2">
            <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#A61C24]">
              {t(SITE_COPY.journalSection.eyebrow, locale)}
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-semibold">
              {t(SITE_COPY.journalSection.title, locale)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {JOURNAL_STORIES.map((story) => (
              <Link
                key={story.id}
                href={story.href}
                className="group bg-[#F8F4EC] border border-[#1A1918]/12 hover:border-[#A61C24] transition-colors flex flex-col overflow-hidden"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#111113]">
                  <img
                    src={story.image}
                    alt={t(story.title, locale)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B08D57]">
                      {t(story.tag, locale)}
                    </div>
                    <h3 className="font-editorial text-2xl font-semibold text-[#1A1918] group-hover:text-[#A61C24] transition-colors leading-snug">
                      {t(story.title, locale)}
                    </h3>
                    <p className="text-xs text-[#5A5650] leading-relaxed">
                      {t(story.excerpt, locale)}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A61C24]">
                    <span>{t(SITE_COPY.journalSection.viewAll, locale)}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
