"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SITE_COPY, t, type Locale } from "@/lib/i18n";
import { RESTAURANTS } from "@/data/restaurants";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "vi", label: "VI" },
  { code: "en", label: "EN" },
  { code: "jp", label: "JP" },
];

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [venuesDropdownOpen, setVenuesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setVenuesDropdownOpen(false);
    // Ensure route transitions always start at the very top (unless jumping to a hash anchor)
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setVenuesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navItemsAfterVenues = [
    { href: "/menu", label: t(SITE_COPY.nav.menu, locale) },
    { href: "/locations", label: t(SITE_COPY.nav.locations, locale) },
    { href: "/gallery", label: t(SITE_COPY.nav.gallery, locale) },
  ];

  return (
    <header className="sticky top-0 z-50 tex-black-marble border-b border-red-900/40 shadow-[0_6px_30px_rgba(0,0,0,0.65)]">
      {/* Subtle decorative crimson plum/sakura branch on top-right */}
      <svg
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute right-0 top-0 h-16 w-48 opacity-45"
        viewBox="0 0 220 70"
        fill="none"
      >
        <path
          d="M220 12 C180 14, 150 26, 115 34 C92 39, 75 44, 52 40"
          stroke="#7f1d1d"
          strokeWidth="1.5"
        />
        <circle cx="176" cy="18" r="5" fill="#c41e2a" opacity="0.8" />
        <circle cx="144" cy="28" r="4" fill="#e12635" opacity="0.7" />
        <circle cx="116" cy="34" r="5.5" fill="#c41e2a" opacity="0.85" />
        <circle cx="88" cy="40" r="3.5" fill="#fca5a5" opacity="0.65" />
        <circle cx="198" cy="24" r="3" fill="#fecaca" opacity="0.6" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo Crest */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full border border-red-600/80 bg-black/70 shadow-[0_0_18px_rgba(196,30,42,0.35)] group-hover:border-red-500 transition-colors">
              <span className="font-jp text-lg font-bold text-red-500 leading-none">
                宮
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#c41e2a] border border-black" />
            </div>
            <div className="flex flex-col">
              <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.22em] text-white leading-none group-hover:text-red-400 transition-colors">
                MIYA GROUP
              </span>
              <span className="text-[10px] tracking-[0.28em] text-neutral-400 uppercase mt-1">
                JAPANESE DINING • SAIGON
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            <Link
              href="/about"
              className={`text-xs tracking-[0.15em] font-medium transition-colors ${
                isActive("/about") ? "text-red-400" : "text-neutral-200 hover:text-red-400"
              }`}
            >
              {t(SITE_COPY.nav.about, locale)}
            </Link>

            {/* 5-Restaurant Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setVenuesDropdownOpen(true)}
              onMouseLeave={() => setVenuesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setVenuesDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1 text-xs tracking-[0.15em] font-medium transition-colors cursor-pointer py-2 ${
                  isActive("/restaurants")
                    ? "text-red-400"
                    : "text-neutral-200 hover:text-red-400"
                }`}
              >
                <span>{t(SITE_COPY.nav.restaurants, locale)}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    venuesDropdownOpen ? "rotate-180 text-red-400" : ""
                  }`}
                />
              </button>

              {venuesDropdownOpen && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="bg-[#111114]/98 backdrop-blur-md border border-red-900/50 rounded-sm shadow-2xl py-2">
                    <Link
                      href="/restaurants"
                      className="block px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-red-400 hover:bg-white/5 border-b border-white/10"
                    >
                      {locale === "vi"
                        ? "Tất cả 5 nhà hàng →"
                        : locale === "en"
                        ? "All 5 Restaurants →"
                        : "全5店舗を見る →"}
                    </Link>
                    {RESTAURANTS.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/restaurants/${r.slug}`}
                        className={`flex items-center gap-3 px-4 py-2.5 hover:bg-white/8 transition-colors ${
                          pathname === `/restaurants/${r.slug}` ? "bg-red-950/50" : ""
                        }`}
                      >
                        <img
                          src={r.logo}
                          alt={r.shortName}
                          className="w-8 h-8 rounded-full object-cover border border-white/20 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-white truncate">
                              {r.shortName}
                            </span>
                            <span className="font-jp text-[10px] text-neutral-400 shrink-0">
                              {r.kanji}
                            </span>
                          </div>
                          <div className="text-[10px] text-neutral-400 truncate">
                            {t(r.districtLabel, locale)} • {t(r.cuisineLabel, locale)}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navItemsAfterVenues.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs tracking-[0.15em] font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-red-400"
                    : "text-neutral-200 hover:text-red-400"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Membership CTA Link */}
            <Link
              href="/membership"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border text-xs tracking-[0.14em] font-semibold transition-colors ${
                isActive("/membership")
                  ? "bg-[#c41e2a] border-[#c41e2a] text-white"
                  : "border-[#B08D57]/60 text-[#E5C687] hover:bg-[#c41e2a] hover:border-[#c41e2a] hover:text-white"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{t(SITE_COPY.nav.membership, locale)}</span>
            </Link>

            {/* Language Switcher */}
            <div className="flex items-center border border-white/15 rounded-sm bg-black/50 p-0.5">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`px-2 py-1 text-[11px] font-semibold tracking-wider rounded-sm transition-colors cursor-pointer ${
                    locale === item.code
                      ? "bg-[#c41e2a] text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <div className="flex items-center border border-white/15 rounded-sm bg-black/50 p-0.5">
              {LOCALES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={`px-1.5 py-1 text-[10px] font-semibold rounded-sm ${
                    locale === item.code
                      ? "bg-[#c41e2a] text-white"
                      : "text-neutral-400"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 text-white hover:text-red-400 transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden tex-dark-slate border-t border-red-900/40 px-5 py-5 space-y-3 max-h-[80vh] overflow-y-auto">
          <Link
            href="/about"
            className={`block text-sm tracking-[0.15em] py-2 border-b border-white/10 ${
              isActive("/about") ? "text-red-400 font-semibold" : "text-neutral-100"
            }`}
          >
            {t(SITE_COPY.nav.about, locale)}
          </Link>

          <div className="py-2 border-b border-white/10 space-y-2">
            <Link
              href="/restaurants"
              className={`block text-sm tracking-[0.15em] font-semibold ${
                isActive("/restaurants") ? "text-red-400" : "text-neutral-100"
              }`}
            >
              {t(SITE_COPY.nav.restaurants, locale)}
            </Link>
            <div className="pl-3 space-y-1.5">
              {RESTAURANTS.map((r) => (
                <Link
                  key={r.slug}
                  href={`/restaurants/${r.slug}`}
                  className="block text-xs text-neutral-300 hover:text-red-400 py-1"
                >
                  • {r.shortName} ({t(r.districtLabel, locale)})
                </Link>
              ))}
            </div>
          </div>

          {navItemsAfterVenues.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block text-sm tracking-[0.15em] py-2 border-b border-white/10 ${
                isActive(item.href) ? "text-red-400 font-semibold" : "text-neutral-100"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/membership"
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#c41e2a] text-white rounded-sm mt-2"
          >
            <Award className="w-4 h-4" />
            <span>{t(SITE_COPY.nav.membership, locale)}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
