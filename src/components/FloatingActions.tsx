"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, Phone } from "lucide-react";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-2.5">
      <a
        href="tel:+84909347544"
        title="Hotline Miya Group"
        className="w-11 h-11 rounded-full bg-neutral-900/90 border border-red-800/70 hover:border-red-500 text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
      >
        <Phone className="w-4 h-4 text-red-400" />
      </a>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="w-11 h-11 rounded-sm bg-black/85 border border-white/20 hover:border-red-500 text-neutral-200 hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
