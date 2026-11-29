import { College, DepartmentInfo } from "@/types/game";

/**
 * 政大七大學院與各科系設定
 * 1) 開局抽籤權重：依據教育部大專校院校務資訊公開平台與政大教務處學士班在學人數統計
 * 2) 雙主修／輔系通過率與核准人數：依據「國立政治大學 114 學年度學士班申請及核准雙主修、輔系人數統計表」精算
 */
export const NCCU_COLLEGES: College[] = [
  {
    id: "law",
    name: "法學院",
    shortName: "法學院",
    departments: [
      {
        name: "法律學系",
        enrollment: 740,
        doubleMajorApproved114: 20,
        minorApproved114: 63,
      },
    ],
    themeColor: "#5E1924",
    tagline: "全新法律系館的燈火，照亮六法全書與國考之路",
    description:
      "全新啟用的政大法學院新館（法律系館）寬敞明亮！全校單一科系人數最多，背著小六法拚司律國考，學業起點極高但精神壓力也最緊繃。",
    initialBonus: { gpa: 0.3, san: -10, liver: -5, money: 500 },
    // 114 學年度：雙主修 20/132 = 15.2%，輔系 63/179 = 35.2%
    doubleMajorMinGpa: 4.2,
    doubleMajorChance: 20 / 132,
    doubleMajorStats114: { applied: 132, approved: 20 },
    doubleMajorNote: "全校最硬地獄戰區！114 學年 132 人申請僅核准 20 人（15.2%）",
    minorMinGpa: 3.7,
    minorChance: 63 / 179,
    minorStats114: { applied: 179, approved: 63 },
  },
  {
    id: "informatics",
    name: "資訊學院",
    shortName: "資科院",
    departments: [
      {
        name: "資訊科學系",
        enrollment: 220,
        doubleMajorApproved114: 8,
        minorApproved114: 8,
      },
    ],
    themeColor: "#1E3A5F",
    tagline: "大仁樓的夜晚，螢幕藍光與肝指數成反比",
    description:
      "在百年樓與大仁樓之間瘋狂除錯、刷題、做 AI 專題，科技業實習時薪極高，但熬夜寫程式對肝臟極度不友善。",
    initialBonus: { money: 3000, gpa: 0.15, liver: -10, social: -4 },
    // 114 學年度：雙主修 8/28 = 28.6%，輔系 8/82 = 9.8%
    doubleMajorMinGpa: 3.85,
    doubleMajorChance: 8 / 28,
    doubleMajorStats114: { applied: 28, approved: 8 },
    doubleMajorNote: "AI 時代超級窄門！114 雙主修 28.6%，輔系更僅 9.8%（8/82）",
    minorMinGpa: 3.6,
    minorChance: 8 / 82,
    minorStats114: { applied: 82, approved: 8 },
  },
  {
    id: "science",
    name: "理學院",
    shortName: "理學院",
    departments: [
      {
        name: "心理學系",
        enrollment: 205,
        doubleMajorApproved114: 11,
        minorApproved114: 17,
      },
      {
        name: "應用數學系",
        enrollment: 190,
        doubleMajorApproved114: 13,
        minorApproved114: 21,
      },
    ],
    themeColor: "#1F514C",
    tagline: "政大也有理學院！而且都在山上吸芬多精",
    description:
      "精實小規模學院，常被校外人士驚訝「政大居然有理學院」！每天往返志希樓與果夫樓練就鋼鐵小腿與冷靜邏輯。",
    initialBonus: { liver: 8, gpa: 0.2, san: 4, social: -6 },
    // 114 學年度（應數+心理合計）：雙主修 24/83 = 28.9%（心理 11/69 僅 15.9%），輔系 38/153 = 24.8%
    doubleMajorMinGpa: 3.5,
    doubleMajorChance: 24 / 83,
    doubleMajorStats114: { applied: 83, approved: 24 },
    doubleMajorNote: "心理系競爭超激烈（15.9%），拉低全院雙主修率至 28.9%！",
    minorMinGpa: 3.2,
    minorChance: 38 / 153,
    minorStats114: { applied: 153, approved: 38 },
  },
  {
    id: "commerce",
    name: "商學院",
    shortName: "商院",
    departments: [
      {
        name: "企業管理學系",
        enrollment: 445,
        doubleMajorApproved114: 13,
        minorApproved114: 3,
      },
      {
        name: "國際經營與貿易學系",
        enrollment: 380,
        doubleMajorApproved114: 7,
        minorApproved114: 10,
      },
      {
        name: "會計學系",
        enrollment: 365,
        doubleMajorApproved114: 28,
        minorApproved114: 30,
      },
      {
        name: "資訊管理學系",
        enrollment: 340,
        doubleMajorApproved114: 2,
        minorApproved114: 6,
      },
      {
        name: "金融學系",
        enrollment: 250,
        doubleMajorApproved114: 1,
        minorApproved114: 19,
      },
      {
        name: "統計學系",
        enrollment: 240,
        doubleMajorApproved114: 12,
        minorApproved114: 15,
      },
      {
        name: "風險管理與保險學系",
        enrollment: 225,
        doubleMajorApproved114: 12,
        minorApproved114: 12,
      },
      {
        name: "財務管理學系",
        enrollment: 205,
        doubleMajorApproved114: 6,
        minorApproved114: 13,
      },
    ],
    themeColor: "#1B3A66",
    tagline: "商院電梯等得到，外商投行實習過得了",
    description:
      "政大規模最龐大的學院！穿梭於商館與玉山廳之間，個案競賽、摩根大通外商實習與四大事務所全面開卷，荷包與履歷同樣亮眼。",
    initialBonus: { gpa: 0.15, social: 10, money: 2500, san: -5 },
    // 114 學年度（8 系合計）：雙主修 81/188 = 43.1%（財管僅 14.0%、會計 80.0%），輔系 108/359 = 30.1%
    doubleMajorMinGpa: 4.0,
    doubleMajorChance: 81 / 188,
    doubleMajorStats114: { applied: 188, approved: 81 },
    doubleMajorNote: "熱門商管戰區！114 學年全院雙主修 43.1%（財管 14%、會計 80%）",
    minorMinGpa: 3.55,
    minorChance: 108 / 359,
    minorStats114: { applied: 359, approved: 108 },
  },
  {
    id: "flc",
    name: "外國語文學院",
    shortName: "外語院",
    departments: [
      {
        name: "英國語文學系",
        enrollment: 275,
        doubleMajorApproved114: 5,
        minorApproved114: 29,
      },
      {
        name: "歐洲語文學系",
        enrollment: 275,
        doubleMajorApproved114: 9,
        minorApproved114: 18,
      },
      {
        name: "斯拉夫語文學系",
        enrollment: 190,
        doubleMajorApproved114: 6,
        minorApproved114: 13,
      },
      {
        name: "阿拉伯語文學系",
        enrollment: 170,
        doubleMajorApproved114: 3,
        minorApproved114: 6,
      },
      {
        name: "日本語文學系",
        enrollment: 168,
        doubleMajorApproved114: 24,
        minorApproved114: 282,
      },
      {
        name: "韓國語文學系",
        enrollment: 163,
        doubleMajorApproved114: 8,
        minorApproved114: 73,
      },
      {
        name: "土耳其語文學系",
        enrollment: 110,
        doubleMajorApproved114: 10,
        minorApproved114: 7,
      },
    ],
    themeColor: "#6B2D5C",
    tagline: "季陶樓與道藩樓的階梯，是成為多語神人的試煉",
    description:
      "全台語種最齊全的外語殿堂！每天爬上季陶樓背單字、申請海外交換，氣質與精神狀態起點較高，但早八爬坡超耗體力。",
    initialBonus: { san: 10, gpa: 0.1, social: 6, liver: -4 },
    // 114 學年度（7 系合計）：雙主修 65/137 = 47.4%，輔系 428/647 = 66.2%（日文輔系 282/292）
    doubleMajorMinGpa: 3.4,
    doubleMajorChance: 65 / 137,
    doubleMajorStats114: { applied: 137, approved: 65 },
    doubleMajorNote: "114 雙主修 47.4%，輔系高達 66.2%（日文輔系最佛心！）",
    minorMinGpa: 2.9,
    minorChance: 428 / 647,
    minorStats114: { applied: 647, approved: 428 },
  },
  {
    id: "css",
    name: "社會科學學院",
    shortName: "社科院",
    departments: [
      {
        name: "地政學系",
        enrollment: 515,
        doubleMajorApproved114: 20,
        minorApproved114: 29,
      },
      {
        name: "經濟學系",
        enrollment: 385,
        doubleMajorApproved114: 70,
        minorApproved114: 105,
      },
      {
        name: "財政學系",
        enrollment: 380,
        doubleMajorApproved114: 53,
        minorApproved114: 41,
      },
      {
        name: "政治學系",
        enrollment: 240,
        doubleMajorApproved114: 12,
        minorApproved114: 30,
      },
      {
        name: "社會學系",
        enrollment: 185,
        doubleMajorApproved114: 14,
        minorApproved114: 31,
      },
      {
        name: "公共行政學系",
        enrollment: 180,
        doubleMajorApproved114: 5,
        minorApproved114: 54,
      },
    ],
    themeColor: "#244A5A",
    tagline: "在綜合院館的咖啡香中，解構世界也解構自己",
    description:
      "政大傳統王牌學院，地政、經濟、財政皆為大型名系。擅長思辨、寫萬字期末報告與剖析時事，人脈與視野兼具。",
    initialBonus: { gpa: 0.12, social: 8, san: 5, liver: -2 },
    // 114 學年度（6 系合計）：雙主修 174/321 = 54.2%，輔系 290/449 = 64.6%
    doubleMajorMinGpa: 3.5,
    doubleMajorChance: 174 / 321,
    doubleMajorStats114: { applied: 321, approved: 174 },
    doubleMajorNote: "經濟、財政名額最豐厚！114 雙主修 54.2%、輔系 64.6%",
    minorMinGpa: 3.1,
    minorChance: 290 / 449,
    minorStats114: { applied: 449, approved: 290 },
  },
  {
    id: "comm",
    name: "傳播學院",
    shortName: "傳院",
    departments: [
      {
        name: "傳播學院大一大二不分系",
        enrollment: 380,
        doubleMajorApproved114: 0, // 雙輔僅分發至新聞、廣告、廣電三系
        minorApproved114: 0,
      },
      {
        name: "廣告學系",
        enrollment: 220,
        doubleMajorApproved114: 14,
        minorApproved114: 5,
      },
      {
        name: "廣播電視學系",
        enrollment: 220,
        doubleMajorApproved114: 15,
        minorApproved114: 15,
      },
      {
        name: "新聞學系",
        enrollment: 98,
        doubleMajorApproved114: 14,
        minorApproved114: 15,
      },
    ],
    themeColor: "#8E2438",
    tagline: "攝影機與肝臟，總有一個先過熱",
    description:
      "常駐大勇樓與傳院劇場，新聞系精緻小班、廣告與廣電創意爆棚！拍片剪片與電視台跑線是日常，社交點滿但肝指數永遠在懸崖邊緣。",
    initialBonus: { liver: -8, social: 14, san: 4, money: -500 },
    // 114 學年度（新聞+廣告+廣電合計）：雙主修 43/73 = 58.9%，輔系 35/152 = 23.0%（廣告輔系僅 9.3%！）
    doubleMajorMinGpa: 3.7,
    doubleMajorChance: 43 / 73,
    doubleMajorStats114: { applied: 73, approved: 43 },
    doubleMajorNote: "114 雙主修名額穩（58.9%），但輔系競爭超激烈（23.0%）！",
    minorMinGpa: 3.4,
    minorChance: 35 / 152,
    minorStats114: { applied: 152, approved: 35 },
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
 * 雙主修／輔系錄取後，依該學院 114 學年度各系真實核准人數加權抽出分發科系
 * （會自動排除本系與不收雙輔的「大一大二不分系」）
 */
export function drawDepartmentForSecondaryDegree(
  college: College,
  mode: "double_major" | "minor",
  excludeDepartmentName?: string
): DepartmentInfo {
  const getWeight = (d: DepartmentInfo) =>
    mode === "double_major"
      ? (d.doubleMajorApproved114 ?? d.enrollment)
      : (d.minorApproved114 ?? d.enrollment);

  const eligible = college.departments.filter(
    (d) => d.name !== excludeDepartmentName && getWeight(d) > 0
  );
  const pool =
    eligible.length > 0
      ? eligible
      : college.departments.filter((d) => d.name !== excludeDepartmentName);
  const safePool = pool.length > 0 ? pool : college.departments;

  const totalWeight = safePool.reduce((sum, d) => sum + Math.max(1, getWeight(d)), 0);
  let roll = Math.random() * totalWeight;
  for (const dept of safePool) {
    roll -= Math.max(1, getWeight(dept));
    if (roll <= 0) return dept;
  }
  return safePool[0];
}

/** 依照 114 學年度真實通過率由低到高（最難到最容易）排序學院 */
export function getCollegesRankedByPassRate(mode: "double_major" | "minor"): College[] {
  return [...NCCU_COLLEGES].sort((a, b) =>
    mode === "double_major"
      ? a.doubleMajorChance - b.doubleMajorChance
      : a.minorChance - b.minorChance
  );
}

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
