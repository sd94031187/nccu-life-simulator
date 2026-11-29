import { AlumniAvatar, CollegeId } from "@/types/game";

/**
 * 政大知名校友大頭貼清單（照片皆存放於 public/alumni/，本機離線也可正常載入）
 */
export const NCCU_ALUMNI_AVATARS: AlumniAvatar[] = [
  {
    id: "chiang-wan-an",
    name: "蔣萬安",
    nccuBackground: "政大外交系・雙主修法律系",
    quote: "雙主修很硬？我當年可是外交加法律一起扛下來的。",
    imagePath: "/alumni/chiang_wan_an.jpg",
    affinityColleges: ["law", "css"],
  },
  {
    id: "lu-shiow-yen",
    name: "盧秀燕",
    nccuBackground: "政大地政學系校友",
    quote: "地政系可是政大第一大系之一，穩紮穩打最重要！",
    imagePath: "/alumni/lu_shiow_yen.jpg",
    affinityColleges: ["css", "commerce"],
  },
  {
    id: "howhow",
    name: "HowHow（陳孜昊）",
    nccuBackground: "政大經濟學系校友",
    quote: "哈囉大家好我是 HowHow，今天要來挑戰木柵連下三十天雨！",
    imagePath: "/alumni/howhow.jpg",
    affinityColleges: ["css", "commerce", "informatics"],
  },
  {
    id: "huang-da-chien",
    name: "黃大謙",
    nccuBackground: "政大廣播電視學系校友",
    quote: "回覆酸民跟應付期末雷隊友，其實都是傳院的基本修練。",
    imagePath: "/alumni/huang_da_chien.jpg",
    affinityColleges: ["comm"],
  },
  {
    id: "ariel-lin",
    name: "林依晨",
    nccuBackground: "政大韓國語文學系校友",
    quote: "每天爬上季陶樓背單字，努力的人終究會發光。",
    imagePath: "/alumni/ariel_lin.jpg",
    affinityColleges: ["flc"],
  },
  {
    id: "matilda-tao",
    name: "陶晶瑩",
    nccuBackground: "政大新聞學系校友",
    quote: "新聞系的魂，就是再累也要把現場跟專題做到最精彩！",
    imagePath: "/alumni/matilda_tao.jpg",
    affinityColleges: ["comm"],
  },
  {
    id: "wu-tsing-feng",
    name: "吳青峰",
    nccuBackground: "政大中文系・雙主修廣告系",
    quote: "在醉夢溪畔淋過雨的青春，總會化作最溫柔的旋律。",
    imagePath: "/alumni/wu_tsing_feng.jpg",
    affinityColleges: ["flc", "science", "comm"],
  },
];

export function pickAlumniForCollege(collegeId: CollegeId): AlumniAvatar {
  const preferred = NCCU_ALUMNI_AVATARS.filter((a) =>
    a.affinityColleges.includes(collegeId)
  );
  // 70% 機率抽到該學院關聯校友，30% 機率全校隨機，增加新鮮感
  const pool =
    preferred.length > 0 && Math.random() < 0.7
      ? preferred
      : NCCU_ALUMNI_AVATARS;
  return pool[Math.floor(Math.random() * pool.length)];
}
