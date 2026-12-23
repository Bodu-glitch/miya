"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { t, type LocalizedText } from "@/lib/i18n";

interface HeroSlideItem {
  id: string;
  image: string;
  jpEyebrow: string;
  headline: LocalizedText;
  subline: LocalizedText;
  caption: LocalizedText;
}

const SLIDE_INTERVAL_MS = 4500;
const CROSSFADE_MS = 1000;
const ZOOM_DURATION_MS = 20000;
const SWIPE_THRESHOLD_PX = 40;

const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: "sushi-platter",
    image: "/images/banners/slide-1-sushi-platter.jpg",
    jpEyebrow: "宮寿司 • 江戸前の技",
    headline: {
      vi: "Tinh hoa Sushi cho từng khoảnh khắc trọn vị",
      en: "The finest rolls for your finest moments",
      jp: "至福のひとときを彩る、極上の寿司",
    },
    subline: {
      vi: "HỆ THỐNG 5 NHÀ HÀNG NHẬT BẢN TẠI TP. HỒ CHÍ MINH",
      en: "FIVE JAPANESE DINING SANCTUARIES IN HO CHI MINH CITY",
      jp: "ホーチミン市に展開する5つの本格和食ダイニング",
    },
    caption: {
      vi: "SET SUSHI & MAKI TỔNG HỢP • MIYA SUSHI & BBQ",
      en: "SIGNATURE SUSHI & MAKI PLATTER • MIYA SUSHI & BBQ",
      jp: "特選寿司・巻物盛り合わせ • MIYA SUSHI & BBQ",
    },
  },
  {
    id: "salmon-belly",
    image: "/images/banners/slide-2-salmon-belly.jpg",
    jpEyebrow: "鮮度と匠の包丁技",
    headline: {
      vi: "Nguyên liệu tươi mọng, chuẩn vị nghệ nhân Nhật",
      en: "Daily fresh cuts crafted by Japanese hands",
      jp: "毎日届く旬の鮮魚、熟練の職人技",
    },
    subline: {
      vi: "MIYA NGUYỄN TRÃI • MIYA HUỲNH MẪN ĐẠT • RIKYU • BARRIO",
      en: "MIYA NGUYEN TRAI • MIYA HUYNH MAN DAT • RIKYU • BARRIO",
      jp: "MIYA グエンチャイ • フインマンダット • 裏宮 RIKYU • BARRIO",
    },
    caption: {
      vi: "BỤNG CÁ HỒI CẮT KIM CƯƠNG • TUYỂN CHỌN MỖI NGÀY",
      en: "DIAMOND-CUT SALMON BELLY • DAILY FRESH SELECTION",
      jp: "とろサーモン刺身 • 毎日厳選仕入れ",
    },
  },
  {
    id: "sashimi-bowl",
    image: "/images/banners/slide-3-sashimi-bowl.jpg",
    jpEyebrow: "おもてなしの心",
    headline: {
      vi: "Nghệ thuật Sashimi giao hòa trong từng lát cắt",
      en: "The art of Sashimi in every delicate slice",
      jp: "一皿に宿る、和の美意識と繊細な味わい",
    },
    subline: {
      vi: "TINH THẦN OMOTENASHI GIỮA LÒNG SÀI GÒN",
      en: "THE SPIRIT OF OMOTENASHI IN THE HEART OF SAIGON",
      jp: "サイゴンの中心で味わう心からのおもてなし",
    },
    caption: {
      vi: "HOA CÁ HỒI & CÁ TRÍCH ÉP TRỨNG • SASHIMI ĐẶC TRƯNG",
      en: "SALMON ROSE & NISHIN ROE • SIGNATURE SASHIMI",
      jp: "サーモン花盛り・子持ち昆布にしん",
    },
  },
  {
    id: "unagi-maple",
    image: "/images/banners/slide-4-unagi-maple.jpg",
    jpEyebrow: "四季を味わう一皿",
    headline: {
      vi: "Bản giao hưởng hương vị Nhật Bản bốn mùa",
      en: "A seasonal symphony of authentic Japanese taste",
      jp: "日本の四季を映す、豊かな旨味の調和",
    },
    subline: {
      vi: "KHÁM PHÁ THỰC ĐƠN MỚI NHẤT TẠI HỆ THỐNG MIYA GROUP",
      en: "DISCOVER OUR SIGNATURE MENU ACROSS MIYA GROUP",
      jp: "MIYA GROUPの厳選メニューをご堪能ください",
    },
    caption: {
      vi: "CUỘN LƯƠN NHẬT SỐT KABAYAKI • HƯƠNG VỊ MÙA THU",
      en: "GLAZED UNAGI ROLL • AUTUMN MAPLE EDITION",
      jp: "特製うなぎロール • 紅葉の彩り",
    },
  },
];

export function HeroSlider() {
  const { locale } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [zoomStarted, setZoomStarted] = useState<Record<number, boolean>>({});
  const cleanupRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setZoomStarted({ 0: true });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = useCallback(
    (nextIdx: number) => {
      const target = (nextIdx + total) % total;
      setActiveIndex((current) => {
        if (current === target) return current;
        setOutgoingIndex(current);

        setZoomStarted((prev) => ({ ...prev, [target]: false }));
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setZoomStarted((prev) => ({ ...prev, [target]: true }));
          });
        });

        if (cleanupRef.current) clearTimeout(cleanupRef.current);
        cleanupRef.current = setTimeout(() => {
          setOutgoingIndex(null);
          setZoomStarted((prev) => ({ ...prev, [current]: false }));
        }, CROSSFADE_MS + 60);

        return target;
      });
    },
    [total]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const timer = setTimeout(next, SLIDE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [activeIndex, next]);

  useEffect(() => {
    return () => {
      if (cleanupRef.current) clearTimeout(cleanupRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    swipeStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    const start = swipeStartRef.current;
    if (!start) return;
    swipeStartRef.current = null;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) next();
      else prev();
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-label="Miya Group Hero Banner"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      className="relative w-full min-h-[580px] sm:min-h-[640px] h-[calc(100svh-74px)] max-h-[960px] bg-black overflow-hidden flex items-center justify-center touch-pan-y select-none"
    >
      {/* 1. Background ZoomSlider Layer (Crossfade + Ken Burns Zoom-In) */}
      <div className="absolute inset-0 overflow-hidden z-[1]">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const isOutgoing = idx === outgoingIndex;
          const isVisible = isActive || isOutgoing;
          const scaled = Boolean(zoomStarted[idx]);
          const targetOpacity = isActive ? (scaled ? 1 : 0) : isOutgoing ? 1 : 0;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className="absolute inset-0 bg-black bg-cover bg-center bg-no-repeat will-change-transform"
              style={{
                backgroundImage: `url('${slide.image}')`,
                transformOrigin: "50% 50%",
                opacity: targetOpacity,
                visibility: isVisible ? "visible" : "hidden",
                zIndex: isActive ? 2 : isOutgoing ? 1 : 0,
                transform: scaled ? "scale(1.2)" : "scale(1)",
                transition:
                  isOutgoing || (isActive && scaled)
                    ? `transform ${ZOOM_DURATION_MS}ms ease-out, opacity ${CROSSFADE_MS}ms ease`
                    : "none",
              }}
            />
          );
        })}

        {/* Dark atmospheric overlay (~40% scrim matching Sakuri) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[10]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.56) 100%), linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.28) 50%, rgba(0,0,0,0.52) 100%)",
          }}
        />
      </div>

      {/* 2. Centered Editorial Text Overlay (Sakuri single-unit enter/exit) */}
      <div className="relative z-20 w-full max-w-[1120px] px-7 sm:px-24 text-center pointer-events-none grid place-items-center">
        {HERO_SLIDES.map((slide, idx) => {
          const isVisible = idx === activeIndex;
          const HeadingTag = idx === 0 ? "h1" : "h2";

          return (
            <div
              key={slide.id}
              aria-hidden={!isVisible}
              className="col-start-1 row-start-1 w-full flex flex-col items-center"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0%)" : "translateY(-10%)",
                transition: isVisible
                  ? "opacity 2000ms ease, transform 1500ms ease"
                  : "opacity 500ms ease, transform 1500ms ease",
              }}
            >
              <p className="font-jp text-xl sm:text-3xl font-light tracking-[0.24em] text-[#f3edea] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)] mb-3.5">
                {slide.jpEyebrow}
              </p>

              <HeadingTag className="font-editorial text-[42px] sm:text-7xl lg:text-[104px] font-light leading-[0.96] tracking-[0.02em] text-[#f3edea] drop-shadow-[0_8px_40px_rgba(0,0,0,0.65)] max-w-[960px]">
                {t(slide.headline, locale)}
              </HeadingTag>

              <p className="mt-5 text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#f3edea]/80 drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]">
                {t(slide.subline, locale)}
              </p>
            </div>
          );
        })}
      </div>

      {/* 3. Minimalist Elongated Arrows (Desktop only — smaller screens use horizontal swipe) */}
      <div className="hidden lg:block absolute inset-0 z-30 pointer-events-none">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="pointer-events-auto absolute top-1/2 -translate-y-1/2 left-12 w-20 h-11 flex items-center justify-center text-[#f3edea]/60 hover:text-[#e12635] hover:-translate-x-1 transition-all duration-200 cursor-pointer"
        >
          <svg
            width="72"
            height="24"
            viewBox="0 0 72 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="70" y1="12" x2="4" y2="12" />
            <polyline points="14,3 4,12 14,21" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="pointer-events-auto absolute top-1/2 -translate-y-1/2 right-12 w-20 h-11 flex items-center justify-center text-[#f3edea]/60 hover:text-[#e12635] hover:translate-x-1 transition-all duration-200 cursor-pointer"
        >
          <svg
            width="72"
            height="24"
            viewBox="0 0 72 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <line x1="2" y1="12" x2="68" y2="12" />
            <polyline points="58,3 68,12 58,21" />
          </svg>
        </button>
      </div>

      {/* 4. Subtle Bottom Metadata & Hairline Progress */}
      <div className="pointer-events-none absolute left-5 right-5 lg:left-12 lg:right-12 bottom-5 lg:bottom-7 z-20 flex items-center justify-between text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#f3edea]/65">
        <span className="truncate pr-4">{t(currentSlide.caption, locale)}</span>
        <span className="shrink-0 tabular-nums">
          0{activeIndex + 1} / 0{total}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10 z-30">
        <div
          key={activeIndex}
          className="h-full bg-gradient-to-r from-[#c41e2a] to-[#E5C687]"
          style={{
            animation: `heroZoomProgress ${SLIDE_INTERVAL_MS}ms linear forwards`,
          }}
        />
      </div>

      <style jsx>{`
        @keyframes heroZoomProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
