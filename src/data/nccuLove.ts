import { LovePartner, LoveProfile, PartnerDemand } from "@/types/game";

/** 修滿政大戀愛學分的戀愛指數門檻（穩定交往中且戀愛指數 >= 70） */
export const LOVE_CREDIT_AFFECTION_THRESHOLD = 70;

/** 初始戀愛狀態 */
export const INITIAL_LOVE_PROFILE: LoveProfile = {
  status: "single",
  affection: 0,
  creditsEarned: false,
  brokeZhinanCurse: false,
  hasCheated: false,
  scandalLockSemester: null,
};

/** 政大七大學院浪漫心儀對象池 */
export const NCCU_LOVE_PARTNERS: LovePartner[] = [
  {
    id: "partner-comm-1",
    name: "林語晴",
    collegeName: "傳播學院",
    department: "廣播電視學系",
    traitTag: "愛拍底片與逛達賢湖畔，但超需要情緒價值",
    metLocation: "達賢圖書館湖景席",
    emoji: "🎞️",
  },
  {
    id: "partner-commerce-1",
    name: "陳柏宇",
    collegeName: "商學院",
    department: "金融學系",
    traitTag: "西裝控、吃指南路宵夜但超愛臨時約逛街",
    metLocation: "商學院一樓電梯口",
    emoji: "☕",
  },
  {
    id: "partner-flc-1",
    name: "許知夏",
    collegeName: "外國語文學院",
    department: "日本語文學系",
    traitTag: "雨天永遠多帶一把傘，但沒回訊息會狂打電話",
    metLocation: "風雨走廊轉角",
    emoji: "☂️",
  },
  {
    id: "partner-law-1",
    name: "張子謙",
    collegeName: "法學院",
    department: "法律學系",
    traitTag: "外表冷靜吐槽但超愛在麥側開庭審問你行蹤",
    metLocation: "全新政大法律系館閱覽室",
    emoji: "⚖️",
  },
  {
    id: "partner-css-1",
    name: "周品妍",
    collegeName: "社會科學學院",
    department: "經濟學系",
    traitTag: "貓空泡茶同好，但最愛挑你期中考前說想出門",
    metLocation: "行政大樓校貓花圃",
    emoji: "🐈",
  },
  {
    id: "partner-info-1",
    name: "吳承翰",
    collegeName: "資訊學院",
    department: "資訊科學系",
    traitTag: "會幫你修電腦，但吃起醋來比當機還難處理",
    metLocation: "大仁樓電腦教室",
    emoji: "💻",
  },
  {
    id: "partner-sci-1",
    name: "蘇予安",
    collegeName: "理學院",
    department: "心理學系",
    traitTag: "總能看穿你敷衍語氣的讀心術戀人",
    metLocation: "景美溪河堤步道",
    emoji: "🌙",
  },
  {
    id: "partner-comm-2",
    name: "沈若彤",
    collegeName: "傳播學院",
    department: "新聞學系",
    traitTag: "消息超靈通，敢出軌三分鐘內全政大都會知道",
    metLocation: "四維堂排練後台",
    emoji: "🎙️",
  },
  {
    id: "partner-commerce-2",
    name: "江哲維",
    collegeName: "商學院",
    department: "國際經營與貿易學系",
    traitTag: "超注重儀式感，每月 14 號都要慶祝情人節",
    metLocation: "羅馬廣場社博攤位",
    emoji: "🎸",
  },
  {
    id: "partner-flc-2",
    name: "宋恩熙",
    collegeName: "外國語文學院",
    department: "韓國語文學系",
    traitTag: "指南路與東區探店達人，逛街永遠要你提袋子",
    metLocation: "政大二街甜點咖啡廳",
    emoji: "🍰",
  },
];

/**
 * 8 個 GTA6 風格「超黏人另一半」每學期偶發要求事件
 * - 服從：必耗 1 點本學期 AP＋金錢／微扣精神，但戀愛指數 +18
 * - 不服從：不耗 AP，但戀愛指數 -22 且依剩餘戀愛指數機率觸發直接分手
 * - 直接出軌：當學期立刻吃下「政大交流版炎上社死重罰」並強制分手！
 */
export const NCCU_PARTNER_DEMANDS: PartnerDemand[] = [
  {
    id: "demand-xinyi-shopping",
    title: "雨天臨時被逼搭綠 1 去信義區逛街",
    location: "政大校門口・綠 1 公車站",
    demandText:
      "「木柵一直下雨煩死了啦！我不管你這學期要衝 GPA 還是投實習，現在立刻陪我搭綠 1 去信義區逛百貨吃大餐，不然我就當你不在乎我！」",
    complyLabel: "忍痛放下手邊行程，陪搭綠 1 去信義區當全職提袋工具人",
    complyDelta: { money: -1600, san: -4, social: 4 },
    complyOutcome:
      "你在信義區陪逛了整整五小時、腳底快冒煙還幫刷了晚餐錢，雖然消耗掉珍貴的 1 點學期行動力，但對方開心到在限動狂發愛心，戀愛指數大幅上升！",
    refuseLabel: "冷靜回絕：「我這學期很忙，你自己搭車去吧。」",
    refuseStayOutcome:
      "對方氣得已讀不回整整兩天，雖然最後沒提分手，但你在他／她心中的好感度瞬間雪崩，空氣瀰漫著濃濃低氣壓……",
    refuseBreakupOutcome:
      "「你永遠都只顧著自己的學分跟行程，我們根本不適合！」對方當場在訊息裡提出分手，戀愛學分直接宣告當掉！",
    cheatOutcome:
      "你受夠這種情緒勒索，轉身就跟聯誼認識的別系對象偷約看夜景，沒想到在指南路被另一半的好友當場拍個正著！",
  },
  {
    id: "demand-midnight-calls",
    title: "深夜 12 通奪命連環電話查勤",
    location: "達賢圖書館閉館前 / 宿舍走廊",
    demandText:
      "「你剛剛跟哪個異性同組討論報告？為什麼 20 分鐘沒回訊息？現在立刻出來麥側見我、把手機交出來一條一條解釋清楚，不然今晚誰都別想睡！」",
    complyLabel: "無奈合上筆電衝去麥側安撫查勤，花整晚哄到天亮",
    complyDelta: { liver: -6, san: -6, money: -350 },
    complyOutcome:
      "你在麥側坐了三小時好言相勸外加買熱飲賠罪，耗掉寶貴的 1 點 AP 與睡眠，總算成功拆彈安撫對方情緒，戀愛指數回穩上升！",
    refuseLabel: "硬起來拒絕：「我在忙正事，不要一直無理取鬧查勤！」",
    refuseStayOutcome:
      "對方委屈地掛斷電話進入冷戰模式，接下來一週都在限動發黑底白字傷感語錄，戀愛指數狠狠往下掉了一大截。",
    refuseBreakupOutcome:
      "「原來在你心裡我只是無理取鬧！那我們到此為止吧！」一陣激烈爭吵後你們正式分手，這段感情畫下句點。",
    cheatOutcome:
      "你心想「反正都懷疑我了不如真的出軌」，當晚直接滑交友軟體約校外對象出門，隔天就被截圖抓包炸翻全系！",
  },
  {
    id: "demand-new-law-photoshoot",
    title: "期中前夕被迫當三小時免費攝影師",
    location: "全新政大法律系館＆達賢湖畔",
    demandText:
      "「今天陽光難得露臉，全新法律系館跟達賢的構圖超美！你現在馬上把書收起來陪我外拍三小時，沒拍出兩百張滿意美照不准回去唸書！」",
    complyLabel: "乖乖背起相機與包包，頂著太陽跪地找角度拍三小時",
    complyDelta: { san: -5, money: -400, social: 5 },
    complyOutcome:
      "你連拍了三百多張照片、差點把膝蓋獻給法律系館中庭，雖然白白少掉 1 點 AP，但對方修完圖超滿意，甜蜜度瞬間飆升！",
    refuseLabel: "直接拒絕：「期中快到了，拜託你自己找室友幫拍！」",
    refuseStayOutcome:
      "對方嘟著嘴冷冷回了一句「喔，好啊，都這樣」，接下來幾天訊息都只剩單字「嗯」、「喔」，戀愛指數暴跌！",
    refuseBreakupOutcome:
      "「連三小時都不願意給我，那我們還在一起幹嘛？」這場外拍風波成了壓垮感情的最後一根稻草，兩人正式分手！",
    cheatOutcome:
      "你嫌對方太難搞，乾脆放鳥跑去跟別院的曖昧對象喝咖啡，結果兩邊剛好在政大二街迎面撞個正著，場面徹底失控！",
  },
  {
    id: "demand-gongguan-supper",
    title: "半夜一點指定要吃公館排隊宵夜",
    location: "指南路二段 / 計程車上",
    demandText:
      "「政大麥側跟指南路我吃膩了啦！我現在突然超級想吃公館那家排隊滷味配青蛙撞奶，你現在立刻搭計程車陪我出去買，快點嘛～」",
    complyLabel: "認命掏錢叫計程車殺去公館買宵夜，折騰到凌晨三點",
    complyDelta: { money: -1200, liver: -8, san: -4 },
    complyOutcome:
      "來回車資比滷味還貴三倍，隔天早八差點靈魂出竅，還花掉 1 點 AP，但看著對方心滿意足大快朵頤，戀愛指數穩穩進帳！",
    refuseLabel: "果斷拒絕：「現在凌晨一點耶！想吃自己叫外送啦！」",
    refuseStayOutcome:
      "對方氣噗噗抱怨「別人家的都會買，就你最敷衍」，雖然沒直接分手，但戀愛指數直接大失血！",
    refuseBreakupOutcome:
      "一場為了公館滷味爆發的深夜大戰，最終演變成翻舊帳大合集，你們在凌晨兩點正式宣布分手！",
    cheatOutcome:
      "你假裝回宿舍睡覺，實際上卻偷偷載著另一位新認識的對象夜衝貓空看夜景，結果車牌跟背影全被同系同學拍下來傳爆！",
  },
  {
    id: "demand-anniversary-maokong",
    title: "突襲指定「認識 100 天」貓空奢華慶祝",
    location: "貓空茶坊＆景觀餐廳",
    demandText:
      "「你該不會忘記今天是我們認識第 100 天吧？我不管你多忙，今天一定要請假陪我上貓空景觀餐廳吃套餐＋送禮物，不准敷衍！」",
    complyLabel: "緊急清空行事曆刷卡訂貓空景觀餐廳，全力補救儀式感",
    complyDelta: { money: -2000, san: -3, social: 4 },
    complyOutcome:
      "荷包瞬間大縮水又用掉 1 點 AP，但貓空夜景配上誠意滿滿的禮物讓對方感動到不行，戀愛指數直線上衝！",
    refuseLabel: "坦白說：「這學期真的沒錢也沒空過什麼百日紀念……」",
    refuseStayOutcome:
      "現場氣氛瞬間降到冰點，對方雖然忍著沒提分手，但冷戰整整一週，戀愛指數慘遭重創！",
    refuseBreakupOutcome:
      "「連一百天都不想用心，以後怎麼走下去？」對方眼眶泛紅轉身離去，你們的校園戀情正式畫下休止符。",
    cheatOutcome:
      "你覺得過不完的紀念日煩透了，竟然當天直接劈腿跑去跟新歡過夜，東窗事發後瞬間成為全政大最惡名昭彰的負心人！",
  },
  {
    id: "demand-skip-meeting-trip",
    title: "要求翹掉重要行程陪衝兩天一夜小旅行",
    location: "政大校門口 / 轉運站",
    demandText:
      "「在木柵待到快發霉了！你把這週的讀書會跟實習準備通通推掉，跟我一起衝宜蘭兩天一夜放空啦，你愛課業還是愛我？」",
    complyLabel: "頂著罪惡感推掉所有正事，陪對方去宜蘭放空兩天",
    complyDelta: { money: -2200, gpa: -0.06, san: 4 },
    complyOutcome:
      "雖然少掉 1 點寶貴的 AP 還稍微荒廢了課業，但宜蘭海風讓兩人感情迅速升溫，對方誇你終於懂浪漫了！",
    refuseLabel: "嚴正拒絕：「不行，我這學期目標很重要，不能說翹就翹！」",
    refuseStayOutcome:
      "對方冷笑說「好喔你繼續跟你的 GPA 談戀愛吧」，雖然還沒分手，但戀愛指數直接重摔一大截！",
    refuseBreakupOutcome:
      "「反正我在你心裡永遠排最後一位！」徹底心寒的對方直接提了分手，讓你一夜之間重回單身！",
    cheatOutcome:
      "你嘴上說要留校唸書拒絕出遊，轉頭卻跟別系曖昧對象去淡水約會，照片被發上交流版後全校轟動！",
  },
];

export function drawRandomLovePartner(excludeId?: string): LovePartner {
  const pool = NCCU_LOVE_PARTNERS.filter((p) => p.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

export function drawPartnerDemand(excludeId?: string): PartnerDemand {
  const pool = NCCU_PARTNER_DEMANDS.filter((d) => d.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

/** 依社交人脈計算「邂逅心儀對象」的成功率（調低門檻，不再輕易脫單！） */
export function getEncounterChance(social: number): number {
  if (social >= 85) return 0.55;
  if (social >= 70) return 0.4;
  if (social >= 50) return 0.25;
  return 0.12;
}

/** 依戀愛指數與社交人脈計算「河堤告白」成功率（高難度！極易觸發小丑嘲諷） */
export function getConfessChance(affection: number, social: number): number {
  const base = 0.08 + affection * 0.0045 + Math.max(0, social - 50) * 0.0035;
  return Math.max(0.12, Math.min(0.62, base));
}

/**
 * 不服從另一半要求、扣除 22 點戀愛指數後，計算當場觸發分手的機率
 */
export function getRefusalBreakupChance(remainingAffection: number): number {
  if (remainingAffection <= 15) return 0.8;
  if (remainingAffection <= 40) return 0.55;
  return 0.3;
}

export type ClownRoastReason =
  | "confess_fail"
  | "breakup_refuse"
  | "breakup_zhinan"
  | "breakup_cheat";

export interface ClownRoastData {
  reason: ClownRoastReason;
  badge: string;
  headline: string;
  roastBody: string;
  savageQuote: string;
}

/** 告白失敗或分手時跳出的政大限定小丑嘲諷文案 */
export function pickClownRoast(
  reason: ClownRoastReason,
  partnerName = "對方"
): ClownRoastData {
  const pools: Record<ClownRoastReason, Omit<ClownRoastData, "reason">[]> = {
    confess_fail: [
      {
        badge: "🤡 小丑竟是我自己・好人卡到手",
        headline: "告白失敗！你只是政大高級工具人！",
        roastBody: `${partnerName} 露出尷尬又不失禮貌的微笑回你：「你真的是個很好的人，但我現在想先專心拚雙主修耶🙂」恭喜獲得文山區限定小丑證乙張！`,
        savageQuote: "「景美溪的晚風好冷，比不上被發好人卡的心冷。」",
      },
      {
        badge: "🤡 河堤大型社死現場",
        headline: "笑死！人家根本只把你當免費達賢讀書伴！",
        roastBody: `你鼓起畢生勇氣向 ${partnerName} 告白，對方沉默五秒後說：「蛤？我以為我們只是純友誼的修課戰友欸……」全木柵的青蛙都在為你的勇氣鼓掌！`,
        savageQuote: "「沒關係啦，至少你還省下了未來半年的約會飯錢🤡」",
      },
    ],
    breakup_refuse: [
      {
        badge: "🤡 慘遭分手・重回木柵單身狗",
        headline: "分手快樂！戀愛學分直接被死當！",
        roastBody: `因為你不服從 ${partnerName} 的要求，這段感情正式原地爆炸！以後文山區連下三十天暴雨，沒有人幫你撐傘，只剩麥側的孤單身影陪你當小丑！`,
        savageQuote: "「原本以為保住了 AP，結果把另一半也一起省掉了🤡」",
      },
    ],
    breakup_zhinan: [
      {
        badge: "🤡 呂洞賓精準打擊・魔咒生效",
        headline: "誰叫你親密度不夠還敢去指南宮！",
        roastBody: `政大傳說從不騙人！你跟 ${partnerName} 下山後當場翻臉分手，呂洞賓在山頂微笑看著你戴上這頂閃亮亮的小丑帽！`,
        savageQuote: "「不信政大都市傳說的下場，就是獨自領一張小丑證🤡」",
      },
    ],
    breakup_cheat: [
      {
        badge: "🤡 交流版頭條・全校公開處刑",
        headline: "想當海王結果變全政大最大隻的小丑！",
        roastBody: `你受不了 ${partnerName} 而選擇直接出軌，結果三小時內截圖就洗版政大交流版與 Dcard！人財兩空、GPA 暴跌還全校社死，年度政大小丑王非你莫屬！`,
        savageQuote: "「GTA 主角有通緝星數，你在政大只有交流版炎上點讚數🤡」",
      },
    ],
  };

  const list = pools[reason];
  const picked = list[Math.floor(Math.random() * list.length)];
  return { reason, ...picked };
}
