"use client";

import React from "react";
import { AlumniAvatar, College, PlayerStats } from "@/types/game";

interface CharacterAvatarProps {
  avatar: AlumniAvatar;
  college: College;
  stats: PlayerStats;
  size?: "sm" | "md" | "lg";
}

/**
 * 政大知名校友真實頭像卡片（蔣萬安、盧秀燕、HowHow、黃大謙、林依晨、陶晶瑩、吳青峰）
 * 會依肝指數與精神狀態顯示動態光暈濾鏡與即時狀態標籤
 */
export function CharacterAvatar({
  avatar,
  college,
  stats,
  size = "md",
}: CharacterAvatarProps) {
  const isLiverLow = stats.liver < 35;
  const isSanLow = stats.san < 35;
  const isCritical = stats.liver <= 20 || stats.san <= 20;
  const isThriving = stats.liver >= 65 && stats.san >= 65;

  const sizeClass =
    size === "sm"
      ? "h-16 w-16"
      : size === "lg"
        ? "h-28 w-28"
        : "h-24 w-24";

  const statusTag = isCritical
    ? "瀕臨倒下"
    : isLiverLow
      ? "肝指數告急"
      : isSanLow
        ? "精神緊繃"
        : isThriving
          ? "容光煥發"
          : "穩健求生";

  const statusColor = isCritical
    ? "bg-red-700 text-white"
    : isLiverLow || isSanLow
      ? "bg-amber-600 text-white"
      : "bg-nccu-navy text-nccu-paper";

  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className={`relative ${sizeClass} rounded-2xl p-1 shadow-card transition-all duration-300 ${
          isCritical ? "danger-pulse ring-2 ring-red-600" : "ring-1 ring-nccu-gold/80"
        }`}
        style={{
          background: `linear-gradient(145deg, ${college.themeColor}, #162B49)`,
        }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[13px] bg-nccu-paper-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={avatar.imagePath}
            alt={`政大校友 ${avatar.name}`}
            className={`h-full w-full object-cover object-top transition-all duration-300 ${
              isCritical
                ? "grayscale-[45%] contrast-110"
                : isSanLow
                  ? "saturate-75"
                  : ""
            }`}
          />
          {/* 危險狀態微紅覆層 */}
          {isCritical && (
            <div className="pointer-events-none absolute inset-0 bg-red-900/20" />
          )}
        </div>
      </div>

      {/* 狀態小標籤 */}
      <span
        className={`-mt-2.5 z-10 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-wider shadow-sm ${statusColor}`}
      >
        {statusTag}
      </span>
    </div>
  );
}
