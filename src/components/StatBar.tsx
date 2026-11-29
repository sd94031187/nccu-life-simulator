"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

interface StatBarProps {
  label: string;
  valueText: string;
  /** 0 - 100 的視覺填充比例 */
  percentage: number;
  icon: React.ReactNode;
  barColorClass: string;
  /** 是否進入危險狀態（會啟用顏色警示與呼吸動畫） */
  isDanger?: boolean;
  isWarning?: boolean;
  warningLabel?: string;
  hint?: string;
}

export function StatBar({
  label,
  valueText,
  percentage,
  icon,
  barColorClass,
  isDanger = false,
  isWarning = false,
  warningLabel,
  hint,
}: StatBarProps) {
  const clamped = Math.max(0, Math.min(100, percentage));

  return (
    <div
      className={`rounded-xl border px-3 py-2.5 transition-all duration-300 ${
        isDanger
          ? "danger-pulse border-red-400/80 bg-red-50/90"
          : isWarning
            ? "border-amber-300/80 bg-amber-50/70"
            : "border-nccu-navy/10 bg-white/70"
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-lg text-sm ${
              isDanger
                ? "bg-red-100 text-red-700"
                : isWarning
                  ? "bg-amber-100 text-amber-700"
                  : "bg-nccu-navy/8 text-nccu-navy"
            }`}
          >
            {icon}
          </span>
          <span className="text-xs font-bold tracking-wide text-nccu-ink">
            {label}
          </span>
          {(isDanger || isWarning) && warningLabel && (
            <motion.span
              animate={isDanger ? { opacity: [1, 0.4, 1] } : undefined}
              transition={{ duration: 1.1, repeat: Infinity }}
              className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                isDanger
                  ? "bg-red-600 text-white"
                  : "bg-amber-500 text-white"
              }`}
            >
              <AlertTriangle className="h-2.5 w-2.5" />
              {warningLabel}
            </motion.span>
          )}
        </div>

        <span
          className={`font-mono text-sm font-bold tabular-nums ${
            isDanger
              ? "text-red-700"
              : isWarning
                ? "text-amber-700"
                : "text-nccu-navy"
          }`}
        >
          {valueText}
        </span>
      </div>

      {/* 進度條本體 */}
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-nccu-navy/10 shadow-inner">
        <motion.div
          initial={false}
          animate={{ width: `${clamped}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className={`h-full rounded-full ${
            isDanger
              ? "bg-gradient-to-r from-red-600 to-rose-500"
              : isWarning
                ? "bg-gradient-to-r from-amber-500 to-orange-400"
                : barColorClass
          }`}
        />
      </div>

      {hint && (
        <p className="mt-1 text-[10px] text-nccu-ink-muted">{hint}</p>
      )}
    </div>
  );
}
