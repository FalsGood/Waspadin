"use client";

import React, { useEffect, useState } from "react";
import { Mascot } from "@/components/common/Mascot";

/**
 * Layar pembuka singkat saat halaman pertama kali dibuka:
 * maskot Waspadin mendekat lalu menyatu halus ke tampilan utama.
 */
export const SplashLoader: React.FC = () => {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setPhase("fading");
    }, 900);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1320);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") {
    return null;
  }

  const isFading = phase === "fading";

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAF9F5] transition-opacity duration-400 ease-out ${
        isFading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      role="status"
      aria-live="polite"
      aria-label="Memuat Waspadin"
    >
      <div
        className={`flex flex-col items-center gap-4 transition-all duration-400 ease-out ${
          isFading ? "scale-125 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <div className="animate-splash-approach">
          <Mascot size={96} />
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="font-display text-2xl font-extrabold tracking-tight text-[#0E4A4B]">
            Waspadin
          </span>
          <div className="w-28 h-1 rounded-full bg-[#E2DFD2] overflow-hidden">
            <div className="h-full bg-[#0E4A4B] rounded-full animate-splash-bar" />
          </div>
        </div>
      </div>
    </div>
  );
};
