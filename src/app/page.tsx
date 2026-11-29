"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, GraduationCap, RotateCcw, Sparkles } from "lucide-react";
import { CenterStage } from "@/components/CenterStage";
import { DoubleMajorModal } from "@/components/DoubleMajorModal";
import { EndingModal } from "@/components/EndingModal";
import { FloatingDeltaOverlay } from "@/components/FloatingDeltaOverlay";
import { IntroDrawScreen } from "@/components/IntroDrawScreen";
import { LeftSidebar } from "@/components/LeftSidebar";
import { RightSidebar } from "@/components/RightSidebar";
import { useGameEngine } from "@/hooks/useGameEngine";

export default function HomePage() {
  const game = useGameEngine();
  const [showDoubleMajorModal, setShowDoubleMajorModal] = useState(false);
  const [geminiConnected, setGeminiConnected] = useState(false);

  useEffect(() => {
    fetch("/api/gemini/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.connected) setGeminiConnected(true);
      })
      .catch(() => {});
  }, []);

  // 階段一：開局入學抽卡畫面
  if (game.phase === "intro" || !game.profile) {
    return <IntroDrawScreen onStartGame={game.startNewLife} />;
  }

  // 階段三：提早結束或畢業總結畫面
  if (game.phase === "ending" && game.endingResult) {
    return (
      <EndingModal
        profile={game.profile}
        stats={game.stats}
        semesterIndex={game.semesterIndex}
        maxSemesters={game.maxSemesters}
        ending={game.endingResult.ending}
        personalizedComment={game.endingResult.personalizedComment}
        unlockedAchievementIds={game.unlockedAchievementIds}
        onRestart={game.resetToIntro}
      />
    );
  }

  // 階段二：三欄式響應式主遊戲畫面
  return (
    <div className="min-h-screen pb-10">
      {/* 漂浮數值增減提示動畫 */}
      <FloatingDeltaOverlay items={game.floatingDeltas} />

      {/* 下學期限定：雙主修／輔系申請彈窗 */}
      <DoubleMajorModal
        isOpen={showDoubleMajorModal}
        semesterLabel={game.semesterLabel}
        profile={game.profile}
        stats={game.stats}
        onClose={() => setShowDoubleMajorModal(false)}
        onApply={game.applyForSecondaryDegree}
      />

      {/* 成就解鎖即時浮動通知 */}
      <AnimatePresence>
        {game.recentAchievement && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.92 }}
            className="fixed right-4 top-20 z-50 flex max-w-xs items-center gap-3 rounded-2xl border-2 border-nccu-gold bg-nccu-navy px-4 py-3 text-white shadow-2xl"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nccu-gold/20 text-2xl">
              {game.recentAchievement.icon}
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-nccu-gold-light">
                <Award className="h-3 w-3" />
                解鎖政大成就！
              </div>
              <div className="truncate font-serif text-sm font-black">
                {game.recentAchievement.title}
              </div>
              <p className="truncate text-[11px] text-white/75">
                {game.recentAchievement.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 頂部導覽橫幅 */}
      <header className="sticky top-0 z-30 border-b border-nccu-navy/12 bg-nccu-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-nccu-navy to-nccu-burgundy text-nccu-gold-light shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-serif text-base font-black tracking-wide text-nccu-navy sm:text-lg">
                政大人的一生
                <span className="ml-2 hidden text-xs font-medium tracking-wider text-nccu-ink-muted sm:inline">
                  NCCU Life Simulator
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className={`hidden items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold md:inline-flex ${
                geminiConnected
                  ? "border-emerald-300 bg-emerald-50/90 text-emerald-800"
                  : "border-nccu-gold/50 bg-white/80 text-nccu-navy"
              }`}
            >
              <Sparkles className="h-3 w-3 text-nccu-burgundy" />
              {geminiConnected
                ? "Google Gemini AI 即時連線中"
                : "引擎：本地政大劇本模式 (26事件)"}
            </span>
            <button
              type="button"
              onClick={game.resetToIntro}
              className="inline-flex items-center gap-1.5 rounded-xl border border-nccu-navy/15 bg-white/90 px-3 py-1.5 text-xs font-bold text-nccu-navy transition hover:border-nccu-burgundy hover:text-nccu-burgundy"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              重開人生
            </button>
          </div>
        </div>
      </header>

      {/* 三欄式響應式遊戲主舞台 */}
      <div className="mx-auto mt-5 grid max-w-[1440px] grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-12">
        {/* 左側邊欄：角色資訊與五大生存量表 */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-20">
            <LeftSidebar
              profile={game.profile}
              stats={game.stats}
              onChangeAvatar={game.changeAvatar}
            />
          </div>
        </div>

        {/* 中間主舞台：時間軸、故事事件卡片與自訂行動 */}
        <div className="lg:col-span-6">
          <CenterStage
            semesterIndex={game.semesterIndex}
            maxSemesters={game.maxSemesters}
            semesterLabel={game.semesterLabel}
            subPhase={game.subPhase}
            ap={game.ap}
            canApplySecondaryDegree={game.canApplySecondaryDegree}
            currentEvent={game.currentEvent}
            eventOutcome={game.eventOutcome}
            actionFeedback={game.actionFeedback}
            isLoadingAI={game.isLoadingAI}
            geminiConnected={geminiConnected}
            storyLog={game.storyLog}
            onOpenDoubleMajorModal={() => setShowDoubleMajorModal(true)}
            onEnterMidtermEvent={() => game.enterEventPhase("event_midterm")}
            onChooseOption={game.chooseEventOption}
            onSubmitCustomAction={game.submitCustomAction}
            onProceedAfterEvent={game.proceedAfterEvent}
          />
        </div>

        {/* 右側邊欄：剩餘 AP (2點)、各系專屬行動卡牌與政大成就圖鑑 */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-20">
            <RightSidebar
              ap={game.ap}
              maxAp={game.maxAp}
              semesterIndex={game.semesterIndex}
              subPhase={game.subPhase}
              actions={game.availableActions}
              hasExchanged={game.profile.hasExchanged}
              unlockedAchievementIds={game.unlockedAchievementIds}
              onSelectAction={game.performSemesterAction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
