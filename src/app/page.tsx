"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Building2, RotateCcw, Sparkles } from "lucide-react";
import { BgmPlayer } from "@/components/BgmPlayer";
import {
  CAMPUS_BG_LABELS,
  CampusBackdrop,
  CampusBgTheme,
} from "@/components/CampusBackdrop";
import { CenterStage } from "@/components/CenterStage";
import { ClownRoastModal } from "@/components/ClownRoastModal";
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
  const [bgTheme, setBgTheme] = useState<CampusBgTheme>("monument");

  useEffect(() => {
    fetch("/api/gemini/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.connected) setGeminiConnected(true);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (game.phase === "ending") {
      setShowDoubleMajorModal(false);
    }
  }, [game.phase]);

  const toggleBgTheme = () =>
    setBgTheme((prev) =>
      prev === "monument"
        ? "commerce"
        : prev === "commerce"
          ? "admin"
          : "monument"
    );

  return (
    <div className="relative min-h-screen">
      {/* 全畫面政大校園水彩繪畫背景（商學院外觀 / 行政大樓），跨階段常駐不閃爍 */}
      <CampusBackdrop theme={bgTheme} />

      {/* 全站常駐《政大校歌》背景音樂播放器（抽卡 → 上學 → 畢業全程不中斷！） */}
      <BgmPlayer />

      {/* 告白失敗或分手時跳出的「🤡 小丑嘲諷彈窗」 */}
      <ClownRoastModal
        roast={game.clownRoast}
        onDismiss={game.dismissClownRoast}
      />

      {game.phase === "intro" || !game.profile ? (
        <IntroDrawScreen
          onStartGame={game.startNewLife}
          bgTheme={bgTheme}
          onToggleBgTheme={toggleBgTheme}
        />
      ) : game.phase === "ending" && game.endingResult ? (
        <EndingModal
          profile={game.profile}
          stats={game.stats}
          semesterIndex={game.semesterIndex}
          maxSemesters={game.maxSemesters}
          ending={game.endingResult.ending}
          personalizedComment={game.endingResult.personalizedComment}
          isEnhancingComment={game.endingResult.isEnhancingComment}
          unlockedAchievementIds={game.unlockedAchievementIds}
          onRestart={game.resetToIntro}
        />
      ) : (
        <div className="pb-14">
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

      {/* 頂部導覽橫幅（含政大官方校徽與校園背景切換） */}
      <header className="sticky top-0 z-30 border-b border-nccu-navy/15 bg-nccu-paper/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-nccu-gold/80 bg-white/95 p-1 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/nccu-crest.png"
                alt="國立政治大學校徽"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <h1 className="font-serif text-base font-black tracking-wide text-nccu-navy sm:text-lg">
                政大人的一生
                <span className="ml-2 hidden text-xs font-medium tracking-wider text-nccu-ink-muted sm:inline">
                  NCCU Life Simulator・親愛精誠
                </span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span
              className={`hidden items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold lg:inline-flex ${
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

            {/* 一鍵切換商學院外觀 / 行政大樓水彩背景 */}
            <button
              type="button"
              onClick={toggleBgTheme}
              title="切換政大校園水彩繪畫背景"
              className="inline-flex items-center gap-1.5 rounded-xl border border-nccu-gold/70 bg-white/90 px-3 py-1.5 text-xs font-bold text-nccu-navy transition hover:border-nccu-burgundy hover:text-nccu-burgundy"
            >
              <Building2 className="h-3.5 w-3.5 text-nccu-burgundy" />
              <span className="hidden sm:inline">背景：</span>
              {CAMPUS_BG_LABELS[bgTheme]}
            </button>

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

        {/* 中間主舞台：時間軸、主要行動卡牌（可點在前、不可點在後）、伴侶要求與校園事件 */}
        <div className="lg:col-span-6">
          <CenterStage
            semesterIndex={game.semesterIndex}
            maxSemesters={game.maxSemesters}
            semesterLabel={game.semesterLabel}
            subPhase={game.subPhase}
            ap={game.ap}
            maxAp={game.maxAp}
            actions={game.availableActions}
            hasExchanged={game.profile.hasExchanged}
            loveScandalLocked={
              game.profile.love?.scandalLockSemester === game.semesterIndex
            }
            canApplySecondaryDegree={game.canApplySecondaryDegree}
            loveProfile={game.profile.love}
            activePartnerDemand={game.activePartnerDemand}
            currentEvent={game.currentEvent}
            eventOutcome={game.eventOutcome}
            actionFeedback={game.actionFeedback}
            isLoadingAI={game.isLoadingAI}
            geminiConnected={geminiConnected}
            onSelectAction={game.performSemesterAction}
            onOpenDoubleMajorModal={() => setShowDoubleMajorModal(true)}
            onResolvePartnerDemand={game.resolvePartnerDemand}
            onEnterMidtermEvent={() => game.enterEventPhase("event_midterm")}
            onChooseOption={game.chooseEventOption}
            onSubmitCustomAction={game.submitCustomAction}
            onProceedAfterEvent={game.proceedAfterEvent}
          />
        </div>

        {/* 右側邊欄（精簡資訊欄）：政大青春札記與政大成就徽章 */}
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-20">
            <RightSidebar
              storyLog={game.storyLog}
              unlockedAchievementIds={game.unlockedAchievementIds}
            />
          </div>
        </div>
      </div>
        </div>
      )}
    </div>
  );
}
