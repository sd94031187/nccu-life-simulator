import { College, DepartmentInfo } from "@/types/game";

/**
 * 政大七大學院與各科系設定
 * 各科系 enrollment 依據教育部大專校院校務資訊公開平台與政大教務處學士班在學人數規模設定，
 * 使抽籤機率真實反映政大各系人數比例（例如法律系、地政系、企管系人數較多；新聞系人數最精實）。
 */
export const NCCU_COLLEGES: College[] = [
  {
    id: "law",
    name: "法學院",
    shortName: "法學院",
    departments: [{ name: "法律學系", enrollment: 740 }],
    themeColor: "#5E1924",
    tagline: "全新法律系館的燈火，照亮六法全書與國考之路",
    description:
      "全新啟用的政大法學院新館（法律系館）寬敞明亮！全校單一科系人數最多，背著小六法拚司律國考，學業起點極高但精神壓力也最緊繃。",
    initialBonus: { gpa: 0.3, san: -10, liver: -5, money: 500 },
    doubleMajorMinGpa: 4.2,
    doubleMajorChance: 0.3,
    doubleMajorNote: "地獄級榜首門檻！GPA 需達 4.20 以上，錄取率僅 30%",
    minorMinGpa: 3.7,
    minorChance: 0.55,
  },
  {
    id: "commerce",
    name: "商學院",
    shortName: "商院",
    departments: [
      { name: "企業管理學系", enrollment: 445 },
      { name: "國際經營與貿易學系", enrollment: 380 },
      { name: "會計學系", enrollment: 365 },
      { name: "資訊管理學系", enrollment: 340 },
      { name: "金融學系", enrollment: 250 },
      { name: "統計學系", enrollment: 240 },
      { name: "風險管理與保險學系", enrollment: 225 },
      { name: "財務管理學系", enrollment: 205 },
    ],
    themeColor: "#1B3A66",
    tagline: "商院電梯等得到，外商投行實習過得了",
    description:
      "政大規模最龐大的學院！穿梭於商館與玉山廳之間，個案競賽、摩根大通外商實習與四大事務所全面開卷，荷包與履歷同樣亮眼。",
    initialBonus: { gpa: 0.15, social: 10, money: 2500, san: -5 },
    doubleMajorMinGpa: 4.0,
    doubleMajorChance: 0.6,
    doubleMajorNote: "全校最熱門戰區！GPA 需達 4.00 以上，錄取率 60%",
    minorMinGpa: 3.55,
    minorChance: 0.8,
  },
  {
    id: "css",
    name: "社會科學學院",
    shortName: "社科院",
    departments: [
      { name: "地政學系", enrollment: 515 },
      { name: "經濟學系", enrollment: 385 },
      { name: "財政學系", enrollment: 380 },
      { name: "政治學系", enrollment: 240 },
      { name: "社會學系", enrollment: 185 },
      { name: "公共行政學系", enrollment: 180 },
    ],
    themeColor: "#244A5A",
    tagline: "在綜合院館的咖啡香中，解構世界也解構自己",
    description:
      "政大傳統王牌學院，地政、經濟、財政皆為大型名系。擅長思辨、寫萬字期末報告與剖析時事，人脈與視野兼具。",
    initialBonus: { gpa: 0.12, social: 8, san: 5, liver: -2 },
    doubleMajorMinGpa: 3.5,
    doubleMajorChance: 0.75,
    doubleMajorNote: "跨域 CP 值高！GPA 需達 3.50 以上，錄取率 75%",
    minorMinGpa: 3.1,
    minorChance: 0.9,
  },
  {
    id: "flc",
    name: "外國語文學院",
    shortName: "外語院",
    departments: [
      { name: "英國語文學系", enrollment: 275 },
      { name: "歐洲語文學系", enrollment: 275 },
      { name: "斯拉夫語文學系", enrollment: 190 },
      { name: "阿拉伯語文學系", enrollment: 170 },
      { name: "日本語文學系", enrollment: 168 },
      { name: "韓國語文學系", enrollment: 163 },
      { name: "土耳其語文學系", enrollment: 110 },
    ],
    themeColor: "#6B2D5C",
    tagline: "季陶樓與道藩樓的階梯，是成為多語神人的試煉",
    description:
      "全台語種最齊全的外語殿堂！每天爬上季陶樓背單字、申請海外交換，氣質與精神狀態起點較高，但早八爬坡超耗體力。",
    initialBonus: { san: 10, gpa: 0.1, social: 6, liver: -4 },
    doubleMajorMinGpa: 3.3,
    doubleMajorChance: 0.8,
    doubleMajorNote: "外語加值首選！GPA 需達 3.30 以上，錄取率 80%",
    minorMinGpa: 2.9,
    minorChance: 0.92,
  },
  {
    id: "comm",
    name: "傳播學院",
    shortName: "傳院",
    departments: [
      { name: "傳播學院大一大二不分系", enrollment: 380 },
      { name: "廣告學系", enrollment: 220 },
      { name: "廣播電視學系", enrollment: 220 },
      { name: "新聞學系", enrollment: 98 },
    ],
    themeColor: "#8E2438",
    tagline: "攝影機與肝臟，總有一個先過熱",
    description:
      "常駐大勇樓與傳院劇場，新聞系精緻小班、廣告與廣電創意爆棚！拍片剪片與電視台跑線是日常，社交點滿但肝指數永遠在懸崖邊緣。",
    initialBonus: { liver: -8, social: 14, san: 4, money: -500 },
    doubleMajorMinGpa: 3.7,
    doubleMajorChance: 0.65,
    doubleMajorNote: "搶手創意學院！GPA 需達 3.70 以上，錄取率 65%",
    minorMinGpa: 3.3,
    minorChance: 0.82,
  },
  {
    id: "science",
    name: "理學院",
    shortName: "理學院",
    departments: [
      { name: "心理學系", enrollment: 205 },
      { name: "應用數學系", enrollment: 190 },
    ],
    themeColor: "#1F514C",
    tagline: "政大也有理學院！而且都在山上吸芬多精",
    description:
      "精實小規模學院，常被校外人士驚訝「政大居然有理學院」！每天往返志希樓與果夫樓練就鋼鐵小腿與冷靜邏輯。",
    initialBonus: { liver: 8, gpa: 0.2, san: 4, social: -6 },
    doubleMajorMinGpa: 3.2,
    doubleMajorChance: 0.85,
    doubleMajorNote: "理性跨域黑馬！GPA 需達 3.20 以上，錄取率 85%",
    minorMinGpa: 2.8,
    minorChance: 0.95,
  },
  {
    id: "informatics",
    name: "資訊學院",
    shortName: "資科院",
    departments: [{ name: "資訊科學系", enrollment: 220 }],
    themeColor: "#1E3A5F",
    tagline: "大仁樓的夜晚，螢幕藍光與肝指數成反比",
    description:
      "在百年樓與大仁樓之間瘋狂除錯、刷題、做 AI 專題，科技業實習時薪極高，但熬夜寫程式對肝臟極度不友善。",
    initialBonus: { money: 3000, gpa: 0.15, liver: -10, social: -4 },
    doubleMajorMinGpa: 3.85,
    doubleMajorChance: 0.5,
    doubleMajorNote: "跨領域神級技能！GPA 需達 3.85 以上，錄取率 50%",
    minorMinGpa: 3.4,
    minorChance: 0.75,
  },
];

/** 計算全校在學人數總權重 */
export const TOTAL_NCCU_ENROLLMENT = NCCU_COLLEGES.reduce(
  (sum, college) =>
    sum + college.departments.reduce((dSum, dept) => dSum + dept.enrollment, 0),
  0
);

/**
 * 依據政大各系真實大學部在學人數進行加權隨機抽籤
 */
export function drawWeightedCollegeAndDepartment(): {
  college: College;
  department: DepartmentInfo;
  probabilityPercent: number;
} {
  let roll = Math.random() * TOTAL_NCCU_ENROLLMENT;
  for (const college of NCCU_COLLEGES) {
    for (const department of college.departments) {
      roll -= department.enrollment;
      if (roll <= 0) {
        return {
          college,
          department,
          probabilityPercent: Number(
            ((department.enrollment / TOTAL_NCCU_ENROLLMENT) * 100).toFixed(1)
          ),
        };
      }
    }
  }
  const fallbackCollege = NCCU_COLLEGES[0];
  const fallbackDept = fallbackCollege.departments[0];
  return {
    college: fallbackCollege,
    department: fallbackDept,
    probabilityPercent: Number(
      ((fallbackDept.enrollment / TOTAL_NCCU_ENROLLMENT) * 100).toFixed(1)
    ),
  };
}

/**
 * 在指定學院底下依在學人數加權抽出一個科系（用於雙主修／輔系錄取後抽科系）
 */
export function drawDepartmentFromCollege(
  college: College,
  excludeDepartmentName?: string
): DepartmentInfo {
  const candidates = college.departments.filter(
    (d) => d.name !== excludeDepartmentName
  );
  const pool = candidates.length > 0 ? candidates : college.departments;
  const total = pool.reduce((sum, d) => sum + d.enrollment, 0);
  let roll = Math.random() * total;
  for (const dept of pool) {
    roll -= dept.enrollment;
    if (roll <= 0) return dept;
  }
  return pool[0];
}

/** 依照雙主修難度（GPA 門檻由高到低）排序學院 */
export const COLLEGES_RANKED_FOR_DOUBLE_MAJOR: College[] = [
  ...NCCU_COLLEGES,
].sort((a, b) => b.doubleMajorMinGpa - a.doubleMajorMinGpa);

export const DEFAULT_BASE_STATS = {
  liver: 80,
  san: 78,
  gpa: 3.1,
  social: 45,
  money: 9000,
};

export const RANDOM_STUDENT_NAMES = [
  "林木柵",
  "陳指南",
  "許醉夢",
  "張達賢",
  "蘇萬壽",
  "周政大",
  "吳文山",
  "鄭貓空",
];
