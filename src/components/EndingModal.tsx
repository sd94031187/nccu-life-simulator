"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertOctagon, Award, RotateCcw, Sparkles } from "lucide-react";
import { CharacterAvatar } from "@/components/CharacterAvatar";
import { RadarChart } from "@/components/RadarChart";
import { NCCU_ACHIEVEMENTS } from "@/data/nccuAchievements";
import { ALL_SEMESTER_LABELS } from "@/hooks/useGameEngine";
import { Ending, PlayerProfile, PlayerStats } from "@/types/game";

interface EndingModalProps {
  profile: PlayerProfile;
  stats: PlayerStats;
  semesterIndex: number;
  maxSemesters: number;
  ending: Ending;
  personalizedComment: string;
  isEnhancingComment?: boolean;
  unlockedAchievementIds: string[];
  onRestart: () => void;
}

export function EndingModal({
  profile,
  stats,
  semesterIndex,
  maxSemesters,
  ending,
  personalizedComment,
  isEnhancingComment,
  unlockedAchievementIds,
  onRestart,
}: EndingModalProps) {
  const isGraduation = ending.type === "graduation";
  const unlockedList = NCCU_ACHIEVEMENTS.filter((a) =>
    unlockedAchievementIds.includes(a.id)
  );

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="paper-card card-gold-frame w-full max-w-4xl overflow-hidden rounded-3xl"
      >
        {/* 頂部結局橫幅 */}
        <div
          className="relative px-6 py-7 text-white sm:px-8"
          style={{
            background: isGraduation
              ? "linear-gradient(135deg, #162B49 0%, #24416B 55%, #7C1D2E 100%)"
              : `linear-gradient(135deg, ${ending.accentColor} 0%, #1E1B2E 100%)`,
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold tracking-widest text-nccu-gold-light backdrop-blur-sm">
                {isGraduation ? (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    國立政治大學・畢業總結報告
                    {maxSemesters > 8 ? `（歷經 ${maxSemesters} 學期光榮延畢）` : ""}
                  </>
                ) : (
                  <>
                    <AlertOctagon className="h-3.5 w-3.5" />
                    特殊提早結束結局・止步於{" "}
                    {ALL_SEMESTER_LABELS[semesterIndex - 1]}
                  </>
                )}
              </div>
              <h1 className="font-serif text-3xl font-black tracking-wide sm:text-4xl">
                {ending.icon} {ending.title}
              </h1>
              <p className="mt-1 text-sm font-medium text-white/85">
                {ending.subtitle}
              </p>
            </div>

            {/* 評級印章與政大校徽 */}
            <div className="flex items-center gap-3">
              <div className="hidden h-16 w-16 items-center justify-center rounded-full border border-nccu-gold/80 bg-white/95 p-1.5 shadow-md sm:flex">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/nccu-crest.png"
                  alt="國立政治大學校徽"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border-2 border-nccu-gold bg-white/10 backdrop-blur-sm">
                <span className="text-[10px] font-bold tracking-widest text-nccu-gold-light">
                  評級
                </span>
                <span className="font-serif text-3xl font-black text-white">
                  {ending.rank}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 內容主體 */}
        <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-12">
          {/* 左側：輕小說結局故事與個人評語 */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex items-center gap-4 rounded-2xl border border-nccu-navy/10 bg-white/80 p-4">
              <CharacterAvatar
                avatar={profile.avatar}
                college={profile.college}
                stats={stats}
                size="sm"
              />
              <div>
                <div className="font-serif text-lg font-black text-nccu-navy">
                  {profile.name}
                </div>
                <div className="text-xs font-bold text-nccu-burgundy">
                  {profile.college.name}・{profile.department}
                  {profile.doubleMajor
                    ? ` ／ 雙主修：${profile.doubleMajor.department}`
                    : ""}
                  {profile.minor ? ` ／ 輔系：${profile.minor.department}` : ""}
                </div>
                <div className="mt-1 flex flex-wrap gap-1">
                  {profile.hasExchanged && (
                    <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-bold text-purple-800">
                      ✈️ 海外交換生
                    </span>
                  )}
                  {profile.love?.creditsEarned && profile.love.partner && (
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-800">
                      💕 戀愛學分修滿（{profile.love.partner.name}）
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border-l-4 border-nccu-burgundy bg-nccu-paper/90 p-5 font-serif">
              <p className="text-[15px] leading-7 text-nccu-ink">
                {ending.summary}
              </p>
              <p className="text-sm leading-7 text-nccu-ink-muted">
                {ending.epilogue}
              </p>
              <p className="pt-2 text-sm font-bold italic text-nccu-burgundy">
                {ending.nccuQuote}
              </p>
            </div>

            <div className="rounded-2xl border border-nccu-gold/50 bg-white/85 p-4 text-xs leading-relaxed text-nccu-ink">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-bold text-nccu-navy">
                  📜 政大專屬總評：
                </span>
                {isEnhancingComment && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-nccu-burgundy">
                    <Sparkles className="h-3 w-3 animate-pulse" />
                    Gemini AI 潤飾中...
                  </span>
                )}
              </div>
              {personalizedComment}
            </div>

            {/* 本輪解鎖成就 */}
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
                <Award className="h-4 w-4 text-nccu-gold" />
                本輪解鎖政大徽章（{unlockedList.length} 枚）
              </h3>
              {unlockedList.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {unlockedList.map((ach) => (
                    <span
                      key={ach.id}
                      className="inline-flex items-center gap-1 rounded-full border border-nccu-gold/70 bg-amber-50/90 px-3 py-1 text-xs font-bold text-nccu-navy"
                    >
                      {ach.icon} {ach.title}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-nccu-ink-muted">
                  本輪尚未解鎖特別徽章，下一輪試著多挑戰不同路線吧！
                </p>
              )}
            </div>
          </div>

          {/* 右側：雷達圖與五大數值結算 */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-nccu-navy/12 bg-white/85 p-5 lg:col-span-5">
            <div>
              <h3 className="text-center font-serif text-base font-black text-nccu-navy">
                {isGraduation ? "政大人五維能力雷達圖" : "倒下前最終狀態雷達圖"}
              </h3>
              <p className="mt-0.5 text-center text-[11px] text-nccu-ink-muted">
                綜合結算你的大學生涯表現
              </p>
              <div className="mt-2">
                <RadarChart stats={stats} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-xl bg-nccu-paper px-3 py-2">
                <span className="text-nccu-ink-muted">最終肝指數</span>
                <div className="font-mono text-base font-black text-nccu-navy">
                  {stats.liver} / 100
                </div>
              </div>
              <div className="rounded-xl bg-nccu-paper px-3 py-2">
                <span className="text-nccu-ink-muted">最終精神狀態</span>
                <div className="font-mono text-base font-black text-nccu-navy">
                  {stats.san} / 100
                </div>
              </div>
              <div className="rounded-xl bg-nccu-paper px-3 py-2">
                <span className="text-nccu-ink-muted">學業 GPA</span>
                <div className="font-mono text-base font-black text-nccu-burgundy">
                  {stats.gpa.toFixed(2)}
                </div>
              </div>
              <div className="rounded-xl bg-nccu-paper px-3 py-2">
                <span className="text-nccu-ink-muted">社交人脈</span>
                <div className="font-mono text-base font-black text-nccu-navy">
                  {stats.social} / 100
                </div>
              </div>
              <div className="col-span-2 rounded-xl bg-nccu-paper px-3 py-2">
                <span className="text-nccu-ink-muted">最終荷包深度</span>
                <div className="font-mono text-base font-black text-amber-700">
                  NT$ {stats.money.toLocaleString()}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onRestart}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nccu-burgundy to-nccu-burgundy-deep px-5 py-3.5 text-sm font-bold tracking-wider text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <RotateCcw className="h-4 w-4" />
              重新抽卡・開啟全新政大人生
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
