"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export type CampusBgTheme = "monument" | "commerce" | "admin";

interface CampusBackdropProps {
  theme: CampusBgTheme;
}

const BG_MAP: Record<CampusBgTheme, { src: string; alt: string; isPhoto?: boolean }> = {
  monument: {
    src: "/bg/nccu-monument.jpg",
    alt: "國立政治大學校門口與政大校碑經典風景背景",
    isPhoto: true,
  },
  commerce: {
    src: "/bg/nccu-commerce-building.jpg",
    alt: "國立政治大學商學院外觀日系水彩繪畫背景",
  },
  admin: {
    src: "/bg/nccu-admin-building.jpg",
    alt: "國立政治大學行政大樓日系水彩繪畫背景",
  },
};

export const CAMPUS_BG_LABELS: Record<CampusBgTheme, string> = {
  monument: "政大校碑",
  commerce: "商學院",
  admin: "行政大樓",
};

/**
 * 全畫面政大校園背景層（預設為「政大校碑」，並可一鍵切換商學院／行政大樓）
 * 搭配柔和米白和紙半透明柔光層，讓校碑風景清晰可見同時維持所有介面文字易讀性
 */
export function CampusBackdrop({ theme }: CampusBackdropProps) {
  const current = BG_MAP[theme];

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-nccu-paper"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={theme}
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={current.alt}
            className={`h-full w-full object-cover object-center ${
              current.isPhoto
                ? "opacity-60 saturate-[0.9] brightness-[1.04]"
                : "opacity-55"
            }`}
          />
        </motion.div>
      </AnimatePresence>

      {/* 米白和紙柔光氛圍層 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            theme === "monument"
              ? "linear-gradient(180deg, rgba(247,243,235,0.62) 0%, rgba(247,243,235,0.50) 48%, rgba(239,231,216,0.72) 100%)"
              : "linear-gradient(180deg, rgba(247,243,235,0.68) 0%, rgba(247,243,235,0.52) 45%, rgba(239,231,216,0.72) 100%)",
        }}
      />

      {/* 角落淡淡政大深藍與酒紅光暈 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 10% 8%, rgba(22,43,73,0.10) 0%, transparent 45%), radial-gradient(circle at 90% 92%, rgba(124,29,46,0.10) 0%, transparent 45%)",
        }}
      />
    </div>
  );
}
