import { Trait } from "@/types/game";

export const NCCU_TRAITS: Trait[] = [
  {
    id: "early-8-immune",
    name: "早八免疫體質",
    icon: "☀️",
    rarity: "SSR",
    tagline: "鬧鐘響第一聲就能秒跳下床衝山上校區",
    description:
      "不管昨晚幾點睡，早上七點半都能神清氣爽出現在百年樓教室第一排，全班最讓教授欣慰的奇蹟生物。",
    initialBonus: { liver: 10, gpa: 0.2 },
    effectSummary: "開局 肝指數 +10、GPA +0.20",
  },
  {
    id: "waterfront-elevator",
    name: "水岸電梯常客",
    icon: "🛗",
    rarity: "SR",
    tagline: "精準掌握尖峰避開時段，從不把膝蓋交給好漢坡",
    description:
      "熟知水岸電梯每一秒的排隊節奏與隱藏捷徑，省下來的體力全都轉化成優雅從容的大學氣質。",
    initialBonus: { liver: 8, san: 6 },
    effectSummary: "開局 肝指數 +8、精神狀態 +6",
  },
  {
    id: "zhinan-foodie",
    name: "指南路美食雷達",
    icon: "🍜",
    rarity: "SR",
    tagline: "能在木柵沙漠精準挖掘百元內高性價比神店",
    description:
      "從側門麥側到政大二街如數家珍，永遠知道哪家今天加飯免費、哪家湯頭最療癒，省錢又能補充精神狀態。",
    initialBonus: { money: 2500, san: 8 },
    effectSummary: "開局 荷包 +NT$2,500、精神狀態 +8",
  },
  {
    id: "umbrella-guardian",
    name: "雨傘結界持有者",
    icon: "☂️",
    rarity: "SSR",
    tagline: "在木柵連下 30 天雨也不會弄丟雨傘的傳說體質",
    description:
      "別人每學期在麥側與達賢門口被借走三把傘，唯獨你能在傾盆大雨中乾爽赴約，精神狀態極度穩定。",
    initialBonus: { san: 12, money: 1200 },
    effectSummary: "開局 精神狀態 +12、荷包 +NT$1,200",
  },
  {
    id: "daxian-sniper",
    name: "達賢搶位狙擊手",
    icon: "📚",
    rarity: "SR",
    tagline: "期中考週早上八點準時鎖定湖畔第一排插座席",
    description:
      "擁有超凡的座位預約手速，連帶讓身邊朋友都想抱你大腿一起讀書，成績與人緣雙豐收。",
    initialBonus: { gpa: 0.25, social: 6 },
    effectSummary: "開局 GPA +0.25、社交 +6",
  },
  {
    id: "club-extrovert",
    name: "四維堂外向引擎",
    icon: "🎸",
    rarity: "SR",
    tagline: "之夜、宿營、社博無役不與，走到羅馬廣場都在打招呼",
    description:
      "從羅馬廣場走到校門口要花 20 分鐘，因為每走五步就會遇到熟人，但荷包常在慶功宴中蒸發。",
    initialBonus: { social: 18, san: 4, money: -1000 },
    effectSummary: "開局 社交 +18、精神狀態 +4、荷包 -NT$1,000",
  },
  {
    id: "cat-whisperer",
    name: "校貓欽點鏟屎官",
    icon: "🐈",
    rarity: "R",
    tagline: "連高冷的校門口橘貓都願意主動翻肚給你嚕",
    description:
      "只要考前去行政大樓旁摸一圈校貓，原本快見底的精神狀態就會奇蹟似地回升。",
    initialBonus: { san: 10, social: 5 },
    effectSummary: "開局 精神狀態 +10、社交 +5",
  },
  {
    id: "spreadsheet-wizard",
    name: "選課加簽幸運星",
    icon: "🎲",
    rarity: "SSR",
    tagline: "熱門通識與甜涼核通永遠第一志願中選",
    description:
      "連 500 人搶 20 個名額的傳說神課都能一次抽中，同學紛紛把你當成選課期間的行動土地公。",
    initialBonus: { gpa: 0.2, liver: 6, social: 6 },
    effectSummary: "開局 GPA +0.20、肝指數 +6、社交 +6",
  },
  {
    id: "night-owl-coder",
    name: "宵夜街永動機",
    icon: "🌙",
    rarity: "R",
    tagline: "凌晨兩點才開始有靈感，與豆漿店老闆互稱兄弟",
    description:
      "越夜效率越高，能在死線前兩小時爆發出驚人產能，代價是肝臟已經寫好離職信。",
    initialBonus: { gpa: 0.18, money: 1000, liver: -8 },
    effectSummary: "開局 GPA +0.18、荷包 +NT$1,000、肝指數 -8",
  },
  {
    id: "bus-530-master",
    name: "校車平衡大師",
    icon: "🚌",
    rarity: "R",
    tagline: "不用拉吊環也能在政大後山彎道穩穩滑手機背單字",
    description:
      "經歷過無數次輝哥與公車司機拓海級過彎洗禮，核心肌群媲美校隊，連搭校車都在偷唸書。",
    initialBonus: { liver: 6, gpa: 0.12 },
    effectSummary: "開局 肝指數 +6、GPA +0.12",
  },
  {
    id: "scholarship-hunter",
    name: "獎學金獵人",
    icon: "💰",
    rarity: "SR",
    tagline: "校網公告一更新就搶先送件，從不讓補助溜走",
    description:
      "對書卷獎、清寒與各類競賽補助申請流程瞭若指掌，在學期間荷包總能保持安全水位。",
    initialBonus: { money: 4000, gpa: 0.1 },
    effectSummary: "開局 荷包 +NT$4,000、GPA +0.10",
  },
  {
    id: "rainy-poet",
    name: "醉夢溪文青濾鏡",
    icon: "🌧️",
    rarity: "R",
    tagline: "別人討厭文山區發霉，你卻從雨霧中寫出滿分散文",
    description:
      "總能把潮濕發霉的木柵日常浪漫化成日系輕小說情節，內心自帶抗焦慮護盾。",
    initialBonus: { san: 10, gpa: 0.08 },
    effectSummary: "開局 精神狀態 +10、GPA +0.08",
  },
];
