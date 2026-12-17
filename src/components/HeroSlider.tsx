"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { RESTAURANTS } from "@/data/restaurants";

const SLIDE_INTERVAL_MS = 4500;

const HERO_SLIDES = [
  ...RESTAURANTS.filter((r) => r.slug === "miya-2-huynh-man-dat"),
  ...RESTAURANTS.filter((r) => r.slug === "miya-1-nguyen-trai"),
  ...RESTAURANTS.filter(
    (r) => r.slug !== "miya-2-huynh-man-dat" && r.slug !== "miya-1-nguyen-trai"
  ),
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const total = HERO_SLIDES.length;

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setTimeout(next, SLIDE_INTERVAL_MS);
    return () => clearTimeout(timer);
  }, [index, next]);

  return (
    <section className="relative w-full overflow-hidden bg-[#0a0a0c] group">
      {/* Pure sliding carousel — exact 1598x660 natural aspect ratio, zero distortion, no stone texture */}
      <div className="relative w-full aspect-[1598/660] overflow-hidden bg-[#0a0a0c]">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out will-change-transform"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {HERO_SLIDES.map((restaurant) => (
            <Link
              key={restaurant.slug}
              href={`/restaurants/${restaurant.slug}`}
              aria-label={restaurant.name}
              className="relative w-full h-full shrink-0 flex items-center justify-center bg-[#0a0a0c] cursor-pointer"
            >
              <img
                src={restaurant.banner}
                alt={restaurant.name}
                className="w-full h-full object-contain object-center select-none"
                draggable={false}
              />
            </Link>
          ))}
        </div>

        {/* Subtle Prev / Next arrows on hover */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous banner"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#c41e2a] border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next banner"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#c41e2a] border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Minimal thin animated progress bar at very bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/15 z-20">
          <div
            key={index}
            className="h-full bg-[#c41e2a]"
            style={{
              animation: `heroProgress ${SLIDE_INTERVAL_MS}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes heroProgress {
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
