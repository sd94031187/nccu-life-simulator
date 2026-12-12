"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NCCU_ACHIEVEMENTS } from "@/data/nccuAchievements";
import { getActionsForProfile } from "@/data/nccuActions";
import {
  DEFAULT_BASE_STATS,
  drawSecondaryDepartmentAndPassRate,
} from "@/data/nccuColleges";
import {
  ClownRoastData,
  drawPartnerDemand,
  drawRandomLovePartner,
  getConfessChance,
  getEncounterChance,
  getRefusalBreakupChance,
  INITIAL_LOVE_PROFILE,
  LOVE_CREDIT_AFFECTION_THRESHOLD,
  pickClownRoast,
} from "@/data/nccuLove";
import {
  evaluateCustomAction,
  fetchCampusEvent,
  fetchGeminiEndingComment,
  resolveLocalGameEnding,
} from "@/services/aiEngine";
import {
  Achievement,
  ActionCounters,
  AlumniAvatar,
  College,
  Ending,
  FloatingDeltaItem,
  GameEvent,
  GameEventChoice,
  GamePhase,
  PartnerDemand,
  PlayerProfile,
  PlayerStats,
  SecondaryDegree,
  SemesterAction,
  SemesterSubPhase,
  StatDelta,
  StatKey,
  StoryLogEntry,
} from "@/types/game";

export const ALL_SEMESTER_LABELS = [
  "大一上學期",
  "大一下學期",
  "大二上學期",
  "大二下學期",
  "大三上學期",
  "大三下學期",
  "大四上學期",
  "大四下學期",
  "大五上學期（延畢）",
  "大五下學期（延畢）",
  "大六上學期（延畢）",
  "大六下學期（延畢）",
] as const;

export const BASE_SEMESTERS = 8;
export const ABSOLUTE_MAX_SEMESTERS = 12;
export const AP_PER_SEMESTER = 2;

export interface EventOutcomeView {
  title: string;
  tag: string;
  text: string;
  delta: StatDelta;
  isCustom?: boolean;
  userInput?: string;
  aiSource?: "gemini" | "mock";
}

export interface ActionFeedbackView {
  actionName: string;
  icon: string;
  text: string;
  delta: StatDelta;
  delayNotice?: string;
}

export interface SecondaryApplicationResult {
  success: boolean;
  mode: "double_major" | "minor";
  collegeName: string;
  drawnDepartment?: string;
  probabilityPercent: number;
  message: string;
  causedDelay: boolean;
}

const INITIAL_COUNTERS: ActionCounters = {
  courseCount: 0,
  clubCount: 0,
  loveCount: 0,
  internCount: 0,
  partTimeCount: 0,
  gradPrepCount: 0,
  restCount: 0,
  exchangeCount: 0,
  customActionCount: 0,
};

function clampStats(stats: PlayerStats): PlayerStats {
  return {
    liver: Math.max(0, Math.min(100, Math.round(stats.liver))),
    san: Math.max(0, Math.min(100, Math.round(stats.san))),
    gpa: Math.max(0, Math.min(4.3, Number(stats.gpa.toFixed(2)))),
    social: Math.max(0, Math.min(100, Math.round(stats.social))),
    money: Math.round(stats.money),
  };
}

function applyDeltaToStats(current: PlayerStats, delta: StatDelta): PlayerStats {
  return clampStats({
    liver: current.liver + (delta.liver ?? 0),
    san: current.san + (delta.san ?? 0),
    gpa: current.gpa + (delta.gpa ?? 0),
    social: current.social + (delta.social ?? 0),
    money: current.money + (delta.money ?? 0),
  });
}

export function computeInitialStats(profile: PlayerProfile): PlayerStats {
  return applyDeltaToStats({ ...DEFAULT_BASE_STATS }, profile.college.initialBonus);
}

export function useGameEngine() {
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [stats, setStats] = useState<PlayerStats>({ ...DEFAULT_BASE_STATS });

  // 學期進度：預設 1 ~ 8，雙主修或交換必延畢（最高至 12 學期大六下）
  const [semesterIndex, setSemesterIndex] = useState<number>(1);
  const [maxSemesters, setMaxSemesters] = useState<number>(BASE_SEMESTERS);
  const [subPhase, setSubPhase] = useState<SemesterSubPhase>("planning");
  const [ap, setAp] = useState<number>(AP_PER_SEMESTER);

  // 下學期雙主修 / 輔系申請紀錄（每個下學期限申請一次）
  const [appliedSecondarySemester, setAppliedSecondarySemester] = useState<number | null>(null);

  // 穩定交往中：每學期偶發的「另一半黏人要求」事件
  const [activePartnerDemand, setActivePartnerDemand] = useState<PartnerDemand | null>(null);
  const [lastDemandId, setLastDemandId] = useState<string | undefined>(undefined);
  const [hadPartnerDemandOnce, setHadPartnerDemandOnce] = useState<boolean>(false);

  // 告白失敗或分手時跳出的「🤡 小丑嘲諷彈窗」
  const [clownRoast, setClownRoast] = useState<ClownRoastData | null>(null);

  // 事件與回饋狀態
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [eventOutcome, setEventOutcome] = useState<EventOutcomeView | null>(null);
  const [actionFeedback, setActionFeedback] = useState<ActionFeedbackView | null>(null);
  const [seenEventIds, setSeenEventIds] = useState<string[]>([]);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);

  // 漂浮數值提示與歷史日誌
  const [floatingDeltas, setFloatingDeltas] = useState<FloatingDeltaItem[]>([]);
  const [storyLog, setStoryLog] = useState<StoryLogEntry[]>([]);

  // 成就與統計
  const [unlockedAchievementIds, setUnlockedAchievementIds] = useState<string[]>([]);
  const [recentAchievement, setRecentAchievement] = useState<Achievement | null>(null);
  const [actionCounters, setActionCounters] = useState<ActionCounters>({ ...INITIAL_COUNTERS });
  const [hadLowLiver, setHadLowLiver] = useState<boolean>(false);

  // 結局狀態
  const [endingResult, setEndingResult] = useState<{
    ending: Ending;
    personalizedComment: string;
    isEnhancingComment?: boolean;
  } | null>(null);
  const runIdRef = useRef(0);
  const endingTriggeredRef = useRef(false);

  const semesterLabel = ALL_SEMESTER_LABELS[semesterIndex - 1] ?? "畢業前夕";

  // 每個下學期（大一下、大二下、大三下）且尚未雙輔齊全時，皆可申請雙主修／輔系
  const isSpringSemester = semesterIndex % 2 === 0 && semesterIndex <= 6;
  const canApplySecondaryDegree =
    phase === "playing" &&
    subPhase === "planning" &&
    isSpringSemester &&
    appliedSecondarySemester !== semesterIndex &&
    profile !== null &&
    (!profile.doubleMajor || !profile.minor);

  // 依玩家當前科系與雙主修動態產生專屬行動卡牌
  const availableActions = useMemo(
    () => (profile ? getActionsForProfile(profile) : []),
    [profile]
  );

  const triggerFloatingDeltas = useCallback((delta: StatDelta) => {
    const keys: StatKey[] = ["liver", "san", "gpa", "social", "money"];
    const now = Date.now();
    const items: FloatingDeltaItem[] = [];

    keys.forEach((key, idx) => {
      const value = delta[key];
      if (typeof value === "number" && value !== 0) {
        items.push({
          id: `${now}-${key}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          stat: key,
          amount: value,
        });
      }
    });

    if (items.length === 0) return;

    setFloatingDeltas((prev) => [...prev, ...items]);
    setTimeout(() => {
      const removeIds = new Set(items.map((i) => i.id));
      setFloatingDeltas((prev) => prev.filter((item) => !removeIds.has(item.id)));
    }, 1850);
  }, []);

  const unlockAchievements = useCallback(
    (
      nextStats: PlayerStats,
      nextCounters: ActionCounters,
      currentUnlocked: string[],
      extraIds: string[] = [],
      lowLiverFlag = false
    ): string[] => {
      const newlyUnlocked: string[] = [];
      const has = (id: string) =>
        currentUnlocked.includes(id) || newlyUnlocked.includes(id);

      const grant = (id: string) => {
        if (!has(id)) newlyUnlocked.push(id);
      };

      extraIds.forEach(grant);

      if (nextStats.gpa >= 3.9) grant("ach-bookworm");
      if (nextStats.social >= 80) grant("ach-social-king");
      if (nextStats.money >= 25000) grant("ach-rich-student");
      if (lowLiverFlag && nextStats.liver > 0) grant("ach-liver-survivor");
      if (nextCounters.customActionCount >= 1) grant("ach-wild-thinker");

      if (newlyUnlocked.length > 0) {
        const merged = [...currentUnlocked, ...newlyUnlocked];
        setUnlockedAchievementIds(merged);
        const latestAch = NCCU_ACHIEVEMENTS.find(
          (a) => a.id === newlyUnlocked[newlyUnlocked.length - 1]
        );
        if (latestAch) {
          setRecentAchievement(latestAch);
          setTimeout(() => {
            setRecentAchievement((curr) =>
              curr?.id === latestAch.id ? null : curr
            );
          }, 3400);
        }
        return merged;
      }

      return currentUnlocked;
    },
    []
  );

  const triggerEnding = useCallback(
    async (
      reason: "early_liver" | "early_san" | "graduation",
      finalStats: PlayerStats,
      activeProfile: PlayerProfile,
      currentSem: number,
      totalSem: number,
      achievedIds: string[],
      counters: ActionCounters
    ) => {
      if (endingTriggeredRef.current) return;
      endingTriggeredRef.current = true;
      const currentRunId = runIdRef.current;

      const req = {
        player: activeProfile,
        finalStats,
        semesterReached: currentSem,
        maxSemesters: totalSem,
        triggerReason: reason,
        unlockedAchievementIds: achievedIds,
        actionCounters: counters,
      };

      // 立即同步結算並顯示結局畫面（絕不因等待 Gemini API 而卡死在遊戲畫面！）
      const localRes = resolveLocalGameEnding(req);
      setActivePartnerDemand(null);
      setClownRoast(null);
      setIsLoadingAI(false);
      setEndingResult({
        ending: localRes.ending,
        personalizedComment: localRes.personalizedComment,
        isEnhancingComment: true,
      });
      setPhase("ending");

      // 背景非阻塞請 Google Gemini 潤飾專屬政大總評，完成後無縫更新
      const aiComment = await fetchGeminiEndingComment(req, localRes.ending.title);
      if (runIdRef.current !== currentRunId) return;

      setEndingResult((prev) =>
        prev
          ? {
              ...prev,
              personalizedComment: aiComment ?? prev.personalizedComment,
              isEnhancingComment: false,
            }
          : prev
      );
    },
    []
  );

  /** 開局抽卡完成後正式進入大一上學期 */
  const startNewLife = useCallback((newProfile: PlayerProfile) => {
    runIdRef.current += 1;
    endingTriggeredRef.current = false;
    const normalizedProfile: PlayerProfile = {
      ...newProfile,
      love: newProfile.love ?? { ...INITIAL_LOVE_PROFILE },
    };
    const initialStats = computeInitialStats(normalizedProfile);
    setProfile(normalizedProfile);
    setStats(initialStats);
    setSemesterIndex(1);
    setMaxSemesters(BASE_SEMESTERS);
    setSubPhase("planning");
    setAp(AP_PER_SEMESTER);
    setAppliedSecondarySemester(null);
    setActivePartnerDemand(null);
    setLastDemandId(undefined);
    setHadPartnerDemandOnce(false);
    setClownRoast(null);
    setCurrentEvent(null);
    setEventOutcome(null);
    setActionFeedback(null);
    setSeenEventIds([]);
    setFloatingDeltas([]);
    setUnlockedAchievementIds([]);
    setRecentAchievement(null);
    setActionCounters({ ...INITIAL_COUNTERS });
    setHadLowLiver(false);
    setEndingResult(null);
    setStoryLog([
      {
        id: `sys-start-${Date.now()}`,
        semesterIndex: 1,
        semesterLabel: ALL_SEMESTER_LABELS[0],
        phaseLabel: "入學報到",
        title: `錄取 ${newProfile.college.name}・${newProfile.department}（中籤率 ${newProfile.drawProbabilityPercent}%）`,
        summary: `由政大代表人物「${newProfile.avatar.name}」領銜出征文山區，正式展開大學生涯！`,
        delta: {},
        kind: "system",
      },
    ]);
    setPhase("playing");
  }, []);

  /** 遊戲中隨時切換政大知名校友大頭貼 */
  const changeAvatar = useCallback((avatar: AlumniAvatar) => {
    setProfile((prev) => (prev ? { ...prev, avatar } : prev));
  }, []);

  /** 下學期申請雙主修／輔系（自選學院，錄取後抽科系；雙主修必延畢 +2 學期） */
  const applyForSecondaryDegree = useCallback(
    (
      mode: "double_major" | "minor",
      targetCollege: College
    ): SecondaryApplicationResult => {
      if (!profile) {
        return {
          success: false,
          mode,
          collegeName: targetCollege.name,
          probabilityPercent: 0,
          message: "尚未建立角色檔案。",
          causedDelay: false,
        };
      }

      const minGpa =
        mode === "double_major"
          ? targetCollege.doubleMajorMinGpa
          : targetCollege.minorMinGpa;
      const collegeChance =
        mode === "double_major"
          ? targetCollege.doubleMajorChance
          : targetCollege.minorChance;

      if (stats.gpa < minGpa) {
        return {
          success: false,
          mode,
          collegeName: targetCollege.name,
          probabilityPercent: Number((collegeChance * 100).toFixed(1)),
          message: `目前學業 GPA（${stats.gpa.toFixed(2)}）尚未達到${targetCollege.name}${mode === "double_major" ? "雙主修" : "輔系"}門檻 ${minGpa.toFixed(2)}，請先認真唸書衝高成績再來挑戰！`,
          causedDelay: false,
        };
      }

      setAppliedSecondarySemester(semesterIndex);

      // 100% 依 114 學年度原表先依申請人數加權抽出審查科系，再用該系實際「核准÷申請」通過率放榜！
      const drawResult = drawSecondaryDepartmentAndPassRate(
        targetCollege,
        mode,
        profile.department
      );
      const drawnDept = drawResult.department;
      const probabilityPercent = Number((drawResult.passRate * 100).toFixed(1));
      const passed = Math.random() < drawResult.passRate;

      if (passed) {
        const degreeObj: SecondaryDegree = {
          type: mode,
          collegeId: targetCollege.id,
          collegeName: targetCollege.name,
          department: drawnDept.name,
          acquiredSemester: semesterIndex,
        };

        const causedDelay = mode === "double_major";
        const nextMaxSem = causedDelay
          ? Math.min(ABSOLUTE_MAX_SEMESTERS, maxSemesters + 2)
          : maxSemesters;

        const bonusDelta: StatDelta =
          mode === "double_major"
            ? { gpa: 0.1, social: 8, san: 10, liver: -6 }
            : { gpa: 0.06, social: 5, san: 6 };
        const nextStats = applyDeltaToStats(stats, bonusDelta);

        setProfile((prev) =>
          prev
            ? {
                ...prev,
                doubleMajor: mode === "double_major" ? degreeObj : prev.doubleMajor,
                minor: mode === "minor" ? degreeObj : prev.minor,
              }
            : prev
        );
        setMaxSemesters(nextMaxSem);
        setStats(nextStats);
        triggerFloatingDeltas(bonusDelta);

        if (mode === "double_major") {
          unlockAchievements(
            nextStats,
            actionCounters,
            unlockedAchievementIds,
            ["ach-double-major"],
            hadLowLiver
          );
        }

        const msg =
          mode === "double_major"
            ? `恭喜錄取 ${targetCollege.name} 雙主修！抽籤審查系所為【${drawnDept.name}】（114 學年原表通過率 ${probabilityPercent}%，${drawResult.approved}/${drawResult.applied} 人）！雙主修勢必延畢，系統已延長修業年限 +2 學期！`
            : `恭喜錄取 ${targetCollege.name} 輔系！抽籤審查系所為【${drawnDept.name}】（114 學年原表通過率 ${probabilityPercent}%，${drawResult.approved}/${drawResult.applied} 人）！不強制延畢，為履歷大大加分！`;

        setStoryLog((prev) => [
          {
            id: `sec-ok-${Date.now()}`,
            semesterIndex,
            semesterLabel,
            phaseLabel: mode === "double_major" ? "雙主修放榜" : "輔系放榜",
            title: `🎊 成功錄取 ${mode === "double_major" ? "雙主修" : "輔系"}：${drawnDept.name}`,
            summary: msg,
            delta: bonusDelta,
            kind: "system",
          },
          ...prev,
        ]);

        return {
          success: true,
          mode,
          collegeName: targetCollege.name,
          drawnDepartment: drawnDept.name,
          probabilityPercent,
          message: msg,
          causedDelay,
        };
      } else {
        const failDelta: StatDelta = { san: -6 };
        const nextStats = applyDeltaToStats(stats, failDelta);
        setStats(nextStats);
        triggerFloatingDeltas(failDelta);

        const msg = `遺憾落榜……本次於${targetCollege.name}抽籤審查系所為【${drawnDept.name}】（114 學年原表通過率 ${probabilityPercent}%，核准 ${drawResult.approved} / 申請 ${drawResult.applied} 人），差了一點點運氣！明年下學期可以再捲土重來！`;

        setStoryLog((prev) => [
          {
            id: `sec-fail-${Date.now()}`,
            semesterIndex,
            semesterLabel,
            phaseLabel: mode === "double_major" ? "雙主修放榜" : "輔系放榜",
            title: `申請 ${drawnDept.name} ${mode === "double_major" ? "雙主修" : "輔系"} 未錄取`,
            summary: msg,
            delta: failDelta,
            kind: "system",
          },
          ...prev,
        ]);

        return {
          success: false,
          mode,
          collegeName: targetCollege.name,
          drawnDepartment: drawnDept.name,
          probabilityPercent,
          message: msg,
          causedDelay: false,
        };
      }
    },
    [
      actionCounters,
      hadLowLiver,
      maxSemesters,
      profile,
      semesterIndex,
      semesterLabel,
      stats,
      triggerFloatingDeltas,
      unlockAchievements,
      unlockedAchievementIds,
    ]
  );

  /** 處理每學期偶發的「另一半黏人要求」（服從耗 1 AP / 不服從扣戀愛指數＋機率分手 / 直接出軌吃當學期重罰） */
  const resolvePartnerDemand = useCallback(
    async (decision: "comply" | "refuse" | "cheat") => {
      if (!profile || !activePartnerDemand || phase !== "playing" || isLoadingAI) {
        return;
      }

      const currLove = profile.love ?? { ...INITIAL_LOVE_PROFILE };
      const partnerName = currLove.partner?.name ?? "另一半";
      const demand = activePartnerDemand;
      let nextProfile = profile;
      let nextAp = ap;
      let delta: StatDelta = {};
      let feedbackTitle = "";
      let feedbackIcon = "💕";
      let feedbackText = "";
      let specialNotice: string | undefined;
      const extraAchIds: string[] = [];

      if (decision === "comply") {
        // 乖乖服從：消耗 1 點 AP，荷包／精神依事件扣減，但戀愛指數 +18
        nextAp = Math.max(0, ap - 1);
        delta = { ...demand.complyDelta };
        const nextAff = Math.min(100, currLove.affection + 18);
        const earned =
          currLove.creditsEarned || nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
        nextProfile = {
          ...profile,
          love: {
            ...currLove,
            affection: nextAff,
            creditsEarned: earned,
          },
        };
        if (earned) extraAchIds.push("ach-love-credits");
        feedbackTitle = `服從 ${partnerName} 的要求（-1 AP）`;
        feedbackIcon = "💖";
        feedbackText = demand.complyOutcome;
        specialNotice = earned
          ? `💕 戀愛指數升至 ${nextAff} / 100（已修滿政大戀愛學分！），本學期剩餘 ${nextAp} 點 AP。`
          : `💕 戀愛指數 +18（目前 ${nextAff} / 100），但已消耗本學期 1 點行動點數（剩餘 ${nextAp} AP）。`;
      } else if (decision === "refuse") {
        // 不服從：不耗 AP，但戀愛指數 -22，依剩餘戀愛指數機率觸發直接分手
        const nextAff = Math.max(0, currLove.affection - 22);
        const breakupChance = getRefusalBreakupChance(nextAff);
        const didBreakup = Math.random() < breakupChance;

        if (didBreakup) {
          delta = { san: -15 };
          nextProfile = {
            ...profile,
            love: {
              ...currLove,
              status: "broken",
              affection: 0,
              creditsEarned: false,
            },
          };
          feedbackTitle = `拒絕 ${partnerName} → 慘遭分手！`;
          feedbackIcon = "💔";
          feedbackText = demand.refuseBreakupOutcome;
          specialNotice = `💔 戀愛指數暴跌後觸發分手（當時分手率 ${Math.round(
            breakupChance * 100
          )}%），戀愛學分歸零！不過你也保住了本學期完整 ${nextAp} 點 AP。`;
          setClownRoast(pickClownRoast("breakup_refuse", partnerName));
        } else {
          delta = { san: -6 };
          nextProfile = {
            ...profile,
            love: {
              ...currLove,
              affection: nextAff,
              creditsEarned: nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD,
            },
          };
          feedbackTitle = `拒絕 ${partnerName} → 冷戰扣戀愛指數`;
          feedbackIcon = "😤";
          feedbackText = demand.refuseStayOutcome;
          specialNotice = `⚠️ 戀愛指數 -22（目前剩 ${nextAff} / 100），驚險沒分手！但下一次再敷衍分手機率將高達 ${Math.round(
            getRefusalBreakupChance(Math.max(0, nextAff - 22)) * 100
          )}%！`;
        }
      } else {
        // 直接出軌：當學期超嚴重懲罰（政大交流版＆Dcard 全校炎上社死！）
        nextAp = Math.max(0, ap - 1);
        delta = {
          social: -30,
          san: -26,
          money: -3000,
          gpa: -0.18,
        };
        nextProfile = {
          ...profile,
          love: {
            ...currLove,
            status: "broken",
            affection: 0,
            creditsEarned: false,
            hasCheated: true,
            scandalLockSemester: semesterIndex,
          },
        };
        extraAchIds.push("ach-cheating-scandal");
        feedbackTitle = `直接出軌 → 政大交流版全校炎上重罰！`;
        feedbackIcon = "🔥";
        feedbackText = `${demand.cheatOutcome} 當晚截圖就被前任匿名貼上政大交流版與 Dcard 政大版，全校瘋狂吃瓜轉發！你被迫花整週寫道歉聲明、請朋友封口、根本無心上課，迎來最慘痛的當學期社死懲罰！`;
        specialNotice =
          "🚨 當學期出軌重罰生效：社交 -30、精神狀態 -26、荷包 -NT$3,000、GPA -0.18、強制扣除 1 點 AP 公關滅火，且本學期禁修戀愛學分！";
        setClownRoast(pickClownRoast("breakup_cheat", partnerName));
      }

      const nextStats = applyDeltaToStats(stats, delta);
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);

      setProfile(nextProfile);
      setStats(nextStats);
      setAp(nextAp);
      setHadLowLiver(nextLowLiver);
      setActivePartnerDemand(null);
      setActionFeedback({
        actionName: feedbackTitle,
        icon: feedbackIcon,
        text: feedbackText,
        delta,
        delayNotice: specialNotice,
      });

      triggerFloatingDeltas(delta);

      setStoryLog((prev) => [
        {
          id: `demand-${Date.now()}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: "伴侶偶發要求",
          title: `${feedbackIcon} ${demand.title} → ${feedbackTitle}`,
          summary: `${feedbackText} ${specialNotice ?? ""}`,
          delta,
          kind: "event",
        },
        ...prev,
      ]);

      const mergedAchievements = unlockAchievements(
        nextStats,
        actionCounters,
        unlockedAchievementIds,
        extraAchIds,
        nextLowLiver
      );

      if (nextStats.liver <= 0) {
        await triggerEnding(
          "early_liver",
          nextStats,
          nextProfile,
          semesterIndex,
          maxSemesters,
          mergedAchievements,
          actionCounters
        );
        return;
      }

      if (nextStats.san <= 0) {
        await triggerEnding(
          "early_san",
          nextStats,
          nextProfile,
          semesterIndex,
          maxSemesters,
          mergedAchievements,
          actionCounters
        );
      }
    },
    [
      actionCounters,
      activePartnerDemand,
      ap,
      hadLowLiver,
      isLoadingAI,
      maxSemesters,
      phase,
      profile,
      semesterIndex,
      semesterLabel,
      stats,
      triggerEnding,
      triggerFloatingDeltas,
      unlockAchievements,
      unlockedAchievementIds,
    ]
  );

  /** 執行右側邊欄的學期主動行動（每學期 2 點 AP） */
  const performSemesterAction = useCallback(
    async (action: SemesterAction) => {
      if (!profile || phase !== "playing" || subPhase !== "planning") return;
      if (activePartnerDemand) return;
      if (ap < action.apCost || isLoadingAI) return;
      if (semesterIndex < action.minSemester) return;
      if (action.oncePerLife && action.id === "study-exchange" && profile.hasExchanged) {
        return;
      }
      if (
        action.id === "love-credit" &&
        profile.love?.scandalLockSemester === semesterIndex
      ) {
        return;
      }

      let effectiveDelta: StatDelta = { ...action.delta };
      let nextMaxSemesters = maxSemesters;
      let nextProfile = profile;
      let delayNotice: string | undefined;
      const extraAchIds: string[] = [];
      let flavorText =
        action.flavorTexts[Math.floor(Math.random() * action.flavorTexts.length)];

      // 若為「💕 修戀愛學分」動態行動（邂逅 → 告白 → 校園約會衝親密度）
      if (action.id === "love-credit") {
        const currLove = profile.love ?? { ...INITIAL_LOVE_PROFILE };

        if (currLove.status === "single" || currLove.status === "broken") {
          const chance = getEncounterChance(stats.social);
          const pct = Math.round(chance * 100);
          if (Math.random() < chance) {
            const partner = drawRandomLovePartner(currLove.partner?.id);
            nextProfile = {
              ...profile,
              love: {
                status: "crush",
                partner,
                affection: 36,
                creditsEarned: false,
                brokeZhinanCurse: currLove.brokeZhinanCurse,
              },
            };
            setProfile(nextProfile);
            effectiveDelta = { social: 10, san: 14, money: -450 };
            flavorText = `💘 心動邂逅（社交觸發率 ${pct}%）！你在「${partner.metLocation}」遇見了【${partner.collegeName}・${partner.department}・${partner.name}】（${partner.traitTag}），彼此聊得超投契並互加聯絡方式，正式進入曖昧期！`;
          } else {
            effectiveDelta = { social: 9, san: 3, money: -300 };
            flavorText = `這次在達賢與聯誼活動（當前邂逅率 ${pct}%）雖然還沒遇見命中註定的人，但你多認識了幾位跨院同學，社交人脈 +9！把社交拉高到 55 以上脫單機率會大幅上升喔！`;
          }
        } else if (currLove.status === "crush" && currLove.partner) {
          const chance = getConfessChance(currLove.affection, stats.social);
          const pct = Math.round(chance * 100);
          if (Math.random() < chance) {
            const nextAff = Math.min(100, currLove.affection + 22);
            const earned = nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                status: "dating",
                affection: nextAff,
                creditsEarned: earned,
              },
            };
            setProfile(nextProfile);
            if (earned) extraAchIds.push("ach-love-credits");
            effectiveDelta = { san: 20, social: 10, money: -500 };
            flavorText = `🎉 告白成功（成功率 ${pct}%）！景美溪河堤晚風吹拂下，【${currLove.partner.department}・${currLove.partner.name}】笑著答應和你在一起！親密度升至 ${nextAff}（達 70 即正式修滿政大戀愛學分）！`;
          } else {
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                status: "single",
                partner: undefined,
                affection: 0,
                creditsEarned: false,
              },
            };
            setProfile(nextProfile);
            effectiveDelta = { san: -10, social: 2, money: -400 };
            flavorText = `🤡 告白失敗（成功率 ${pct}%）！${currLove.partner.name} 尷尬微笑發給你一張好人卡，這段曖昧正式原地告吹、戀愛指數歸零，你光榮重回木柵單身行列……`;
            setClownRoast(pickClownRoast("confess_fail", currLove.partner.name));
          }
        } else if (currLove.status === "dating" && currLove.partner) {
          const nextAff = Math.min(100, currLove.affection + 24);
          const newlyEarned =
            !currLove.creditsEarned && nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
          const earned = currLove.creditsEarned || nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
          nextProfile = {
            ...profile,
            love: {
              ...currLove,
              affection: nextAff,
              creditsEarned: earned,
            },
          };
          setProfile(nextProfile);
          if (earned) extraAchIds.push("ach-love-credits");
          if (newlyEarned) {
            delayNotice = `💕 恭喜修滿「政大戀愛學分」！與 ${currLove.partner.name} 親密度已達 ${nextAff} / 100！`;
          }
        }
      }

      const nextStats = applyDeltaToStats(stats, effectiveDelta);
      const nextAp = ap - action.apCost;
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);

      // 若為「申請海外交換」，必延畢 +2 學期
      if (action.id === "study-exchange") {
        const delay = action.causesDelaySemesters ?? 2;
        nextMaxSemesters = Math.min(ABSOLUTE_MAX_SEMESTERS, maxSemesters + delay);
        nextProfile = { ...nextProfile, hasExchanged: true };
        setProfile(nextProfile);
        setMaxSemesters(nextMaxSemesters);
        extraAchIds.push("ach-exchange-traveler");
        delayNotice = `✈️ 海外交換學分抵免啟動：修業總長度已延長至 ${nextMaxSemesters} 學期（確定延畢！）`;
      }

      const nextCounters: ActionCounters = {
        ...actionCounters,
        courseCount: actionCounters.courseCount + (action.id === "course-grind" ? 1 : 0),
        clubCount: actionCounters.clubCount + (action.id === "club-life" ? 1 : 0),
        loveCount: actionCounters.loveCount + (action.id === "love-credit" ? 1 : 0),
        internCount: actionCounters.internCount + (action.id === "apply-internship" ? 1 : 0),
        partTimeCount: actionCounters.partTimeCount + (action.id === "part-time-job" ? 1 : 0),
        gradPrepCount: actionCounters.gradPrepCount + (action.id === "grad-school-prep" ? 1 : 0),
        restCount: actionCounters.restCount + (action.id === "heal-and-chill" ? 1 : 0),
        exchangeCount: actionCounters.exchangeCount + (action.id === "study-exchange" ? 1 : 0),
      };

      setStats(nextStats);
      setAp(nextAp);
      setActionCounters(nextCounters);
      setHadLowLiver(nextLowLiver);
      setActionFeedback({
        actionName: action.name,
        icon: action.icon,
        text: flavorText,
        delta: effectiveDelta,
        delayNotice,
      });

      triggerFloatingDeltas(effectiveDelta);

      setStoryLog((prev) => [
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: "學期行動",
          title: `${action.icon} ${action.name}`,
          summary: delayNotice ? `${flavorText}（${delayNotice}）` : flavorText,
          delta: effectiveDelta,
          kind: "action",
        },
        ...prev,
      ]);

      const mergedAchievements = unlockAchievements(
        nextStats,
        nextCounters,
        unlockedAchievementIds,
        extraAchIds,
        nextLowLiver
      );

      if (nextStats.liver <= 0) {
        await triggerEnding(
          "early_liver",
          nextStats,
          nextProfile,
          semesterIndex,
          nextMaxSemesters,
          mergedAchievements,
          nextCounters
        );
        return;
      }
      if (nextStats.san <= 0) {
        await triggerEnding(
          "early_san",
          nextStats,
          nextProfile,
          semesterIndex,
          nextMaxSemesters,
          mergedAchievements,
          nextCounters
        );
      }
    },
    [
      actionCounters,
      activePartnerDemand,
      ap,
      hadLowLiver,
      isLoadingAI,
      maxSemesters,
      phase,
      profile,
      semesterIndex,
      semesterLabel,
      stats,
      subPhase,
      triggerEnding,
      triggerFloatingDeltas,
      unlockAchievements,
      unlockedAchievementIds,
    ]
  );

  /** 載入本學期第 1 個（期中）或第 2 個（期末）隨機事件 */
  const enterEventPhase = useCallback(
    async (targetPhase: "event_midterm" | "event_final") => {
      if (!profile || isLoadingAI) return;
      setIsLoadingAI(true);
      setEventOutcome(null);
      setActionFeedback(null);
      setSubPhase(targetPhase);

      const response = await fetchCampusEvent({
        player: {
          name: profile.name,
          collegeName: profile.college.name,
          department: profile.department,
          doubleMajor: profile.doubleMajor?.department,
          minor: profile.minor?.department,
        },
        stats,
        semesterIndex,
        semesterLabel,
        subPhase: targetPhase,
        seenEventIds,
      });

      setCurrentEvent(response.event);
      setSeenEventIds((prev) =>
        prev.includes(response.event.id) ? prev : [...prev, response.event.id]
      );
      setIsLoadingAI(false);
    },
    [isLoadingAI, profile, seenEventIds, semesterIndex, semesterLabel, stats]
  );

  /** 選擇事件預設選項 */
  const chooseEventOption = useCallback(
    async (choice: GameEventChoice) => {
      if (!profile || !currentEvent || eventOutcome || isLoadingAI) return;

      let effectiveDelta: StatDelta = { ...choice.delta };
      let outcomeText = choice.outcomeText;
      let nextProfile = profile;
      const extraIds = choice.unlockAchievementId ? [choice.unlockAchievementId] : [];

      // 戀愛學分事件連動判定
      if (choice.loveEffect) {
        const currLove = profile.love ?? { ...INITIAL_LOVE_PROFILE };

        if (choice.loveEffect === "spark") {
          if (currLove.status === "single" || currLove.status === "broken") {
            const partner = drawRandomLovePartner(currLove.partner?.id);
            nextProfile = {
              ...profile,
              love: {
                status: "crush",
                partner,
                affection: 38,
                creditsEarned: false,
                brokeZhinanCurse: currLove.brokeZhinanCurse,
              },
            };
            outcomeText += ` 💕 你與【${partner.department}・${partner.name}】擦出曖昧火花（親密度 38）！`;
          } else {
            const nextAff = Math.min(100, currLove.affection + 16);
            const earned =
              currLove.status === "dating" &&
              nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                affection: nextAff,
                creditsEarned: currLove.creditsEarned || earned,
              },
            };
            if (earned) extraIds.push("ach-love-credits");
            outcomeText += ` 💕 與 ${currLove.partner?.name ?? "心儀對象"} 的親密度升至 ${nextAff}！`;
          }
          setProfile(nextProfile);
        } else if (choice.loveEffect === "boost") {
          if (currLove.status === "single" || currLove.status === "broken") {
            const partner = drawRandomLovePartner(currLove.partner?.id);
            nextProfile = {
              ...profile,
              love: {
                status: "crush",
                partner,
                affection: 44,
                creditsEarned: false,
                brokeZhinanCurse: currLove.brokeZhinanCurse,
              },
            };
            outcomeText += ` 💕 邂逅【${partner.department}・${partner.name}】並迅速進入高甜曖昧期（親密度 44）！`;
          } else if (currLove.status === "crush") {
            const nextAff = Math.min(85, currLove.affection + 12);
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                affection: nextAff,
              },
            };
            outcomeText += ` 💕 與 ${currLove.partner?.name} 曖昧升溫（戀愛指數升至 ${nextAff}），之後可以挑戰河堤告白！`;
          } else {
            const nextAff = Math.min(100, currLove.affection + 20);
            const earned = nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD;
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                affection: nextAff,
                creditsEarned: currLove.creditsEarned || earned,
              },
            };
            if (earned) extraIds.push("ach-love-credits");
            outcomeText += earned
              ? ` 💕 甜蜜爆表！親密度達 ${nextAff}，正式修滿政大戀愛學分！`
              : ` 💕 與 ${currLove.partner?.name} 感情升溫（親密度 ${nextAff}）！`;
          }
          setProfile(nextProfile);
        } else if (choice.loveEffect === "distance_test") {
          if (currLove.status === "dating" || currLove.status === "crush") {
            const nextAff = Math.max(10, currLove.affection - 14);
            nextProfile = {
              ...profile,
              love: {
                ...currLove,
                affection: nextAff,
                creditsEarned:
                  currLove.status === "dating" &&
                  nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD,
              },
            };
            setProfile(nextProfile);
            outcomeText += ` 🧊 稍微冷落了 ${currLove.partner?.name}，親密度降至 ${nextAff}。`;
          }
        } else if (choice.loveEffect === "zhinan_test") {
          if (currLove.status === "dating" && currLove.partner) {
            if (currLove.affection >= 75) {
              nextProfile = {
                ...profile,
                love: {
                  ...currLove,
                  affection: Math.min(100, currLove.affection + 10),
                  creditsEarned: true,
                  brokeZhinanCurse: true,
                },
              };
              setProfile(nextProfile);
              extraIds.push("ach-break-zhinan-curse", "ach-love-credits");
              outcomeText += ` ⛩️【打破指南宮魔咒！】你與 ${currLove.partner.name} 感情深厚（親密度達標），連呂洞賓都被你們閃到甘拜下風，解鎖傳說成就！`;
            } else if (Math.random() < 0.55) {
              nextProfile = {
                ...profile,
                love: {
                  status: "broken",
                  partner: currLove.partner,
                  affection: 0,
                  creditsEarned: false,
                  brokeZhinanCurse: false,
                },
              };
              setProfile(nextProfile);
              effectiveDelta = {
                ...effectiveDelta,
                san: (effectiveDelta.san ?? 0) - 24,
              };
              outcomeText += ` 💔【指南宮魔咒應驗！】因感情根基尚淺（親密度未滿 75），下山後你與 ${currLove.partner.name} 竟爆發爭執和平分手，戀愛學分被迫停修……`;
              setClownRoast(pickClownRoast("breakup_zhinan", currLove.partner.name));
            } else {
              const nextAff = Math.min(100, currLove.affection + 8);
              nextProfile = {
                ...profile,
                love: {
                  ...currLove,
                  affection: nextAff,
                  creditsEarned: nextAff >= LOVE_CREDIT_AFFECTION_THRESHOLD,
                },
              };
              setProfile(nextProfile);
              outcomeText += ` ⛩️ 驚險閃過指南宮情侶魔咒！你與 ${currLove.partner.name} 牽手平安下山，親密度微升至 ${nextAff}！`;
            }
          }
        }
      }

      const nextStats = applyDeltaToStats(stats, effectiveDelta);
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);

      setStats(nextStats);
      setHadLowLiver(nextLowLiver);
      setEventOutcome({
        title: choice.label,
        tag: choice.tag,
        text: outcomeText,
        delta: effectiveDelta,
      });

      triggerFloatingDeltas(effectiveDelta);

      setStoryLog((prev) => [
        {
          id: `evt-${Date.now()}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: subPhase === "event_midterm" ? "期中事件" : "期末事件",
          title: `${currentEvent.title} → ${choice.tag}`,
          summary: outcomeText,
          delta: effectiveDelta,
          kind: "event",
        },
        ...prev,
      ]);

      const mergedAchievements = unlockAchievements(
        nextStats,
        actionCounters,
        unlockedAchievementIds,
        extraIds,
        nextLowLiver
      );

      if (nextStats.liver <= 0) {
        setTimeout(() => {
          triggerEnding(
            "early_liver",
            nextStats,
            nextProfile,
            semesterIndex,
            maxSemesters,
            mergedAchievements,
            actionCounters
          );
        }, 650);
        return;
      }

      if (nextStats.san <= 0) {
        setTimeout(() => {
          triggerEnding(
            "early_san",
            nextStats,
            nextProfile,
            semesterIndex,
            maxSemesters,
            mergedAchievements,
            actionCounters
          );
        }, 650);
      }
    },
    [
      actionCounters,
      currentEvent,
      eventOutcome,
      hadLowLiver,
      isLoadingAI,
      maxSemesters,
      profile,
      semesterIndex,
      semesterLabel,
      stats,
      subPhase,
      triggerEnding,
      triggerFloatingDeltas,
      unlockAchievements,
      unlockedAchievementIds,
    ]
  );

  /** 送出自訂行動輸入框 */
  const submitCustomAction = useCallback(
    async (userInput: string) => {
      const trimmed = userInput.trim();
      if (!profile || !currentEvent || eventOutcome || isLoadingAI || !trimmed) {
        return;
      }

      setIsLoadingAI(true);
      const aiRes = await evaluateCustomAction({
        player: {
          name: profile.name,
          collegeName: profile.college.name,
          department: profile.department,
        },
        stats,
        semesterLabel,
        currentEvent,
        userInput: trimmed,
      });

      const nextStats = applyDeltaToStats(stats, aiRes.delta);
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);
      const nextCounters: ActionCounters = {
        ...actionCounters,
        customActionCount: actionCounters.customActionCount + 1,
      };

      setStats(nextStats);
      setActionCounters(nextCounters);
      setHadLowLiver(nextLowLiver);
      setEventOutcome({
        title: aiRes.outcomeTitle,
        tag: aiRes.judgementTag,
        text: aiRes.outcomeText,
        delta: aiRes.delta,
        isCustom: true,
        userInput: trimmed,
        aiSource: aiRes.source,
      });
      setIsLoadingAI(false);

      triggerFloatingDeltas(aiRes.delta);

      setStoryLog((prev) => [
        {
          id: `custom-${Date.now()}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: "自訂奇招",
          title: `${currentEvent.title}（${aiRes.judgementTag}）`,
          summary: `你決定「${trimmed}」—— ${aiRes.outcomeText}`,
          delta: aiRes.delta,
          kind: "custom",
        },
        ...prev,
      ]);

      const extraIds = aiRes.unlockAchievementId ? [aiRes.unlockAchievementId] : [];
      const mergedAchievements = unlockAchievements(
        nextStats,
        nextCounters,
        unlockedAchievementIds,
        extraIds,
        nextLowLiver
      );

      if (nextStats.liver <= 0) {
        setTimeout(() => {
          triggerEnding(
            "early_liver",
            nextStats,
            profile,
            semesterIndex,
            maxSemesters,
            mergedAchievements,
            nextCounters
          );
        }, 650);
        return;
      }

      if (nextStats.san <= 0) {
        setTimeout(() => {
          triggerEnding(
            "early_san",
            nextStats,
            profile,
            semesterIndex,
            maxSemesters,
            mergedAchievements,
            nextCounters
          );
        }, 650);
      }
    },
    [
      actionCounters,
      currentEvent,
      eventOutcome,
      hadLowLiver,
      isLoadingAI,
      maxSemesters,
      profile,
      semesterIndex,
      semesterLabel,
      stats,
      triggerEnding,
      triggerFloatingDeltas,
      unlockAchievements,
      unlockedAchievementIds,
    ]
  );

  /** 事件結束後推進至下一個事件、下一個學期或畢業典禮 */
  const proceedAfterEvent = useCallback(async () => {
    if (!profile || isLoadingAI) return;

    if (stats.liver <= 0) {
      await triggerEnding(
        "early_liver",
        stats,
        profile,
        semesterIndex,
        maxSemesters,
        unlockedAchievementIds,
        actionCounters
      );
      return;
    }

    if (stats.san <= 0) {
      await triggerEnding(
        "early_san",
        stats,
        profile,
        semesterIndex,
        maxSemesters,
        unlockedAchievementIds,
        actionCounters
      );
      return;
    }

    if (subPhase === "event_midterm") {
      await enterEventPhase("event_final");
      return;
    }

    if (subPhase === "event_final") {
      let updatedAchievements = unlockedAchievementIds;
      if (semesterIndex === 1) {
        updatedAchievements = unlockAchievements(
          stats,
          actionCounters,
          unlockedAchievementIds,
          ["ach-first-semester"],
          hadLowLiver
        );
      }

      if (semesterIndex >= maxSemesters) {
        updatedAchievements = unlockAchievements(
          stats,
          actionCounters,
          updatedAchievements,
          ["ach-graduate-legend"],
          hadLowLiver
        );
        await triggerEnding(
          "graduation",
          stats,
          profile,
          semesterIndex,
          maxSemesters,
          updatedAchievements,
          actionCounters
        );
        return;
      }

      const nextSem = semesterIndex + 1;
      const vacationBonus: StatDelta = { liver: 8, san: 6 };
      const nextStats = applyDeltaToStats(stats, vacationBonus);

      setSemesterIndex(nextSem);
      setSubPhase("planning");
      setAp(AP_PER_SEMESTER);
      setCurrentEvent(null);
      setEventOutcome(null);
      setActionFeedback(null);
      setStats(nextStats);
      triggerFloatingDeltas(vacationBonus);

      // 若處於「穩定交往中」，新學期偶發「另一半黏人要求」（初次交往 100% 必觸發，後續每學期 85% 機率偶發）
      if (profile.love?.status === "dating" && profile.love.partner) {
        const triggerChance = hadPartnerDemandOnce ? 0.85 : 1.0;
        if (Math.random() < triggerChance) {
          const nextDemand = drawPartnerDemand(lastDemandId);
          setActivePartnerDemand(nextDemand);
          setLastDemandId(nextDemand.id);
          setHadPartnerDemandOnce(true);
        } else {
          setActivePartnerDemand(null);
        }
      } else {
        setActivePartnerDemand(null);
      }

      const nextLabel = ALL_SEMESTER_LABELS[nextSem - 1] ?? `第 ${nextSem} 學期`;
      setStoryLog((prev) => [
        {
          id: `sem-${nextSem}-${Date.now()}`,
          semesterIndex: nextSem,
          semesterLabel: nextLabel,
          phaseLabel: "新學期開學",
          title: `寒暑假充電完畢・邁入 ${nextLabel}`,
          summary:
            nextSem === 5
              ? "升上大三！已解鎖【科系專屬實習】與【準備研究所／衝刺國考】行動！"
              : nextSem === 3
                ? "升上大二！已解鎖【申請海外交換（必延畢）】行動！"
                : "放假短暫逃離木柵暴雨後，肝指數 +8、精神狀態 +6，準備迎接新學期挑戰！",
          delta: vacationBonus,
          kind: "system",
        },
        ...prev,
      ]);
    }
  }, [
    actionCounters,
    enterEventPhase,
    hadLowLiver,
    hadPartnerDemandOnce,
    isLoadingAI,
    lastDemandId,
    maxSemesters,
    profile,
    semesterIndex,
    stats,
    subPhase,
    triggerEnding,
    triggerFloatingDeltas,
    unlockAchievements,
    unlockedAchievementIds,
  ]);

  // 全域安全防線：任何途徑導致肝指數或精神狀態歸零，保證立即切入萬芳急診／指南宮結局，絕不卡住！
  useEffect(() => {
    if (phase !== "playing" || !profile || endingTriggeredRef.current) return;
    if (stats.liver <= 0) {
      void triggerEnding(
        "early_liver",
        stats,
        profile,
        semesterIndex,
        maxSemesters,
        unlockedAchievementIds,
        actionCounters
      );
    } else if (stats.san <= 0) {
      void triggerEnding(
        "early_san",
        stats,
        profile,
        semesterIndex,
        maxSemesters,
        unlockedAchievementIds,
        actionCounters
      );
    }
  }, [
    actionCounters,
    maxSemesters,
    phase,
    profile,
    semesterIndex,
    stats,
    triggerEnding,
    unlockedAchievementIds,
  ]);

  const resetToIntro = useCallback(() => {
    runIdRef.current += 1;
    endingTriggeredRef.current = false;
    setIsLoadingAI(false);
    setPhase("intro");
    setProfile(null);
    setEndingResult(null);
    setCurrentEvent(null);
    setEventOutcome(null);
    setActionFeedback(null);
    setFloatingDeltas([]);
    setMaxSemesters(BASE_SEMESTERS);
    setAppliedSecondarySemester(null);
    setActivePartnerDemand(null);
    setLastDemandId(undefined);
    setHadPartnerDemandOnce(false);
    setClownRoast(null);
  }, []);

  const dismissClownRoast = useCallback(() => setClownRoast(null), []);

  return {
    phase,
    profile,
    stats,
    semesterIndex,
    maxSemesters,
    semesterLabel,
    subPhase,
    ap,
    maxAp: AP_PER_SEMESTER,
    availableActions,
    canApplySecondaryDegree,
    isSpringSemester,
    activePartnerDemand,
    clownRoast,
    currentEvent,
    eventOutcome,
    actionFeedback,
    isLoadingAI,
    floatingDeltas,
    storyLog,
    unlockedAchievementIds,
    recentAchievement,
    endingResult,
    startNewLife,
    changeAvatar,
    applyForSecondaryDegree,
    resolvePartnerDemand,
    dismissClownRoast,
    performSemesterAction,
    enterEventPhase,
    chooseEventOption,
    submitCustomAction,
    proceedAfterEvent,
    resetToIntro,
  };
}
