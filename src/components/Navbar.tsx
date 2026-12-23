"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, Award, ArrowRight } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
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
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <header
      className={`sticky top-0 z-50 bg-[#0a0a0c] transition-all duration-300 ${
        scrolled
          ? "shadow-[0_12px_40px_rgba(0,0,0,0.85)]"
          : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-[74px]"
          }`}
        >
          {/* Left Block: Brand Logo Crest + Wordmark */}
          <Link
            href="/"
            className="group shrink-0 justify-self-start flex items-center gap-3"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full border border-[#c41e2a]/85 bg-black shadow-[0_0_16px_rgba(196,30,42,0.3)] group-hover:border-[#E5C687]/80 transition-colors shrink-0">
              <span className="font-jp text-lg font-bold text-[#e12635] group-hover:text-[#E5C687] transition-colors leading-none">
                宮
              </span>
            </div>
            <span className="font-editorial text-lg sm:text-xl font-semibold tracking-[0.16em] text-[#f5f2ee] leading-none group-hover:text-[#E5C687] transition-colors whitespace-nowrap">
              ĐỒNG TRANG GROUP
            </span>
          </Link>

          {/* Center Block: Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center justify-self-center gap-5 xl:gap-8">
            <Link
              href="/about"
              className={`relative py-2 text-[11px] xl:text-xs tracking-[0.16em] font-medium transition-colors whitespace-nowrap group ${
                isActive("/about")
                  ? "text-[#f5f2ee]"
                  : "text-neutral-300/85 hover:text-[#f5f2ee]"
              }`}
            >
              <span>{t(SITE_COPY.nav.about, locale)}</span>
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#c41e2a] to-[#E5C687] transition-transform duration-300 origin-center ${
                  isActive("/about")
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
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
                className={`relative inline-flex items-center gap-1.5 py-2 text-[11px] xl:text-xs tracking-[0.16em] font-medium transition-colors cursor-pointer whitespace-nowrap group ${
                  isActive("/restaurants") || venuesDropdownOpen
                    ? "text-[#f5f2ee]"
                    : "text-neutral-300/85 hover:text-[#f5f2ee]"
                }`}
              >
                <span>{t(SITE_COPY.nav.restaurants, locale)}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    venuesDropdownOpen
                      ? "rotate-180 text-[#E5C687]"
                      : "text-neutral-400 group-hover:text-[#E5C687]"
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#c41e2a] to-[#E5C687] transition-transform duration-300 origin-center ${
                    isActive("/restaurants") || venuesDropdownOpen
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </button>

              {venuesDropdownOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2.5 w-80 z-50">
                  <div className="bg-[#101014]/98 backdrop-blur-2xl border border-white/10 rounded-md shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden">
                    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#B08D57]/60 to-transparent" />
                    <Link
                      href="/restaurants"
                      className="flex items-center justify-between px-4 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E5C687] hover:bg-white/[0.04] border-b border-white/[0.08] transition-colors group/all"
                    >
                      <span>
                        {locale === "vi"
                          ? "Tất cả 5 nhà hàng"
                          : locale === "en"
                          ? "All 5 Restaurants"
                          : "全5店舗を見る"}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/all:translate-x-0.5" />
                    </Link>
                    <div className="py-1.5">
                      {RESTAURANTS.map((r) => (
                        <Link
                          key={r.slug}
                          href={`/restaurants/${r.slug}`}
                          className={`flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.05] transition-colors ${
                            pathname === `/restaurants/${r.slug}`
                              ? "bg-[#c41e2a]/15"
                              : ""
                          }`}
                        >
                          <img
                            src={r.logo}
                            alt={r.shortName}
                            className="w-9 h-9 rounded-full object-cover border border-white/15 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-semibold text-[#f5f2ee] truncate">
                                {r.shortName}
                              </span>
                              <span className="font-jp text-[10px] text-[#B08D57] shrink-0">
                                {r.kanji}
                              </span>
                            </div>
                            <div className="text-[11px] text-neutral-400 truncate mt-0.5">
                              {t(r.districtLabel, locale)} • {t(r.cuisineLabel, locale)}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navItemsAfterVenues.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-[11px] xl:text-xs tracking-[0.16em] font-medium transition-colors whitespace-nowrap group ${
                  isActive(item.href)
                    ? "text-[#f5f2ee]"
                    : "text-neutral-300/85 hover:text-[#f5f2ee]"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#c41e2a] to-[#E5C687] transition-transform duration-300 origin-center ${
                    isActive(item.href)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Right Block: Primary CTA + Minimalist Language Switcher */}
          <div className="hidden lg:flex items-center justify-self-end gap-4 shrink-0">
            <Link
              href="/membership"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-sm border text-[11px] tracking-[0.14em] font-semibold transition-all duration-200 whitespace-nowrap ${
                isActive("/membership")
                  ? "bg-[#B08D57] border-[#B08D57] text-[#0a0a0c]"
                  : "border-[#B08D57]/55 bg-[#B08D57]/[0.06] text-[#E5C687] hover:bg-[#B08D57] hover:border-[#B08D57] hover:text-[#0a0a0c]"
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>{t(SITE_COPY.nav.membership, locale)}</span>
            </Link>

            <span aria-hidden="true" className="h-4 w-px bg-white/15" />

            {/* Minimalist Language Switcher */}
            <div className="flex items-center gap-1.5">
              {LOCALES.map((item, idx) => (
                <React.Fragment key={item.code}>
                  {idx > 0 && (
                    <span className="text-[10px] text-white/20 select-none">/</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={`px-1 py-0.5 text-[11px] tracking-wider transition-colors cursor-pointer ${
                      locale === item.code
                        ? "text-[#f5f2ee] font-semibold"
                        : "text-neutral-500 hover:text-neutral-200"
                    }`}
                  >
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <div className="flex items-center gap-1">
              {LOCALES.map((item, idx) => (
                <React.Fragment key={item.code}>
                  {idx > 0 && (
                    <span className="text-[10px] text-white/20 select-none">/</span>
                  )}
                  <button
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={`px-1 py-0.5 text-[11px] tracking-wider transition-colors ${
                      locale === item.code
                        ? "text-[#f5f2ee] font-semibold"
                        : "text-neutral-500"
                    }`}
                  >
                    {item.label}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="p-2 text-neutral-200 hover:text-[#E5C687] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle hairline bottom divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-white/[0.04] via-[#B08D57]/35 to-white/[0.04]" />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0c0c0f]/98 backdrop-blur-2xl border-b border-white/10 px-5 py-5 space-y-3 max-h-[82vh] overflow-y-auto shadow-2xl">
          <Link
            href="/about"
            className={`block text-xs tracking-[0.16em] py-2.5 border-b border-white/[0.08] ${
              isActive("/about")
                ? "text-[#E5C687] font-semibold"
                : "text-neutral-200"
            }`}
          >
            {t(SITE_COPY.nav.about, locale)}
          </Link>

          <div className="py-2.5 border-b border-white/[0.08] space-y-2.5">
            <Link
              href="/restaurants"
              className={`block text-xs tracking-[0.16em] font-semibold ${
                isActive("/restaurants") ? "text-[#E5C687]" : "text-neutral-200"
              }`}
            >
              {t(SITE_COPY.nav.restaurants, locale)}
            </Link>
            <div className="pl-3 space-y-1.5 border-l border-white/10">
              {RESTAURANTS.map((r) => (
                <Link
                  key={r.slug}
                  href={`/restaurants/${r.slug}`}
                  className="block text-xs text-neutral-400 hover:text-[#E5C687] py-1 transition-colors"
                >
                  {r.shortName}{" "}
                  <span className="text-neutral-500">
                    ({t(r.districtLabel, locale)})
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {navItemsAfterVenues.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`block text-xs tracking-[0.16em] py-2.5 border-b border-white/[0.08] ${
                isActive(item.href)
                  ? "text-[#E5C687] font-semibold"
                  : "text-neutral-200"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <Link
            href="/membership"
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#B08D57] text-[#0a0a0c] rounded-sm mt-3 hover:bg-[#E5C687] transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>{t(SITE_COPY.nav.membership, locale)}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
