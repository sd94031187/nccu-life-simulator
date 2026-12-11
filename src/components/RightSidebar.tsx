"use client";

import React, { useMemo } from "react";
import { Award, Lock, ScrollText } from "lucide-react";
import { NCCU_ACHIEVEMENTS } from "@/data/nccuAchievements";
import { StoryLogEntry } from "@/types/game";

interface RightSidebarProps {
  storyLog: StoryLogEntry[];
  unlockedAchievementIds: string[];
}

/**
 * 右側邊欄（精簡清爽版）：專注呈現「政大青春札記（歷程紀錄）」與「政大成就徽章圖鑑」
 * 所有主要行動卡牌已集中至畫面正中央，讓主操作焦點更明確！
 */
export function RightSidebar({
  storyLog,
  unlockedAchievementIds,
}: RightSidebarProps) {
  // 已解鎖的成就徽章自動排在最前面，未解鎖的排在後面
  const sortedAchievements = useMemo(() => {
    return [...NCCU_ACHIEVEMENTS].sort((a, b) => {
      const aUnlocked = unlockedAchievementIds.includes(a.id) ? 0 : 1;
      const bUnlocked = unlockedAchievementIds.includes(b.id) ? 0 : 1;
      return aUnlocked - bUnlocked;
    });
  }, [unlockedAchievementIds]);

  return (
    <aside className="flex flex-col gap-4">
      {/* 政大青春札記（即時歷程紀錄） */}
      <section className="paper-card rounded-2xl p-4">
        <div className="mb-2.5 flex items-center justify-between border-b border-nccu-navy/10 pb-2">
          <h3 className="flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
            <ScrollText className="h-4 w-4 text-nccu-burgundy" />
            政大青春札記
          </h3>
          <span className="rounded-full bg-nccu-navy/10 px-2 py-0.5 font-mono text-[10px] font-bold text-nccu-navy">
            {storyLog.length} 筆
          </span>
        </div>

        <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
          {storyLog.map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl border border-nccu-navy/10 bg-white/80 px-3 py-2 text-xs"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[10px] font-bold text-nccu-burgundy">
                  {entry.semesterLabel}・{entry.phaseLabel}
                </span>
              </div>
              <div className="mt-0.5 font-bold text-nccu-navy">
                {entry.title}
              </div>
              <p className="mt-1 line-clamp-3 leading-relaxed text-[11px] text-nccu-ink-muted">
                {entry.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 政大成就徽章圖鑑（已解鎖排前面） */}
      <section className="paper-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between border-b border-nccu-navy/10 pb-2">
          <h3 className="flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
            <Award className="h-4 w-4 text-nccu-gold" />
            政大成就徽章
          </h3>
          <span className="rounded-full bg-nccu-navy/10 px-2 py-0.5 font-mono text-[11px] font-bold text-nccu-navy">
            {unlockedAchievementIds.length} / {NCCU_ACHIEVEMENTS.length}
          </span>
        </div>

        <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto pr-1">
          {sortedAchievements.map((ach) => {
            const unlocked = unlockedAchievementIds.includes(ach.id);
            return (
              <div
                key={ach.id}
                title={
                  unlocked
                    ? ach.description
                    : `解鎖條件：${ach.conditionHint}`
                }
                className={`rounded-xl border p-2.5 transition ${
                  unlocked
                    ? "border-nccu-gold/70 bg-gradient-to-br from-amber-50/90 to-white shadow-sm"
                    : "border-nccu-navy/10 bg-nccu-paper/60 opacity-60"
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-base">
                    {unlocked ? (
                      ach.icon
                    ) : (
                      <Lock className="h-3.5 w-3.5 text-nccu-ink-muted" />
                    )}
                  </span>
                  <span
                    className={`truncate text-xs font-bold ${
                      unlocked ? "text-nccu-navy" : "text-nccu-ink-muted"
                    }`}
                  >
                    {ach.title}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-[10px] leading-snug text-nccu-ink-muted">
                  {unlocked ? ach.description : `條件：${ach.conditionHint}`}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
