"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

export type CampusBgTheme = "commerce" | "admin";

interface CampusBackdropProps {
  theme: CampusBgTheme;
}

const BG_MAP: Record<CampusBgTheme, { src: string; alt: string }> = {
  commerce: {
    src: "/bg/nccu-commerce-building.jpg",
    alt: "國立政治大學商學院外觀日系水彩繪畫背景",
  },
  admin: {
    src: "/bg/nccu-admin-building.jpg",
    alt: "國立政治大學行政大樓日系水彩繪畫背景",
  },
};

/**
 * 全畫面日系輕小說水彩校園背景層（支援商學院外觀 / 行政大樓平滑切換）
 * 搭配柔和米白和紙半透明遮罩，讓插畫氛圍與介面文字清晰度兼具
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
            className="h-full w-full object-cover object-center opacity-55"
          />
        </motion.div>
      </AnimatePresence>

      {/* 米白和紙柔光氛圍層：讓插畫柔和呈現且卡片文字始終清晰易讀 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(247,243,235,0.68) 0%, rgba(247,243,235,0.52) 45%, rgba(239,231,216,0.72) 100%)",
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
