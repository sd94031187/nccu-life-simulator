import { AlumniAvatar, CollegeId } from "@/types/game";

/**
 * 13 位政大知名校友與創校傳奇大頭貼清單（照片皆存於 public/alumni/，離線也能顯示）
 */
export const NCCU_ALUMNI_AVATARS: AlumniAvatar[] = [
  {
    id: "chiang-kai-shek",
    name: "蔣中正",
    nccuBackground: "政大創校首任校長・「親愛精誠」校訓創始人",
    quote: "同學們，親愛精誠！不論木柵雨下多大，早八一樣要準時點名！",
    imagePath: "/alumni/chiang_kai_shek.png",
    affinityColleges: ["law", "css", "commerce"],
  },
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
  {
    id: "cheer-chen",
    name: "陳綺貞",
    nccuBackground: "政大哲學系校友",
    quote: "背著吉他走過指南路與醉夢溪，連發霉的雨季都充滿詩意。",
    imagePath: "/alumni/cheer_chen.jpg",
    affinityColleges: ["flc", "css", "science"],
  },
  {
    id: "chang-yu-sheng",
    name: "張雨生",
    nccuBackground: "政大外交學系校友",
    quote: "我的未來不是夢！就算在山上校區追公車也要熱血高歌！",
    imagePath: "/alumni/chang_yu_sheng.gif",
    affinityColleges: ["css", "comm"],
  },
  {
    id: "lin-hwai-min",
    name: "林懷民",
    nccuBackground: "政大新聞學系・雲門舞集創辦人",
    quote: "避開政大噴水磁磚的閃躲步伐，其實也充滿現代舞的韻律感。",
    imagePath: "/alumni/lin_hwai_min.jpg",
    affinityColleges: ["comm", "flc"],
  },
  {
    id: "james-soong",
    name: "宋楚瑜",
    nccuBackground: "政大外交學系校友",
    quote: "找教授談推甄跟跑社團拉贊助，重點都是誠意與溝通！",
    imagePath: "/alumni/james_soong.jpg",
    affinityColleges: ["css", "law"],
  },
  {
    id: "sandee-chan",
    name: "陳珊妮",
    nccuBackground: "政大新聞學系校友",
    quote: "保持酷與清醒，別為了無謂的內卷賠掉自己的靈魂。",
    imagePath: "/alumni/sandee_chan.jpg",
    affinityColleges: ["comm", "informatics"],
  },
];

export function pickAlumniForCollege(collegeId: CollegeId): AlumniAvatar {
  const preferred = NCCU_ALUMNI_AVATARS.filter((a) =>
    a.affinityColleges.includes(collegeId)
  );
  // 70% 機率抽到該學院關聯校友，30% 機率全校隨機（含創校首任校長蔣中正！）
  const pool =
    preferred.length > 0 && Math.random() < 0.7
      ? preferred
      : NCCU_ALUMNI_AVATARS;
  return pool[Math.floor(Math.random() * pool.length)];
}
