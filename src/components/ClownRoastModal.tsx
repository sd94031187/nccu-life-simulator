"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClownRoastData } from "@/data/nccuLove";

interface ClownRoastModalProps {
  roast: ClownRoastData | null;
  onDismiss: () => void;
}

/**
 * 告白失敗或分手時跳出的超嘴「政大小丑嘲諷彈窗」
 */
export function ClownRoastModal({ roast, onDismiss }: ClownRoastModalProps) {
  return (
    <AnimatePresence>
      {roast && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="paper-card relative w-full max-w-md overflow-hidden rounded-3xl border-4 border-red-500 shadow-2xl"
          >
            {/* 頂部馬戲團警示橫幅 */}
            <div className="bg-gradient-to-r from-red-700 via-rose-600 to-amber-600 px-5 py-3 text-center text-white">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="text-xs font-black tracking-widest"
              >
                {roast.badge}
              </motion.div>
            </div>

            <div className="p-6 text-center">
              {/* 經典小丑照片 */}
              <motion.div
                initial={{ rotate: -6 }}
                animate={{ rotate: [-3, 3, -2, 0] }}
                transition={{ duration: 0.7 }}
                className="relative mx-auto mb-4 h-52 w-64 overflow-hidden rounded-2xl border-4 border-nccu-gold shadow-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/clown-roast.jpg"
                  alt="小丑竟是我自己"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute bottom-2 right-2 rounded-full bg-black/75 px-2.5 py-0.5 text-xs font-black text-amber-300">
                  🤡 小丑竟是我自己
                </div>
              </motion.div>

              <h2 className="font-serif text-xl font-black text-red-700 sm:text-2xl">
                {roast.headline}
              </h2>

              <p className="mt-2.5 rounded-2xl border border-rose-200 bg-rose-50/80 px-4 py-3 font-serif text-sm leading-6 text-nccu-ink">
                {roast.roastBody}
              </p>

              <p className="mt-2.5 text-xs font-bold italic text-nccu-burgundy">
                {roast.savageQuote}
              </p>

              <button
                type="button"
                onClick={onDismiss}
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-nccu-navy to-red-700 px-5 py-3 text-sm font-black tracking-wider text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                🤡 含淚收下政大小丑證（繼續求生）
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
