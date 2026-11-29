// ============================================================================
// 《政大人的一生 (NCCU Life Simulator)》核心資料型別定義 (v2.0 政大深度版)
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
  /** 學院名稱，例如：傳播學院 */
  name: string;
  /** 簡稱，例如：傳院 */
  shortName: string;
  /** 各科系與在學人數權重 */
  departments: DepartmentInfo[];
  /** 學院代表色 */
  themeColor: string;
  /** 學院口號 */
  tagline: string;
  /** 學院特色介紹 */
  description: string;
  /** 初始五大數值加成 */
  initialBonus: StatDelta;
  /** 雙主修最低 GPA 門檻 */
  doubleMajorMinGpa: number;
  /** 114 學年度雙主修實際通過率 (0 ~ 1) */
  doubleMajorChance: number;
  /** 114 學年度雙主修申請／核准人次 */
  doubleMajorStats114: { applied: number; approved: number };
  /** 雙主修難度評語 */
  doubleMajorNote: string;
  /** 輔系最低 GPA 門檻 */
  minorMinGpa: number;
  /** 114 學年度輔系實際通過率 (0 ~ 1) */
  minorChance: number;
  /** 114 學年度輔系申請／核准人次 */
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

export type Rarity = "SSR" | "SR" | "R";

export interface Trait {
  id: string;
  name: string;
  icon: string;
  rarity: Rarity;
  tagline: string;
  description: string;
  initialBonus: StatDelta;
  effectSummary: string;
}

export type EventCategory =
  | "校園日常"
  | "課業地獄"
  | "社團人際"
  | "木柵奇譚"
  | "職涯抉擇";

export type EventMood = "rain" | "panic" | "chaos" | "warm" | "night";

export interface GameEventChoice {
  id: string;
  label: string;
  sublabel: string;
  tag: string;
  delta: StatDelta;
  outcomeText: string;
  unlockAchievementId?: string;
}

export interface GameEvent {
  id: string;
  title: string;
  location: string;
  category: EventCategory;
  mood: EventMood;
  /** 適合出現的學期範圍 [1, 12] */
  semesterRange: [number, number];
  narrative: string;
  choices: GameEventChoice[];
  customPlaceholder: string;
}

export type ActionTypeId =
  | "course-grind"
  | "club-life"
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
  /** 解鎖最低學期（1=大一上, 3=大二上, 5=大三上） */
  minSemester: number;
  /** 尚未開放時的提示標籤，例如：大二上開放、大三上開放 */
  unlockLabel?: string;
  /** 執行後是否觸發延畢（例如海外交換必延畢） */
  causesDelaySemesters?: number;
  /** 是否只能成功執行一次（例如交換一次） */
  oncePerLife?: boolean;
  /** 是否為科系專屬客製化行動 */
  isDepartmentSpecial?: boolean;
  accent: "navy" | "burgundy" | "gold" | "emerald" | "slate" | "purple";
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
  /** 該科系的在學人數參考 */
  departmentEnrollment: number;
  /** 該科系在全校抽籤中的機率百分比 */
  drawProbabilityPercent: number;
  traits: Trait[];
  avatar: AlumniAvatar;
  doubleMajor?: SecondaryDegree;
  minor?: SecondaryDegree;
  hasExchanged?: boolean;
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
    traitNames: string[];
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
    traitNames: string[];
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
