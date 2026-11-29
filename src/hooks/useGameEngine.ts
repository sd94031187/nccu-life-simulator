"use client";

import { useCallback, useMemo, useState } from "react";
import { NCCU_ACHIEVEMENTS } from "@/data/nccuAchievements";
import { getActionsForProfile } from "@/data/nccuActions";
import {
  DEFAULT_BASE_STATS,
  drawSecondaryDepartmentAndPassRate,
} from "@/data/nccuColleges";
import {
  evaluateCustomAction,
  fetchCampusEvent,
  resolveGameEnding,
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
  let stats: PlayerStats = { ...DEFAULT_BASE_STATS };
  stats = applyDeltaToStats(stats, profile.college.initialBonus);
  for (const trait of profile.traits) {
    stats = applyDeltaToStats(stats, trait.initialBonus);
  }
  return stats;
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
  } | null>(null);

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
      setIsLoadingAI(true);
      const res = await resolveGameEnding({
        player: activeProfile,
        finalStats,
        semesterReached: currentSem,
        maxSemesters: totalSem,
        triggerReason: reason,
        unlockedAchievementIds: achievedIds,
        actionCounters: counters,
      });
      setEndingResult({
        ending: res.ending,
        personalizedComment: res.personalizedComment,
      });
      setPhase("ending");
      setIsLoadingAI(false);
    },
    []
  );

  /** 開局抽卡完成後正式進入大一上學期 */
  const startNewLife = useCallback((newProfile: PlayerProfile) => {
    const initialStats = computeInitialStats(newProfile);
    setProfile(newProfile);
    setStats(initialStats);
    setSemesterIndex(1);
    setMaxSemesters(BASE_SEMESTERS);
    setSubPhase("planning");
    setAp(AP_PER_SEMESTER);
    setAppliedSecondarySemester(null);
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
        summary: `獲得政大天賦「${newProfile.traits.map((t) => t.name).join("」、「")}」，並由校友「${newProfile.avatar.name}」代表出征文山區！`,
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

  /** 執行右側邊欄的學期主動行動（每學期 2 點 AP） */
  const performSemesterAction = useCallback(
    async (action: SemesterAction) => {
      if (!profile || phase !== "playing" || subPhase !== "planning") return;
      if (ap < action.apCost || isLoadingAI) return;
      if (semesterIndex < action.minSemester) return;
      if (action.oncePerLife && action.id === "study-exchange" && profile.hasExchanged) {
        return;
      }

      const nextStats = applyDeltaToStats(stats, action.delta);
      const nextAp = ap - action.apCost;
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);

      let nextMaxSemesters = maxSemesters;
      let nextProfile = profile;
      let delayNotice: string | undefined;
      const extraAchIds: string[] = [];

      // 若為「申請海外交換」，必延畢 +2 學期
      if (action.id === "study-exchange") {
        const delay = action.causesDelaySemesters ?? 2;
        nextMaxSemesters = Math.min(ABSOLUTE_MAX_SEMESTERS, maxSemesters + delay);
        nextProfile = { ...profile, hasExchanged: true };
        setProfile(nextProfile);
        setMaxSemesters(nextMaxSemesters);
        extraAchIds.push("ach-exchange-traveler");
        delayNotice = `✈️ 海外交換學分抵免啟動：修業總長度已延長至 ${nextMaxSemesters} 學期（確定延畢！）`;
      }

      const nextCounters: ActionCounters = {
        ...actionCounters,
        courseCount: actionCounters.courseCount + (action.id === "course-grind" ? 1 : 0),
        clubCount: actionCounters.clubCount + (action.id === "club-life" ? 1 : 0),
        internCount: actionCounters.internCount + (action.id === "apply-internship" ? 1 : 0),
        partTimeCount: actionCounters.partTimeCount + (action.id === "part-time-job" ? 1 : 0),
        gradPrepCount: actionCounters.gradPrepCount + (action.id === "grad-school-prep" ? 1 : 0),
        restCount: actionCounters.restCount + (action.id === "heal-and-chill" ? 1 : 0),
        exchangeCount: actionCounters.exchangeCount + (action.id === "study-exchange" ? 1 : 0),
      };

      const flavorText =
        action.flavorTexts[Math.floor(Math.random() * action.flavorTexts.length)];

      setStats(nextStats);
      setAp(nextAp);
      setActionCounters(nextCounters);
      setHadLowLiver(nextLowLiver);
      setActionFeedback({
        actionName: action.name,
        icon: action.icon,
        text: flavorText,
        delta: action.delta,
        delayNotice,
      });

      triggerFloatingDeltas(action.delta);

      setStoryLog((prev) => [
        {
          id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: "學期行動",
          title: `${action.icon} ${action.name}`,
          summary: delayNotice ? `${flavorText}（${delayNotice}）` : flavorText,
          delta: action.delta,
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
          traitNames: profile.traits.map((t) => t.name),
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

      const nextStats = applyDeltaToStats(stats, choice.delta);
      const nextLowLiver = hadLowLiver || (nextStats.liver > 0 && nextStats.liver < 20);

      setStats(nextStats);
      setHadLowLiver(nextLowLiver);
      setEventOutcome({
        title: choice.label,
        tag: choice.tag,
        text: choice.outcomeText,
        delta: choice.delta,
      });

      triggerFloatingDeltas(choice.delta);

      setStoryLog((prev) => [
        {
          id: `evt-${Date.now()}`,
          semesterIndex,
          semesterLabel,
          phaseLabel: subPhase === "event_midterm" ? "期中事件" : "期末事件",
          title: `${currentEvent.title} → ${choice.tag}`,
          summary: choice.outcomeText,
          delta: choice.delta,
          kind: "event",
        },
        ...prev,
      ]);

      const extraIds = choice.unlockAchievementId ? [choice.unlockAchievementId] : [];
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
            profile,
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
            profile,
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
          traitNames: profile.traits.map((t) => t.name),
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
    isLoadingAI,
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

  const resetToIntro = useCallback(() => {
    setPhase("intro");
    setProfile(null);
    setEndingResult(null);
    setCurrentEvent(null);
    setEventOutcome(null);
    setActionFeedback(null);
    setFloatingDeltas([]);
    setMaxSemesters(BASE_SEMESTERS);
    setAppliedSecondarySemester(null);
  }, []);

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
    performSemesterAction,
    enterEventPhase,
    chooseEventOption,
    submitCustomAction,
    proceedAfterEvent,
    resetToIntro,
  };
}
