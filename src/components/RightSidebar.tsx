"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle2, Lock, Sparkles, Zap } from "lucide-react";
import { NCCU_ACHIEVEMENTS } from "@/data/nccuAchievements";
import { SemesterAction, SemesterSubPhase, StatKey } from "@/types/game";

interface RightSidebarProps {
  ap: number;
  maxAp: number;
  semesterIndex: number;
  subPhase: SemesterSubPhase;
  actions: SemesterAction[];
  hasExchanged?: boolean;
  hasActivePartnerDemand?: boolean;
  loveScandalLocked?: boolean;
  unlockedAchievementIds: string[];
  onSelectAction: (action: SemesterAction) => void;
}

const ACCENT_STYLES: Record<SemesterAction["accent"], string> = {
  navy: "border-l-nccu-navy hover:border-nccu-navy/60",
  burgundy: "border-l-nccu-burgundy hover:border-nccu-burgundy/60",
  gold: "border-l-amber-600 hover:border-amber-500/60",
  emerald: "border-l-emerald-600 hover:border-emerald-500/60",
  slate: "border-l-teal-600 hover:border-teal-500/60",
  purple: "border-l-purple-600 hover:border-purple-500/60",
  rose: "border-l-rose-500 hover:border-rose-400/60",
};

const QUICK_STAT_NAME: Record<StatKey, string> = {
  liver: "肝",
  san: "精神",
  gpa: "GPA",
  social: "社交",
  money: "荷包",
};

export function RightSidebar({
  ap,
  maxAp,
  semesterIndex,
  subPhase,
  actions,
  hasExchanged = false,
  hasActivePartnerDemand = false,
  loveScandalLocked = false,
  unlockedAchievementIds,
  onSelectAction,
}: RightSidebarProps) {
  const canActPhase = subPhase === "planning" && ap > 0 && !hasActivePartnerDemand;

  return (
    <aside className="flex flex-col gap-4">
      {/* 本學期行動點數與行動卡牌 */}
      <section className="paper-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between border-b border-nccu-navy/10 pb-2.5">
          <div>
            <h3 className="font-serif text-sm font-black text-nccu-navy">
              本學期主動行動
            </h3>
            <p className="text-[11px] text-nccu-ink-muted">
              {hasActivePartnerDemand
                ? "⚠️ 請先在中間處理另一半突發要求！"
                : subPhase === "planning"
                  ? ap > 0
                    ? "點擊卡牌消耗 1 AP 執行"
                    : "AP 已用盡，請在中間進入事件"
                  : "事件處理完畢後開啟下學期規劃"}
            </p>
          </div>

          {/* 行動點數晶石顯示（2 點 AP） */}
          <div className="flex flex-col items-end">
            <span className="flex items-center gap-1 text-[11px] font-bold text-nccu-burgundy">
              <Zap className="h-3.5 w-3.5 fill-nccu-burgundy text-nccu-burgundy" />
              AP {ap}/{maxAp}
            </span>
            <div className="mt-1 flex gap-1.5">
              {Array.from({ length: maxAp }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2.5 w-7 rounded-full transition-all duration-300 ${
                    i < ap
                      ? "bg-gradient-to-r from-nccu-burgundy to-nccu-gold shadow-sm"
                      : "bg-nccu-navy/12"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 行動卡牌列表（含年級解鎖鎖頭與科系專屬標籤） */}
        <div className="space-y-2">
          {actions.map((action) => {
            const isLockedByGrade = semesterIndex < action.minSemester;
            const isDoneOnce =
              Boolean(action.oncePerLife) &&
              action.id === "study-exchange" &&
              hasExchanged;
            const isLockedByScandal =
              action.id === "love-credit" && loveScandalLocked;
            const canClick =
              canActPhase && !isLockedByGrade && !isDoneOnce && !isLockedByScandal;

            const keys: StatKey[] = ["gpa", "social", "money", "liver", "san"];
            const previews = keys.filter(
              (k) => typeof action.delta[k] === "number" && action.delta[k] !== 0
            );

            return (
              <motion.button
                key={action.id}
                type="button"
                disabled={!canClick}
                whileHover={canClick ? { y: -2 } : undefined}
                whileTap={canClick ? { scale: 0.985 } : undefined}
                onClick={() => onSelectAction(action)}
                title={action.description}
                className={`group w-full rounded-xl border border-nccu-navy/12 border-l-4 bg-white/90 p-3 text-left shadow-sm transition ${
                  ACCENT_STYLES[action.accent]
                } ${
                  canClick
                    ? "cursor-pointer hover:bg-nccu-paper-card hover:shadow-card"
                    : "cursor-not-allowed opacity-55"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-nccu-paper text-lg shadow-inner">
                      {isLockedByGrade ? (
                        <Lock className="h-4 w-4 text-nccu-ink-muted" />
                      ) : (
                        action.icon
                      )}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-sm font-bold text-nccu-navy group-hover:text-nccu-burgundy">
                          {action.name}
                        </span>
                        {action.isDepartmentSpecial && !isLockedByGrade && (
                          <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-black text-amber-800">
                            <Sparkles className="h-2.5 w-2.5" />
                            本系專屬
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-nccu-ink-muted">
                        {action.subtitle}
                      </div>
                    </div>
                  </div>

                  {isLockedByGrade ? (
                    <span className="shrink-0 rounded-md bg-nccu-navy/10 px-1.5 py-0.5 text-[10px] font-bold text-nccu-navy">
                      🔒 {action.unlockLabel}
                    </span>
                  ) : isLockedByScandal ? (
                    <span className="shrink-0 rounded-md bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                      🔥 炎上停修
                    </span>
                  ) : isDoneOnce ? (
                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      已交換
                    </span>
                  ) : (
                    <span className="shrink-0 rounded-md bg-nccu-burgundy/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-nccu-burgundy">
                      -{action.apCost} AP
                    </span>
                  )}
                </div>

                {/* 數值方向提示標籤 */}
                <div className="mt-2 flex flex-wrap gap-1">
                  {action.causesDelaySemesters && !isDoneOnce && (
                    <span className="rounded bg-purple-100 px-1.5 py-0.5 text-[10px] font-bold text-purple-800">
                      必延畢 +{action.causesDelaySemesters}學期
                    </span>
                  )}
                  {previews.map((k) => {
                    const val = action.delta[k]!;
                    const pos = val > 0;
                    return (
                      <span
                        key={k}
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          pos
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {QUICK_STAT_NAME[k]} {pos ? "↑" : "↓"}
                      </span>
                    );
                  })}
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* 政大成就徽章圖鑑 */}
      <section className="paper-card rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
            <Award className="h-4 w-4 text-nccu-gold" />
            政大成就徽章
          </h3>
          <span className="rounded-full bg-nccu-navy/10 px-2 py-0.5 font-mono text-[11px] font-bold text-nccu-navy">
            {unlockedAchievementIds.length} / {NCCU_ACHIEVEMENTS.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {NCCU_ACHIEVEMENTS.map((ach) => {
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
                    : "border-nccu-navy/10 bg-nccu-paper/60 opacity-65"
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
