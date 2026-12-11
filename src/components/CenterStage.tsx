"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Feather,
  Flame,
  GraduationCap,
  Heart,
  HeartCrack,
  Lock,
  MapPin,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import { formatDeltaValue } from "@/components/FloatingDeltaOverlay";
import { getRefusalBreakupChance } from "@/data/nccuLove";
import {
  ActionFeedbackView,
  ALL_SEMESTER_LABELS,
  EventOutcomeView,
} from "@/hooks/useGameEngine";
import {
  GameEvent,
  GameEventChoice,
  LoveProfile,
  PartnerDemand,
  SemesterAction,
  SemesterSubPhase,
  StatDelta,
  StatKey,
} from "@/types/game";

interface CenterStageProps {
  semesterIndex: number;
  maxSemesters: number;
  semesterLabel: string;
  subPhase: SemesterSubPhase;
  ap: number;
  maxAp: number;
  actions: SemesterAction[];
  hasExchanged?: boolean;
  loveScandalLocked?: boolean;
  canApplySecondaryDegree: boolean;
  loveProfile: LoveProfile;
  activePartnerDemand: PartnerDemand | null;
  currentEvent: GameEvent | null;
  eventOutcome: EventOutcomeView | null;
  actionFeedback: ActionFeedbackView | null;
  isLoadingAI: boolean;
  geminiConnected: boolean;
  onSelectAction: (action: SemesterAction) => void;
  onOpenDoubleMajorModal: () => void;
  onResolvePartnerDemand: (decision: "comply" | "refuse" | "cheat") => void;
  onEnterMidtermEvent: () => void;
  onChooseOption: (choice: GameEventChoice) => void;
  onSubmitCustomAction: (input: string) => void;
  onProceedAfterEvent: () => void;
}

const STAT_SHORT_LABEL: Record<StatKey, string> = {
  liver: "肝指數",
  san: "精神狀態",
  gpa: "GPA",
  social: "社交",
  money: "荷包",
};

const QUICK_STAT_NAME: Record<StatKey, string> = {
  liver: "肝",
  san: "精神",
  gpa: "GPA",
  social: "社交",
  money: "荷包",
};

const ACCENT_STYLES: Record<SemesterAction["accent"], string> = {
  navy: "border-l-nccu-navy hover:border-nccu-navy/60",
  burgundy: "border-l-nccu-burgundy hover:border-nccu-burgundy/60",
  gold: "border-l-amber-600 hover:border-amber-500/60",
  emerald: "border-l-emerald-600 hover:border-emerald-500/60",
  slate: "border-l-teal-600 hover:border-teal-500/60",
  purple: "border-l-purple-600 hover:border-purple-500/60",
  rose: "border-l-rose-500 hover:border-rose-400/60",
};

function DeltaChips({ delta }: { delta: StatDelta }) {
  const keys: StatKey[] = ["liver", "san", "gpa", "social", "money"];
  const active = keys.filter(
    (k) => typeof delta[k] === "number" && delta[k] !== 0
  );
  if (active.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {active.map((k) => {
        const val = delta[k]!;
        const positive = val > 0;
        return (
          <span
            key={k}
            className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
              positive
                ? "bg-emerald-100 text-emerald-800"
                : "bg-rose-100 text-rose-800"
            }`}
          >
            {STAT_SHORT_LABEL[k]} {formatDeltaValue(k, val)}
          </span>
        );
      })}
    </div>
  );
}

export function CenterStage({
  semesterIndex,
  maxSemesters,
  semesterLabel,
  subPhase,
  ap,
  maxAp,
  actions,
  hasExchanged = false,
  loveScandalLocked = false,
  canApplySecondaryDegree,
  loveProfile,
  activePartnerDemand,
  currentEvent,
  eventOutcome,
  actionFeedback,
  isLoadingAI,
  geminiConnected,
  onSelectAction,
  onOpenDoubleMajorModal,
  onResolvePartnerDemand,
  onEnterMidtermEvent,
  onChooseOption,
  onSubmitCustomAction,
  onProceedAfterEvent,
}: CenterStageProps) {
  const [customInput, setCustomInput] = useState("");

  const subPhaseTitle =
    subPhase === "planning"
      ? "學期行動規劃"
      : subPhase === "event_midterm"
        ? "期中事件 (1/2)"
        : "期末事件 (2/2)";

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim() || isLoadingAI) return;
    onSubmitCustomAction(customInput.trim());
    setCustomInput("");
  };

  const visibleSemesterLabels = ALL_SEMESTER_LABELS.slice(0, maxSemesters);
  const isDelayed = maxSemesters > 8;

  // 將行動自動分成「目前可點選（排前面）」與「目前不可點選（排後面）」
  const { clickableActions, unavailableActions } = useMemo(() => {
    const clickable: SemesterAction[] = [];
    const unavailable: Array<{
      action: SemesterAction;
      reason: "grade" | "scandal" | "exchanged" | "no_ap";
    }> = [];

    for (const action of actions) {
      const isLockedByGrade = semesterIndex < action.minSemester;
      const isDoneOnce =
        Boolean(action.oncePerLife) &&
        action.id === "study-exchange" &&
        hasExchanged;
      const isLockedByScandal =
        action.id === "love-credit" && loveScandalLocked;

      if (isLockedByGrade) {
        unavailable.push({ action, reason: "grade" });
      } else if (isLockedByScandal) {
        unavailable.push({ action, reason: "scandal" });
      } else if (isDoneOnce) {
        unavailable.push({ action, reason: "exchanged" });
      } else if (ap < action.apCost) {
        unavailable.push({ action, reason: "no_ap" });
      } else {
        clickable.push(action);
      }
    }

    // 不可點選區塊內部也排序：AP 用完的在前，炎上／已交換居中，尚未開放年級的放最後
    const reasonOrder = { no_ap: 0, scandal: 1, exchanged: 2, grade: 3 };
    unavailable.sort((a, b) => {
      const diff = reasonOrder[a.reason] - reasonOrder[b.reason];
      if (diff !== 0) return diff;
      return a.action.minSemester - b.action.minSemester;
    });

    return { clickableActions: clickable, unavailableActions: unavailable };
  }, [actions, ap, hasExchanged, loveScandalLocked, semesterIndex]);

  return (
    <main className="flex flex-col gap-4">
      {/* 頂部時間軸與剩餘 AP 卡片 */}
      <section className="paper-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nccu-navy text-nccu-gold-light shadow-sm">
              <Calendar className="h-4 w-4" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-lg font-black text-nccu-navy">
                  {semesterLabel}
                </h2>
                <span className="rounded-full bg-nccu-burgundy/10 px-2.5 py-0.5 text-xs font-bold text-nccu-burgundy">
                  {subPhaseTitle}
                </span>
                {isDelayed && (
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                    延畢總長 {maxSemesters} 學期
                  </span>
                )}
              </div>
              <p className="text-[11px] text-nccu-ink-muted">
                距離政大畢業：第 {semesterIndex} / {maxSemesters} 學期
              </p>
            </div>
          </div>

          {/* 剩餘 AP 指示器（直接整合在中間時間軸右側，一眼可見） */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-nccu-burgundy/20 bg-white/85 px-3 py-1.5 shadow-sm">
              <span className="flex items-center gap-1 text-xs font-black text-nccu-burgundy">
                <Zap className="h-3.5 w-3.5 fill-nccu-burgundy text-nccu-burgundy" />
                AP {ap}/{maxAp}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: maxAp }).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2.5 w-5 rounded-full transition-all duration-300 ${
                      i < ap
                        ? "bg-gradient-to-r from-nccu-burgundy to-nccu-gold shadow-sm"
                        : "bg-nccu-navy/12"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 動態 8 ~ 12 學期進度格 */}
        <div
          className="mt-3 grid gap-1.5"
          style={{
            gridTemplateColumns: `repeat(${visibleSemesterLabels.length}, minmax(0, 1fr))`,
          }}
        >
          {visibleSemesterLabels.map((lbl, idx) => {
            const semNum = idx + 1;
            const isPast = semNum < semesterIndex;
            const isCurrent = semNum === semesterIndex;
            const isExtra = semNum > 8;
            return (
              <div key={lbl} className="flex flex-col items-center gap-1">
                <div
                  className={`h-2 w-full rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "bg-gradient-to-r from-nccu-burgundy to-nccu-gold"
                      : isPast
                        ? "bg-nccu-navy"
                        : isExtra
                          ? "bg-amber-300/70"
                          : "bg-nccu-navy/12"
                  }`}
                />
                <span
                  className={`hidden text-[10px] sm:block ${
                    isCurrent
                      ? "font-bold text-nccu-burgundy"
                      : isPast
                        ? "text-nccu-navy"
                        : isExtra
                          ? "font-bold text-amber-700"
                          : "text-nccu-ink-muted/60"
                  }`}
                >
                  {lbl.slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 主互動舞台（所有核心操作集中於中央！） */}
      <section className="paper-card card-gold-frame relative min-h-[480px] rounded-2xl p-5 sm:p-6">
        <AnimatePresence mode="wait">
          {/* === 狀態 1：學期行動規劃階段 === */}
          {subPhase === "planning" && (
            <motion.div
              key="planning-stage"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="flex flex-col gap-4"
            >
              {/* 標題與年級解鎖提示 */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-nccu-navy/8 px-2.5 py-0.5 text-[11px] font-bold text-nccu-navy">
                      <Compass className="h-3 w-3 text-nccu-burgundy" />
                      請選擇本學期行動
                    </span>
                    {semesterIndex === 3 && (
                      <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-800">
                        ✈️ 大二解鎖：申請海外交換
                      </span>
                    )}
                    {semesterIndex === 5 && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        💼 大三解鎖：本系實習＆國考／研究所
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-serif text-xl font-black text-nccu-navy">
                    {semesterLabel}・你要把體力花在哪裡？
                  </h3>
                </div>
              </div>

              {/* 下學期限定：申請雙主修／輔系入口橫幅 */}
              {canApplySecondaryDegree && !activePartnerDemand && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-start justify-between gap-2.5 rounded-2xl border-2 border-nccu-gold bg-gradient-to-r from-amber-50/95 via-nccu-paper-card to-rose-50/75 px-4 py-3 shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-black text-nccu-burgundy">
                      <GraduationCap className="h-4 w-4" />
                      🌸 {semesterLabel}限定：雙主修／輔系開放申請（不耗 AP）
                    </div>
                    <p className="mt-0.5 text-[11px] text-nccu-ink-muted">
                      依 114 學年政大教務處真實通過率抽籤分發（雙主修勢必延畢 +2 學期）。
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenDoubleMajorModal}
                    className="shrink-0 rounded-xl bg-nccu-burgundy px-4 py-2 text-xs font-bold tracking-wider text-white shadow-sm transition hover:bg-nccu-burgundy-deep"
                  >
                    申請雙主修／輔系
                  </button>
                </motion.div>
              )}

              {/* 💢 穩定交往中：每學期偶發「另一半突發黏人要求」修羅場卡片 */}
              {activePartnerDemand ? (
                <motion.div
                  key={activePartnerDemand.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  className="rounded-2xl border-2 border-rose-500/80 bg-gradient-to-br from-rose-50/95 via-white to-amber-50/80 p-5 shadow-lg"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-0.5 text-[11px] font-black tracking-wider text-white shadow-sm">
                      <Heart className="h-3 w-3 fill-white" />
                      💢 另一半突發要求（請先處理！）
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-nccu-navy/10 px-2.5 py-0.5 text-[11px] font-bold text-nccu-navy">
                      <MapPin className="h-3 w-3 text-rose-600" />
                      {activePartnerDemand.location}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-serif text-xl font-black text-nccu-navy">
                      {activePartnerDemand.title}
                    </h4>
                    <span className="rounded-lg bg-rose-100 px-2.5 py-0.5 font-mono text-xs font-bold text-rose-700">
                      {loveProfile.partner?.emoji} {loveProfile.partner?.name}・戀愛指數{" "}
                      {loveProfile.affection}/100
                    </span>
                  </div>

                  <div className="mt-3 rounded-xl border-l-4 border-rose-500 bg-white/90 px-4 py-3 font-serif text-sm leading-7 text-nccu-ink shadow-inner">
                    {activePartnerDemand.demandText}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => onResolvePartnerDemand("comply")}
                      className="group flex w-full items-start justify-between gap-3 rounded-xl border border-rose-300 bg-white/95 px-4 py-3 text-left shadow-sm transition hover:border-rose-500 hover:bg-rose-50/60"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                          <Heart className="h-3.5 w-3.5 fill-rose-600" />
                        </span>
                        <div>
                          <div className="text-sm font-bold text-nccu-navy group-hover:text-rose-700">
                            乖乖服從：{activePartnerDemand.complyLabel}
                          </div>
                          <div className="mt-0.5 text-xs text-nccu-ink-muted">
                            消耗本學期 <strong className="text-rose-700">1 點 AP</strong>，但戀愛指數 +18（衝 70 修滿戀愛學分）
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-rose-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-rose-800">
                        -1 AP
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onResolvePartnerDemand("refuse")}
                      className="group flex w-full items-start justify-between gap-3 rounded-xl border border-amber-300 bg-white/95 px-4 py-3 text-left shadow-sm transition hover:border-amber-500 hover:bg-amber-50/60"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                          <HeartCrack className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <div className="text-sm font-bold text-nccu-navy group-hover:text-amber-800">
                            不服從：{activePartnerDemand.refuseLabel}
                          </div>
                          <div className="mt-0.5 text-xs text-nccu-ink-muted">
                            不耗 AP！但戀愛指數 <strong className="text-amber-800">-22</strong>，且有{" "}
                            <strong className="font-mono text-red-700">
                              {Math.round(
                                getRefusalBreakupChance(
                                  Math.max(0, loveProfile.affection - 22)
                                ) * 100
                              )}
                              %
                            </strong>{" "}
                            機率當場觸發分手！
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                        不耗 AP
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onResolvePartnerDemand("cheat")}
                      className="group flex w-full items-start justify-between gap-3 rounded-xl border border-red-400/80 bg-gradient-to-r from-red-50/90 to-rose-50/90 px-4 py-3 text-left shadow-sm transition hover:border-red-600 hover:from-red-100/90 hover:to-rose-100/90"
                    >
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-red-600 text-white">
                          <Flame className="h-3.5 w-3.5" />
                        </span>
                        <div>
                          <div className="text-sm font-black text-red-900">
                            受夠了！直接劈腿出軌（立刻分手）
                          </div>
                          <div className="mt-0.5 text-xs text-red-800/90">
                            ⚠️ 當學期重罰：全校交流版＆Dcard 炎上（社交 -30、精神 -26、荷包 -NT$3,000、GPA -0.18、強制 -1 AP！）
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        嚴重重罰
                      </span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  {/* 剛剛執行完行動的精簡輕小說回饋卡 */}
                  <AnimatePresence mode="wait">
                    {actionFeedback && (
                      <motion.div
                        key={`${actionFeedback.actionName}-${actionFeedback.text}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-2xl border border-nccu-gold/60 bg-white/95 p-3.5 shadow-sm"
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-serif text-sm font-black text-nccu-navy">
                            <span className="text-base">{actionFeedback.icon}</span>
                            {actionFeedback.actionName}
                          </span>
                          <DeltaChips delta={actionFeedback.delta} />
                        </div>
                        <p className="font-serif text-xs leading-relaxed text-nccu-ink">
                          「{actionFeedback.text}」
                        </p>
                        {actionFeedback.delayNotice && (
                          <p
                            className={`mt-1.5 rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                              actionFeedback.delayNotice.startsWith("🚨") ||
                              actionFeedback.delayNotice.startsWith("💔")
                                ? "bg-red-50 text-red-800"
                                : "bg-purple-50 text-purple-800"
                            }`}
                          >
                            {actionFeedback.delayNotice}
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* === 核心主動行動卡牌區（移至正中央！可點選排最前面） === */}
                  {clickableActions.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-nccu-navy">
                          目前可執行行動（點擊消耗 1 AP）
                        </span>
                        <span className="text-[11px] text-nccu-ink-muted">
                          剩餘 <strong className="font-mono text-nccu-burgundy">{ap}</strong> 點 AP
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {clickableActions.map((action) => {
                          const keys: StatKey[] = ["gpa", "social", "money", "liver", "san"];
                          const previews = keys.filter(
                            (k) =>
                              typeof action.delta[k] === "number" &&
                              action.delta[k] !== 0
                          );

                          return (
                            <motion.button
                              key={action.id}
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.985 }}
                              onClick={() => onSelectAction(action)}
                              title={action.description}
                              className={`group flex flex-col justify-between rounded-xl border border-nccu-navy/15 border-l-4 bg-white/95 p-3.5 text-left shadow-sm transition hover:bg-nccu-paper-card hover:shadow-card ${
                                ACCENT_STYLES[action.accent]
                              }`}
                            >
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-nccu-paper text-lg shadow-inner">
                                    {action.icon}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-1">
                                      <span className="text-sm font-black text-nccu-navy group-hover:text-nccu-burgundy">
                                        {action.name}
                                      </span>
                                      {action.isDepartmentSpecial && (
                                        <span className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-black text-amber-800">
                                          <Sparkles className="h-2.5 w-2.5" />
                                          本系專屬
                                        </span>
                                      )}
                                    </div>
                                    <div className="mt-0.5 line-clamp-1 text-[11px] text-nccu-ink-muted">
                                      {action.subtitle}
                                    </div>
                                  </div>
                                </div>
                                <span className="shrink-0 rounded-md bg-nccu-burgundy/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-nccu-burgundy">
                                  -{action.apCost} AP
                                </span>
                              </div>

                              <div className="mt-2.5 flex flex-wrap gap-1">
                                {action.causesDelaySemesters && (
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
                    </div>
                  )}

                  {/* 推進至期中事件按鈕（AP 用完時高亮度置於可點行動正下方！） */}
                  <div className="pt-1">
                    {ap === 0 ? (
                      <motion.button
                        type="button"
                        initial={{ scale: 0.96 }}
                        animate={{ scale: 1 }}
                        whileHover={{ y: -2 }}
                        onClick={onEnterMidtermEvent}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nccu-burgundy to-nccu-burgundy-deep px-6 py-3.5 text-sm font-bold tracking-wider text-white shadow-lg transition hover:shadow-xl"
                      >
                        <Sparkles className="h-4 w-4" />
                        行動點數已分配完畢！進入 {semesterLabel} 期中校園事件
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    ) : (
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={onEnterMidtermEvent}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-nccu-navy/20 bg-white/80 px-3.5 py-1.5 text-xs font-bold text-nccu-navy transition hover:border-nccu-burgundy hover:text-nccu-burgundy"
                        >
                          跳過剩餘規劃・直接進入期中事件
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* === 目前不可點選／尚未解鎖的行動（自動沉澱到最下方！） === */}
                  {unavailableActions.length > 0 && (
                    <div className="border-t border-nccu-navy/10 pt-3">
                      <p className="mb-2 text-[11px] font-bold text-nccu-ink-muted">
                        尚未開放或暫不可選的行動（順位後移）
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {unavailableActions.map(({ action, reason }) => (
                          <div
                            key={action.id}
                            title={action.description}
                            className="flex items-center justify-between gap-2 rounded-xl border border-nccu-navy/10 bg-nccu-paper/65 px-3 py-2 opacity-60"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/70 text-sm">
                                {reason === "grade" ? (
                                  <Lock className="h-3.5 w-3.5 text-nccu-ink-muted" />
                                ) : (
                                  action.icon
                                )}
                              </span>
                              <div className="min-w-0">
                                <div className="truncate text-xs font-bold text-nccu-navy">
                                  {action.name}
                                </div>
                                <div className="truncate text-[10px] text-nccu-ink-muted">
                                  {action.subtitle}
                                </div>
                              </div>
                            </div>

                            {reason === "grade" ? (
                              <span className="shrink-0 rounded-md bg-nccu-navy/10 px-1.5 py-0.5 text-[10px] font-bold text-nccu-navy">
                                🔒 {action.unlockLabel}
                              </span>
                            ) : reason === "scandal" ? (
                              <span className="shrink-0 rounded-md bg-red-100 px-1.5 py-0.5 text-[10px] font-bold text-red-700">
                                🔥 炎上停修
                              </span>
                            ) : reason === "exchanged" ? (
                              <span className="inline-flex shrink-0 items-center gap-0.5 rounded-md bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                                <CheckCircle2 className="h-3 w-3" />
                                已交換
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-md bg-nccu-navy/8 px-1.5 py-0.5 text-[10px] font-bold text-nccu-ink-muted">
                                AP 不足
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          )}

          {/* === 狀態 2：AI 載入事件動畫 === */}
          {subPhase !== "planning" && isLoadingAI && !currentEvent && (
            <motion.div
              key="loading-event"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex min-h-[360px] flex-col items-center justify-center text-center"
            >
              <motion.div
                animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.06, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-nccu-navy text-3xl text-nccu-gold shadow-lg"
              >
                🎴
              </motion.div>
              <p className="font-serif text-base font-bold text-nccu-navy">
                正在抽取政大校園突發事件卡……
              </p>
            </motion.div>
          )}

          {/* === 狀態 3：校園隨機事件互動卡片 === */}
          {subPhase !== "planning" && currentEvent && (
            <motion.div
              key={`${currentEvent.id}-${subPhase}`}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col gap-5"
            >
              {/* 事件標頭 */}
              <div className="border-b border-nccu-navy/10 pb-4">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-nccu-burgundy px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-white">
                    {currentEvent.category}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-nccu-navy/8 px-2.5 py-0.5 text-[11px] font-bold text-nccu-navy">
                    <MapPin className="h-3 w-3 text-nccu-burgundy" />
                    {currentEvent.location}
                  </span>
                  <span className="ml-auto font-mono text-[11px] text-nccu-ink-muted">
                    事件 #{subPhase === "event_midterm" ? "01" : "02"}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-black tracking-wide text-nccu-navy">
                  {currentEvent.title}
                </h3>

                {/* 輕小說風格情境本文區塊 */}
                <div className="mt-3 rounded-2xl border-l-4 border-nccu-burgundy bg-nccu-paper/90 px-4 py-3.5 shadow-inner">
                  <p className="font-serif text-[15px] leading-7 text-nccu-ink">
                    {currentEvent.narrative}
                  </p>
                </div>
              </div>

              {/* 尚未選擇：顯示三個選項按鈕 + 自訂行動輸入框 */}
              {!eventOutcome ? (
                <div className="space-y-4">
                  <div className="space-y-2.5">
                    <p className="text-xs font-bold tracking-wider text-nccu-navy">
                      選擇你的應對策略：
                    </p>
                    {currentEvent.choices.map((choice, idx) => (
                      <motion.button
                        key={choice.id}
                        type="button"
                        disabled={isLoadingAI}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => onChooseOption(choice)}
                        className="group flex w-full items-start justify-between gap-3 rounded-xl border border-nccu-navy/15 bg-white/90 px-4 py-3 text-left shadow-sm transition hover:border-nccu-burgundy hover:bg-nccu-paper-card hover:shadow-md disabled:opacity-50"
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-nccu-navy/10 font-mono text-xs font-black text-nccu-navy transition group-hover:bg-nccu-burgundy group-hover:text-white">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <div>
                            <div className="text-sm font-bold text-nccu-navy group-hover:text-nccu-burgundy-deep">
                              {choice.label}
                            </div>
                            <div className="mt-0.5 text-xs text-nccu-ink-muted">
                              {choice.sublabel}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-nccu-gold/50 bg-nccu-paper px-2.5 py-0.5 text-[11px] font-bold text-nccu-navy">
                          {choice.tag}
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  {/* 自訂行動輸入框 */}
                  <form
                    onSubmit={handleCustomSubmit}
                    className="rounded-2xl border border-nccu-gold/60 bg-gradient-to-br from-nccu-paper-warm/90 to-white/90 p-4 shadow-sm"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <label
                        htmlFor="custom-action-input"
                        className="flex items-center gap-1.5 text-xs font-bold text-nccu-navy"
                      >
                        <Feather className="h-3.5 w-3.5 text-nccu-burgundy" />
                        自訂行動輸入框（輸入你想做的奇葩解法！）
                      </label>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          geminiConnected
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-nccu-navy/10 text-nccu-navy"
                        }`}
                      >
                        {geminiConnected
                          ? "✨ Gemini 真實 AI 即時判讀"
                          : "本地情境裁判就緒"}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="custom-action-input"
                        type="text"
                        maxLength={80}
                        value={customInput}
                        onChange={(e) => setCustomInput(e.target.value)}
                        disabled={isLoadingAI}
                        placeholder={currentEvent.customPlaceholder}
                        className="flex-1 rounded-xl border border-nccu-navy/20 bg-white px-3.5 py-2.5 text-sm text-nccu-ink outline-none transition placeholder:text-nccu-ink-muted/60 focus:border-nccu-burgundy focus:ring-2 focus:ring-nccu-burgundy/15"
                      />
                      <button
                        type="submit"
                        disabled={isLoadingAI || !customInput.trim()}
                        className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-nccu-navy px-4 py-2.5 text-xs font-bold tracking-wider text-white shadow-sm transition hover:bg-nccu-burgundy disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <Send className="h-3.5 w-3.5" />
                        {isLoadingAI ? "裁判思考中…" : "送出奇招"}
                      </button>
                    </div>
                  </form>
                </div>
              ) : (
                /* 已選擇：顯示輕小說後日談與數值變化 */
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="rounded-2xl border border-nccu-gold/70 bg-white/95 p-5 shadow-card">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-nccu-burgundy/12 px-3 py-0.5 text-xs font-bold text-nccu-burgundy">
                        <Sparkles className="h-3.5 w-3.5" />
                        {eventOutcome.isCustom
                          ? eventOutcome.aiSource === "gemini"
                            ? `Gemini AI 情境判定・${eventOutcome.tag}`
                            : `情境裁判判定・${eventOutcome.tag}`
                          : `抉擇結果・${eventOutcome.tag}`}
                      </span>
                      {eventOutcome.isCustom && eventOutcome.userInput && (
                        <span className="text-xs italic text-nccu-ink-muted">
                          你輸入了：「{eventOutcome.userInput}」
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif text-lg font-black text-nccu-navy">
                      {eventOutcome.title}
                    </h4>
                    <p className="mt-2 font-serif text-[15px] leading-7 text-nccu-ink">
                      {eventOutcome.text}
                    </p>

                    <div className="mt-4 border-t border-nccu-navy/10 pt-3">
                      <DeltaChips delta={eventOutcome.delta} />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onProceedAfterEvent}
                    disabled={isLoadingAI}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nccu-navy to-nccu-navy-soft px-6 py-3.5 text-sm font-bold tracking-wider text-white shadow-lg transition hover:-translate-y-0.5 hover:from-nccu-burgundy hover:to-nccu-burgundy-deep"
                  >
                    {subPhase === "event_midterm"
                      ? "繼續進入本學期・期末校園事件 (2/2)"
                      : semesterIndex >= maxSemesters
                        ? `🎓 完成 ${semesterLabel}！揭曉政大畢業總結報告`
                        : `結束 ${semesterLabel}・邁向 ${ALL_SEMESTER_LABELS[semesterIndex]}`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </main>
  );
}
