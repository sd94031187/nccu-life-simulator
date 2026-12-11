// ============================================================================
// 《政大人的一生 (NCCU Life Simulator)》核心資料型別定義 (v3.0 校碑＆戀愛學分版)
// ============================================================================

export type StatKey = "liver" | "san" | "gpa" | "social" | "money";

export interface PlayerStats {
  /** 肝指數 (0 - 100)：歸零將觸發萬芳醫院急診室提早結局 */
  liver: number;
  /** 精神狀態 (0 - 100)：歸零將觸發指南宮看破紅塵提早結局 */
  san: number;
  /** 學業 GPA (0.00 - 4.30) */
  gpa: number;
  /** 社交人脈 (0 - 100) */
  social: number;
  /** 荷包深度 (NT$) */
  money: number;
}

export type StatDelta = Partial<PlayerStats>;

export type CollegeId =
  | "comm"
  | "commerce"
  | "flc"
  | "law"
  | "css"
  | "science"
  | "informatics";

export interface DepartmentInfo {
  name: string;
  /** 依據教育部／政大教務處統計的大學部在學人數（作為開局真實抽籤權重） */
  enrollment: number;
  /** 114 學年度雙主修申請／核准人數（精確照表計算各系通過率） */
  doubleMajorApplied114?: number;
  doubleMajorApproved114?: number;
  /** 114 學年度輔系申請／核准人數（精確照表計算各系通過率） */
  minorApplied114?: number;
  minorApproved114?: number;
}

export interface College {
  id: CollegeId;
  name: string;
  shortName: string;
  departments: DepartmentInfo[];
  themeColor: string;
  tagline: string;
  description: string;
  initialBonus: StatDelta;
  doubleMajorMinGpa: number;
  doubleMajorChance: number;
  doubleMajorStats114: { applied: number; approved: number };
  doubleMajorNote: string;
  minorMinGpa: number;
  minorChance: number;
  minorStats114: { applied: number; approved: number };
}

export interface AlumniAvatar {
  id: string;
  name: string;
  nccuBackground: string;
  quote: string;
  imagePath: string;
  affinityColleges: CollegeId[];
}

export interface SecondaryDegree {
  type: "double_major" | "minor";
  collegeId: CollegeId;
  collegeName: string;
  department: string;
  acquiredSemester: number;
}

export type LoveStatus = "single" | "crush" | "dating" | "broken";

export interface LovePartner {
  id: string;
  name: string;
  collegeName: string;
  department: string;
  traitTag: string;
  metLocation: string;
  emoji: string;
}

export interface LoveProfile {
  status: LoveStatus;
  partner?: LovePartner;
  /** 戀愛指數 / 親密度 (0 - 100)，穩定交往且達 70 以上即正式「修滿政大戀愛學分」 */
  affection: number;
  /** 是否已修滿政大戀愛學分 */
  creditsEarned: boolean;
  /** 是否曾與另一半攜手打破指南宮分手魔咒 */
  brokeZhinanCurse?: boolean;
  /** 是否曾經出軌引發全校炎上 */
  hasCheated?: boolean;
  /** 當學期是否正處於出軌炎上懲罰期（禁止本學期再修戀愛學分） */
  scandalLockSemester?: number | null;
}

export interface PartnerDemand {
  id: string;
  title: string;
  location: string;
  /** 伴侶的煩人黏人台詞 */
  demandText: string;
  /** 服從要求的說明 */
  complyLabel: string;
  /** 服從後的數值變化（固定再扣 1 點 AP） */
  complyDelta: StatDelta;
  complyOutcome: string;
  /** 拒絕要求的文案 */
  refuseLabel: string;
  refuseStayOutcome: string;
  refuseBreakupOutcome: string;
  /** 直接出軌的台詞與重罰劇情 */
  cheatOutcome: string;
}

export type EventCategory =
  | "校園日常"
  | "課業地獄"
  | "社團人際"
  | "木柵奇譚"
  | "職涯抉擇"
  | "戀愛學分";

export type EventMood = "rain" | "panic" | "chaos" | "warm" | "night";

export type LoveEventEffect =
  | "spark"
  | "boost"
  | "zhinan_test"
  | "distance_test";

export interface GameEventChoice {
  id: string;
  label: string;
  sublabel: string;
  tag: string;
  delta: StatDelta;
  outcomeText: string;
  unlockAchievementId?: string;
  /** 戀愛學分特殊連動效果 */
  loveEffect?: LoveEventEffect;
}

export interface GameEvent {
  id: string;
  title: string;
  location: string;
  category: EventCategory;
  mood: EventMood;
  semesterRange: [number, number];
  narrative: string;
  choices: GameEventChoice[];
  customPlaceholder: string;
}

export type ActionTypeId =
  | "course-grind"
  | "club-life"
  | "love-credit"
  | "part-time-job"
  | "heal-and-chill"
  | "study-exchange"
  | "apply-internship"
  | "grad-school-prep";

export interface SemesterAction {
  id: ActionTypeId;
  name: string;
  subtitle: string;
  icon: string;
  apCost: number;
  description: string;
  delta: StatDelta;
  flavorTexts: string[];
  minSemester: number;
  unlockLabel?: string;
  causesDelaySemesters?: number;
  oncePerLife?: boolean;
  isDepartmentSpecial?: boolean;
  accent: "navy" | "burgundy" | "gold" | "emerald" | "slate" | "purple" | "rose";
}

export interface Achievement {
  id: string;
  title: string;
  icon: string;
  description: string;
  conditionHint: string;
  rarity: "bronze" | "silver" | "gold" | "legendary";
}

export type EndingType = "early_liver" | "early_san" | "graduation";

export interface Ending {
  id: string;
  type: EndingType;
  title: string;
  subtitle: string;
  rank: "S" | "A" | "B" | "C" | "EX";
  icon: string;
  summary: string;
  epilogue: string;
  nccuQuote: string;
  accentColor: string;
}

export interface PlayerProfile {
  name: string;
  college: College;
  department: string;
  departmentEnrollment: number;
  drawProbabilityPercent: number;
  avatar: AlumniAvatar;
  doubleMajor?: SecondaryDegree;
  minor?: SecondaryDegree;
  hasExchanged?: boolean;
  love: LoveProfile;
}

export type GamePhase = "intro" | "playing" | "ending";

export type SemesterSubPhase = "planning" | "event_midterm" | "event_final";

export interface FloatingDeltaItem {
  id: string;
  stat: StatKey;
  amount: number;
}

export interface StoryLogEntry {
  id: string;
  semesterIndex: number;
  semesterLabel: string;
  phaseLabel: string;
  title: string;
  summary: string;
  delta: StatDelta;
  kind: "action" | "event" | "custom" | "system";
}

export interface ActionCounters {
  courseCount: number;
  clubCount: number;
  loveCount: number;
  internCount: number;
  partTimeCount: number;
  gradPrepCount: number;
  restCount: number;
  exchangeCount: number;
  customActionCount: number;
}

// ============================================================================
// Phase 2：Google Gemini API 標準 JSON 資料交換介面 (Interface)
// ============================================================================

export interface AIEventRequest {
  player: {
    name: string;
    collegeName: string;
    department: string;
    doubleMajor?: string;
    minor?: string;
  };
  stats: PlayerStats;
  semesterIndex: number;
  semesterLabel: string;
  subPhase: "event_midterm" | "event_final";
  seenEventIds: string[];
}

export interface AIEventResponse {
  source: "mock" | "gemini";
  event: GameEvent;
}

export interface AICustomActionRequest {
  player: {
    name: string;
    collegeName: string;
    department: string;
  };
  stats: PlayerStats;
  semesterLabel: string;
  currentEvent: GameEvent;
  userInput: string;
}

export interface AICustomActionResponse {
  source: "mock" | "gemini";
  outcomeTitle: string;
  outcomeText: string;
  delta: StatDelta;
  judgementTag: string;
  unlockAchievementId?: string;
}

export interface AIEndingRequest {
  player: PlayerProfile;
  finalStats: PlayerStats;
  semesterReached: number;
  maxSemesters: number;
  triggerReason: EndingType;
  unlockedAchievementIds: string[];
  actionCounters: ActionCounters;
}

export interface AIEndingResponse {
  source: "mock" | "gemini";
  ending: Ending;
  personalizedComment: string;
}
