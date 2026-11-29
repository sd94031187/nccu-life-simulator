"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingDeltaItem, StatKey } from "@/types/game";

interface FloatingDeltaOverlayProps {
  items: FloatingDeltaItem[];
}

const STAT_META: Record<StatKey, { label: string; icon: string }> = {
  liver: { label: "肝指數", icon: "🫀" },
  san: { label: "精神狀態", icon: "🧠" },
  gpa: { label: "學業 GPA", icon: "📚" },
  social: { label: "社交人脈", icon: "🤝" },
  money: { label: "荷包", icon: "💰" },
};

export function formatDeltaValue(stat: StatKey, amount: number): string {
  const sign = amount > 0 ? "+" : "-";
  const abs = Math.abs(amount);
  if (stat === "gpa") return `${sign}${abs.toFixed(2)}`;
  if (stat === "money") return `${sign}NT$${abs.toLocaleString()}`;
  return `${sign}${abs}`;
}

export function FloatingDeltaOverlay({ items }: FloatingDeltaOverlayProps) {
  return (
    <div className="pointer-events-none fixed left-1/2 top-20 z-50 flex -translate-x-1/2 flex-wrap items-center justify-center gap-2 px-4">
      <AnimatePresence>
        {items.map((item, idx) => {
          const isPositive = item.amount > 0;
          const meta = STAT_META[item.stat];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22, scale: 0.85 }}
              animate={{ opacity: 1, y: -6 - (idx % 3) * 4, scale: 1 }}
              exit={{ opacity: 0, y: -38, scale: 0.9 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className={`flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-bold shadow-lg backdrop-blur-md ${
                isPositive
                  ? "border-emerald-300 bg-emerald-50/95 text-emerald-800"
                  : "border-rose-300 bg-rose-50/95 text-rose-800"
              }`}
            >
              <span>{meta.icon}</span>
              <span>{meta.label}</span>
              <span className="font-mono">{formatDeltaValue(item.stat, item.amount)}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
