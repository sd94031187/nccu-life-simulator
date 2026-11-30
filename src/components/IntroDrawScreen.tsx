"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  Dices,
  RefreshCw,
  Sparkles,
  Users,
} from "lucide-react";
import { CAMPUS_BG_LABELS, CampusBgTheme } from "@/components/CampusBackdrop";
import { NCCU_ALUMNI_AVATARS, pickAlumniForCollege } from "@/data/nccuAlumni";
import {
  drawWeightedCollegeAndDepartment,
  RANDOM_STUDENT_NAMES,
} from "@/data/nccuColleges";
import { INITIAL_LOVE_PROFILE } from "@/data/nccuLove";
import { NCCU_TRAITS } from "@/data/nccuTraits";
import { computeInitialStats } from "@/hooks/useGameEngine";
import { AlumniAvatar, PlayerProfile, Trait } from "@/types/game";

interface IntroDrawScreenProps {
  onStartGame: (profile: PlayerProfile) => void;
  bgTheme: CampusBgTheme;
  onToggleBgTheme: () => void;
}

function drawWeightedProfile(name: string): PlayerProfile {
  const { college, department, probabilityPercent } =
    drawWeightedCollegeAndDepartment();
  const shuffledTraits = [...NCCU_TRAITS].sort(() => Math.random() - 0.5);
  const traits: Trait[] = shuffledTraits.slice(0, 2);
  const avatar = pickAlumniForCollege(college.id);

  return {
    name: name.trim() || RANDOM_STUDENT_NAMES[0],
    college,
    department: department.name,
    departmentEnrollment: department.enrollment,
    drawProbabilityPercent: probabilityPercent,
    traits,
    avatar,
    love: { ...INITIAL_LOVE_PROFILE },
  };
}

export function IntroDrawScreen({
  onStartGame,
  bgTheme,
  onToggleBgTheme,
}: IntroDrawScreenProps) {
  const [studentName, setStudentName] = useState<string>("林木柵");
  const [drawnProfile, setDrawnProfile] = useState<PlayerProfile | null>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [drawSeed, setDrawSeed] = useState<number>(0);

  const handleRandomName = () => {
    const candidates = RANDOM_STUDENT_NAMES.filter((n) => n !== studentName);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    setStudentName(next);
  };

  const handleDrawCards = () => {
    setIsDrawing(true);
    setDrawnProfile(null);
    setTimeout(() => {
      const next = drawWeightedProfile(studentName);
      setDrawnProfile(next);
      setDrawSeed((s) => s + 1);
      setIsDrawing(false);
    }, 480);
  };

  const handleSelectAlumni = (avatar: AlumniAvatar) => {
    if (!drawnProfile) return;
    setDrawnProfile({ ...drawnProfile, avatar });
  };

  const previewStats = drawnProfile ? computeInitialStats(drawnProfile) : null;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-8">
      {/* 右上角校園背景切換按鈕 */}
      <div className="fixed right-4 top-4 z-30">
        <button
          type="button"
          onClick={onToggleBgTheme}
          className="inline-flex items-center gap-1.5 rounded-full border border-nccu-gold/70 bg-nccu-paper-card/90 px-3.5 py-1.5 text-xs font-bold text-nccu-navy shadow-card backdrop-blur-md transition hover:border-nccu-burgundy hover:text-nccu-burgundy"
        >
          <Building2 className="h-3.5 w-3.5 text-nccu-burgundy" />
          校園背景：{CAMPUS_BG_LABELS[bgTheme]}（點我切換）
        </button>
      </div>

      {/* 頂部政大官方校徽與主標題 */}
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5 flex flex-col items-center text-center"
      >
        <div className="mb-3 flex h-20 w-20 items-center justify-center rounded-full border-2 border-nccu-gold bg-white/95 p-2 shadow-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/nccu-crest.png"
            alt="國立政治大學校徽"
            className="h-full w-full object-contain"
          />
        </div>
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-nccu-gold/60 bg-nccu-paper-card/90 px-4 py-1 text-[11px] font-bold tracking-[0.2em] text-nccu-navy shadow-sm">
          NATIONAL CHENGCHI UNIVERSITY・親愛精誠
        </div>
        <h1 className="font-serif text-4xl font-black tracking-wide text-nccu-navy drop-shadow-sm sm:text-5xl">
          政大人的一生
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-nccu-ink sm:text-base">
          依據政大各系真實大學部在學人數加權抽籤！每個科系都有專屬實習與國考路線，
          <br className="hidden sm:inline" />
          下學期還能拚 114 學年真實通過率的雙主修／輔系與大二海外交換（必延畢）！
        </p>
      </motion.div>

      {/* 主桌遊抽卡祭壇卡片 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="paper-card card-gold-frame w-full max-w-5xl rounded-3xl p-6 sm:p-8"
      >
        {/* 姓名輸入列 */}
        <div className="flex flex-col items-stretch justify-between gap-4 border-b border-nccu-navy/10 pb-6 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label
              htmlFor="student-name"
              className="mb-1.5 block text-xs font-bold tracking-wider text-nccu-navy"
            >
              新生姓名（將印製於你的政大學生證與畢業證書）
            </label>
            <div className="flex items-center gap-2">
              <input
                id="student-name"
                type="text"
                maxLength={12}
                value={studentName}
                onChange={(e) => {
                  const val = e.target.value;
                  setStudentName(val);
                  if (drawnProfile) {
                    setDrawnProfile({
                      ...drawnProfile,
                      name: val.trim() || "林木柵",
                    });
                  }
                }}
                placeholder="輸入你的名字…"
                className="w-full rounded-xl border border-nccu-navy/20 bg-white/90 px-4 py-2.5 font-serif text-base font-bold text-nccu-navy outline-none transition focus:border-nccu-burgundy focus:ring-2 focus:ring-nccu-burgundy/20"
              />
              <button
                type="button"
                onClick={handleRandomName}
                title="隨機產生政大風格姓名"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-nccu-navy/15 bg-nccu-paper-warm px-3.5 py-2.5 text-xs font-bold text-nccu-navy transition hover:bg-nccu-navy hover:text-white"
              >
                <Dices className="h-4 w-4" />
                隨機取名
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDrawCards}
            disabled={isDrawing}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-nccu-burgundy to-nccu-burgundy-deep px-6 py-3 text-sm font-bold tracking-wider text-nccu-paper shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:opacity-60"
          >
            {drawnProfile ? (
              <>
                <RefreshCw
                  className={`h-4 w-4 ${isDrawing ? "animate-spin" : ""}`}
                />
                重新抽卡
              </>
            ) : (
              <>
                <Sparkles
                  className={`h-4 w-4 ${isDrawing ? "animate-spin" : ""}`}
                />
                開始新人生
              </>
            )}
          </button>
        </div>

        {/* 抽卡動畫區 */}
        <div className="mt-6 min-h-[310px]">
          <AnimatePresence mode="wait">
            {!drawnProfile && !isDrawing && (
              <motion.div
                key="empty-deck"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="mb-5 flex items-center justify-center gap-3">
                  {["實人數系級", "政大天賦 I", "政大天賦 II"].map(
                    (cardTitle, i) => (
                      <motion.div
                        key={cardTitle}
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 2.6,
                          repeat: Infinity,
                          delay: i * 0.25,
                        }}
                        className="flex h-36 w-24 flex-col items-center justify-center rounded-2xl border-2 border-nccu-gold/70 bg-gradient-to-b from-nccu-navy to-nccu-navy-deep p-2 text-nccu-paper shadow-card sm:h-40 sm:w-28"
                      >
                        <span className="mb-2 text-2xl opacity-90">
                          {i === 0 ? "🏛️" : "✨"}
                        </span>
                        <span className="font-serif text-xs font-bold tracking-wider text-nccu-gold-light">
                          {cardTitle}
                        </span>
                        <span className="mt-1 text-[10px] text-white/60">
                          尚未翻開
                        </span>
                      </motion.div>
                    )
                  )}
                </div>
                <p className="text-sm text-nccu-ink-muted">
                  點擊右上角{" "}
                  <strong className="text-nccu-burgundy">「開始新人生」</strong>
                  ，依政大各系真實人數比例抽取你的錄取科系、雙天賦與代表校友頭像！
                </p>
              </motion.div>
            )}

            {isDrawing && (
              <motion.div
                key="shuffling"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-16"
              >
                <motion.div
                  animate={{ rotateY: [0, 180, 360], scale: [1, 1.08, 1] }}
                  transition={{ duration: 0.65, repeat: Infinity }}
                  className="mb-4 flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-nccu-gold bg-nccu-navy text-3xl text-nccu-gold shadow-xl"
                >
                  🎴
                </motion.div>
                <p className="font-serif text-base font-bold tracking-widest text-nccu-navy">
                  正在依政大在學人數比例加權抽籤……
                </p>
              </motion.div>
            )}

            {drawnProfile && !isDrawing && previewStats && (
              <motion.div
                key={`drawn-${drawSeed}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                {/* 三張翻開的命運卡牌 */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {/* 卡牌 1：錄取學院與系級（含在學人數與機率） */}
                  <motion.div
                    initial={{ opacity: 0, rotateY: 90, y: 12 }}
                    animate={{ opacity: 1, rotateY: 0, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className="relative flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-nccu-navy/25 bg-gradient-to-b from-nccu-navy to-nccu-navy-deep p-5 text-nccu-paper shadow-card"
                  >
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="rounded-full bg-nccu-gold/25 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-nccu-gold-light">
                          真實人數加權抽籤
                        </span>
                        <span className="text-lg">🏛️</span>
                      </div>
                      <h3 className="font-serif text-xl font-black tracking-wide text-white">
                        {drawnProfile.college.name}
                      </h3>
                      <p className="mt-0.5 text-sm font-bold text-nccu-gold-light">
                        {drawnProfile.department}
                      </p>
                      <p className="mt-2.5 text-xs italic text-white/80">
                        「{drawnProfile.college.tagline}」
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-white/75">
                        {drawnProfile.college.description}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] text-nccu-gold-light">
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        在學約 {drawnProfile.departmentEnrollment} 人
                      </span>
                      <span className="font-mono font-bold">
                        中籤率 {drawnProfile.drawProbabilityPercent}%
                      </span>
                    </div>
                  </motion.div>

                  {/* 卡牌 2 & 3：兩個政大天賦 */}
                  {drawnProfile.traits.map((trait, index) => (
                    <motion.div
                      key={trait.id}
                      initial={{ opacity: 0, rotateY: 90, y: 12 }}
                      animate={{ opacity: 1, rotateY: 0, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.2 + index * 0.14 }}
                      className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-nccu-gold/60 bg-white/95 p-5 shadow-card"
                    >
                      <div>
                        <div className="mb-2 flex items-center justify-between">
                          <span className="rounded-full bg-nccu-burgundy/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-nccu-burgundy">
                            政大天賦 {index === 0 ? "I" : "II"}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-black ${
                              trait.rarity === "SSR"
                                ? "bg-amber-400/25 text-amber-800 ring-1 ring-amber-400"
                                : trait.rarity === "SR"
                                  ? "bg-nccu-burgundy/15 text-nccu-burgundy"
                                  : "bg-nccu-navy/10 text-nccu-navy"
                            }`}
                          >
                            {trait.rarity}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{trait.icon}</span>
                          <h3 className="font-serif text-lg font-black text-nccu-navy">
                            {trait.name}
                          </h3>
                        </div>
                        <p className="mt-1.5 text-xs font-medium text-nccu-burgundy">
                          {trait.tagline}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-nccu-ink-muted">
                          {trait.description}
                        </p>
                      </div>
                      <div className="mt-3 rounded-lg bg-nccu-paper px-2.5 py-1.5 text-[11px] font-bold text-nccu-navy">
                        ✦ {trait.effectSummary}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* 知名政大校友頭像選擇列 */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38 }}
                  className="rounded-2xl border border-nccu-navy/12 bg-white/85 p-4"
                >
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-nccu-navy">
                        代表你的政大知名校友／創校傳奇大頭貼（共 {NCCU_ALUMNI_AVATARS.length} 位可自由切換）
                      </span>
                      <p className="text-[11px] text-nccu-ink-muted">
                        目前頭像：
                        <strong className="text-nccu-burgundy">
                          {drawnProfile.avatar.name}
                        </strong>
                        （{drawnProfile.avatar.nccuBackground}）— 「
                        {drawnProfile.avatar.quote}」
                      </p>
                    </div>
                  </div>
                  <div className="grid max-h-40 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                    {NCCU_ALUMNI_AVATARS.map((alumni) => {
                      const active = drawnProfile.avatar.id === alumni.id;
                      return (
                        <button
                          key={alumni.id}
                          type="button"
                          onClick={() => handleSelectAlumni(alumni)}
                          className={`flex items-center gap-2 rounded-xl border px-2 py-1.5 text-left transition ${
                            active
                              ? "border-nccu-burgundy bg-nccu-burgundy/10 ring-2 ring-nccu-burgundy/25"
                              : "border-nccu-navy/12 bg-nccu-paper/70 hover:border-nccu-navy/40"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={alumni.imagePath}
                            alt={alumni.name}
                            className="h-9 w-9 shrink-0 rounded-lg object-cover object-top shadow-sm"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold text-nccu-navy">
                              {alumni.name.split("（")[0]}
                            </div>
                            <div className="truncate text-[10px] text-nccu-ink-muted">
                              {alumni.nccuBackground.slice(0, 7)}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>

                {/* 初始五大數值預覽與正式入學按鈕 */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-nccu-navy/15 bg-nccu-paper-warm/80 px-5 py-4 sm:flex-row"
                >
                  <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:justify-start">
                    <span className="font-bold text-nccu-navy">初始數值：</span>
                    <span>
                      🫀 肝指數{" "}
                      <strong className="font-mono text-nccu-navy">
                        {previewStats.liver}
                      </strong>
                    </span>
                    <span>
                      🧠 精神狀態{" "}
                      <strong className="font-mono text-nccu-navy">
                        {previewStats.san}
                      </strong>
                    </span>
                    <span>
                      📚 GPA{" "}
                      <strong className="font-mono text-nccu-navy">
                        {previewStats.gpa.toFixed(2)}
                      </strong>
                    </span>
                    <span>
                      🤝 社交{" "}
                      <strong className="font-mono text-nccu-navy">
                        {previewStats.social}
                      </strong>
                    </span>
                    <span>
                      💰 荷包{" "}
                      <strong className="font-mono text-nccu-navy">
                        NT${previewStats.money.toLocaleString()}
                      </strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onStartGame({
                        ...drawnProfile,
                        name: studentName.trim() || drawnProfile.name,
                      })
                    }
                    className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-nccu-navy px-6 py-3 text-sm font-bold tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:bg-nccu-navy-soft hover:shadow-lg"
                  >
                    帶著手牌・正式入學
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <p className="mt-5 text-xs text-nccu-ink-muted">
        v2.0 政大深度版・依實際人數加權抽籤、26 個政大在地事件、雙主修延畢系統與知名校友頭像
      </p>
    </div>
  );
}
