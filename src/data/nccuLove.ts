import { LovePartner, LoveProfile } from "@/types/game";

/** 修滿政大戀愛學分的親密度門檻（穩定交往中且親密度 >= 70） */
export const LOVE_CREDIT_AFFECTION_THRESHOLD = 70;

/** 初始戀愛狀態 */
export const INITIAL_LOVE_PROFILE: LoveProfile = {
  status: "single",
  affection: 0,
  creditsEarned: false,
  brokeZhinanCurse: false,
};

/** 政大七大學院浪漫心儀對象池 */
export const NCCU_LOVE_PARTNERS: LovePartner[] = [
  {
    id: "partner-comm-1",
    name: "林語晴",
    collegeName: "傳播學院",
    department: "廣播電視學系",
    traitTag: "愛拍底片與逛達賢湖畔",
    metLocation: "達賢圖書館湖景席",
    emoji: "🎞️",
  },
  {
    id: "partner-commerce-1",
    name: "陳柏宇",
    collegeName: "商學院",
    department: "金融學系",
    traitTag: "西裝控但私下超愛吃指南路宵夜",
    metLocation: "商學院一樓電梯口",
    emoji: "☕",
  },
  {
    id: "partner-flc-1",
    name: "許知夏",
    collegeName: "外國語文學院",
    department: "日本語文學系",
    traitTag: "雨天永遠多帶一把摺疊傘的溫柔系",
    metLocation: "風雨走廊轉角",
    emoji: "☂️",
  },
  {
    id: "partner-law-1",
    name: "張子謙",
    collegeName: "法學院",
    department: "法律學系",
    traitTag: "外表冷靜吐槽但其實超護短",
    metLocation: "全新政大法律系館閱覽室",
    emoji: "⚖️",
  },
  {
    id: "partner-css-1",
    name: "周品妍",
    collegeName: "社會科學學院",
    department: "經濟學系",
    traitTag: "貓空泡茶與醉夢溪散步同好",
    metLocation: "行政大樓校貓花圃",
    emoji: "🐈",
  },
  {
    id: "partner-info-1",
    name: "吳承翰",
    collegeName: "資訊學院",
    department: "資訊科學系",
    traitTag: "會幫你修電腦與搶加簽的可靠神隊友",
    metLocation: "大仁樓電腦教室",
    emoji: "💻",
  },
  {
    id: "partner-sci-1",
    name: "蘇予安",
    collegeName: "理學院",
    department: "心理學系",
    traitTag: "總能一眼看穿你期中焦慮的療癒系",
    metLocation: "景美溪河堤步道",
    emoji: "🌙",
  },
  {
    id: "partner-comm-2",
    name: "沈若彤",
    collegeName: "傳播學院",
    department: "新聞學系",
    traitTag: "消息超靈通的系上吃瓜與採訪夥伴",
    metLocation: "四維堂排練後台",
    emoji: "🎙️",
  },
  {
    id: "partner-commerce-2",
    name: "江哲維",
    collegeName: "商學院",
    department: "國際經營與貿易學系",
    traitTag: "愛跑社團也愛揪貓空夜衝的陽光派",
    metLocation: "羅馬廣場社博攤位",
    emoji: "🎸",
  },
  {
    id: "partner-flc-2",
    name: "宋恩熙",
    collegeName: "外國語文學院",
    department: "韓國語文學系",
    traitTag: "指南路咖啡廳探店達人",
    metLocation: "政大二街甜點咖啡廳",
    emoji: "🍰",
  },
];

export function drawRandomLovePartner(excludeId?: string): LovePartner {
  const pool = NCCU_LOVE_PARTNERS.filter((p) => p.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

/** 依社交人脈計算「邂逅心儀對象」的成功率 */
export function getEncounterChance(social: number): number {
  if (social >= 75) return 0.9;
  if (social >= 55) return 0.72;
  if (social >= 40) return 0.52;
  return 0.3;
}

/** 依親密度與社交人脈計算「河堤告白」成功率 */
export function getConfessChance(affection: number, social: number): number {
  const base = 0.42 + affection * 0.006 + Math.max(0, social - 40) * 0.005;
  return Math.max(0.35, Math.min(0.95, base));
}
