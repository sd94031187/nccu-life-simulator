import { PlayerProfile, SemesterAction } from "@/types/game";

/**
 * 依據玩家的學院、科系（與雙主修科系）動態產生「專屬客製化行動卡牌」
 * - 大一上起開放：唸書衝學分、跑社團交朋友、打工賺生活費、貓空放空補血
 * - 大二上（第 3 學期）起開放：申請海外交換（交換必延畢 +2 學期）
 * - 大三上（第 5 學期）起開放：各系專屬實習（如金融/財管挑戰摩根大通、新聞系進電視台）與深造/國考（如法律系衝刺國考）
 */
export function getActionsForProfile(profile: PlayerProfile): SemesterAction[] {
  const dept = profile.department;
  const collegeId = profile.college.id;
  const hasLawDegree =
    dept === "法律學系" || profile.doubleMajor?.department === "法律學系";

  // 1. 客製化「唸書衝學分」行動（大一即可執行）
  let studyAction: SemesterAction = {
    id: "course-grind",
    name: "認真唸書衝學分",
    subtitle: "達賢湖畔讀書＋加簽硬課",
    icon: "📖",
    apCost: 1,
    minSemester: 1,
    description:
      "把心力投入必修與專業課，大幅拉升學業 GPA（想在大一下以後拚雙主修就靠它！），但相當燒肝與心神。",
    delta: { gpa: 0.28, liver: -14, san: -9, social: 2 },
    accent: "navy",
    flavorTexts: [
      "你在達賢圖書館湖景席從開館坐到閉館，筆記精緻到同學想出錢影印。",
      "雖然這堂必修期末考號稱「大刀開剁」，但你靠著考古題與意志力穩穩拿下 A+。",
      "教授點名時記住了你，還稱讚你這學期的期末報告邏輯超扎實。",
    ],
  };

  if (dept === "法律學系") {
    studyAction = {
      ...studyAction,
      name: "法律系館啃六法",
      subtitle: "全新法學院新館狂讀民刑憲",
      isDepartmentSpecial: true,
      flavorTexts: [
        "你在嶄新的政大法律系館閱覽室連續讀完三個判例評析，覺得民法體系突然融會貫通！",
        "全新法律系館的冷氣跟採光實在太棒了，你不小心一坐就是十小時，GPA 穩穩衝高。",
        "拿著滿滿螢光筆畫記的小六法走過法律系館中庭，同學紛紛露出敬畏的眼神。",
      ],
    };
  } else if (dept === "金融學系" || dept === "財務管理學系") {
    studyAction = {
      ...studyAction,
      name: "商館刷財報模型",
      subtitle: "財管、投資學與 Excel 估值特訓",
      isDepartmentSpecial: true,
      flavorTexts: [
        "你在商院電腦教室把 DCF 估值模型跑得爐火純青，連財管大刀教授都點頭稱讚！",
        "每天盯著彭博終端機與投資學原文書，雖然眼眶泛黑，但 GPA 強勢突破天花板。",
      ],
    };
  } else if (dept === "新聞學系") {
    studyAction = {
      ...studyAction,
      name: "新聞採寫實戰特訓",
      subtitle: "大學報截稿＋深度專題查證",
      isDepartmentSpecial: true,
      flavorTexts: [
        "你的《大學報》深度專題報導登上頭版，指導老師大讚你的新聞敏感度與查證功力！",
        "為了趕採訪稿在傳院熬到深夜，寫出的獨家角度讓全班拍案叫絕。",
      ],
    };
  } else if (collegeId === "informatics") {
    studyAction = {
      ...studyAction,
      name: "大仁樓寫扣刷題",
      subtitle: "演算法、專題除錯與開源專案",
      isDepartmentSpecial: true,
      flavorTexts: [
        "在大仁樓跟演算法死磕六小時，終於把最後一個記憶體漏洞修掉，滿分過關！",
        "你寫的期末專案不只跑出全班最快效能，還獲得教授邀請加入實驗室。",
      ],
    };
  }

  // 2. 客製化「實習行動」（大三上第 5 學期才開放！）
  let internAction: SemesterAction = {
    id: "apply-internship",
    name: "投實習刷履歷",
    subtitle: "改履歷、英文面試、奔赴信義區",
    icon: "💼",
    apCost: 1,
    minSemester: 5,
    unlockLabel: "大三上開放",
    description:
      "大三起開啟職場實戰！錄取實習能大幅增加荷包與業界人脈，但通勤與加班相當消耗肝指數。",
    delta: { money: 5500, social: 11, gpa: -0.08, liver: -16, san: -7 },
    accent: "gold",
    flavorTexts: [
      "你搭著綠 1 一路搖到信義區面試，憑著政大招牌與流暢簡報順利拿下實習錄取通知！",
      "主管誇讚你做事有條理，還介紹了同為政大校友的部門前輩給你認識。",
    ],
  };

  if (dept === "金融學系" || dept === "財務管理學系") {
    internAction = {
      ...internAction,
      name: "挑戰摩根大通實習",
      subtitle: "投遞 J.P. Morgan / 外商投行菁英計畫",
      icon: "🏦",
      isDepartmentSpecial: true,
      description:
        "金融與財管系夢幻聖杯！挑戰摩根大通（J.P. Morgan）等頂級外商投行實習，薪資與人脈回報極高，但壓力爆表。",
      delta: { money: 9200, social: 14, gpa: -0.1, liver: -20, san: -11 },
      flavorTexts: [
        "熬過五輪全英文個案與技術面試，你竟然真的拿到摩根大通（J.P. Morgan）暑期實習錄取通知！商院群組瞬間轟動！",
        "穿著合身西裝踏進信義區摩根大通辦公室，看著窗外 101 做併購簡報，帳戶入帳金額直接讓你財務自由！",
        "雖然在摩根大通實習天天跟著分析師加班改模型快燃燒殆盡，但這行履歷已經讓你直接預定人生勝利組。",
      ],
    };
  } else if (dept === "會計學系") {
    internAction = {
      ...internAction,
      name: "進軍四大事務所實習",
      subtitle: "勤業・資誠・安永・安侯忙季實戰",
      icon: "📊",
      isDepartmentSpecial: true,
      delta: { money: 7200, social: 10, gpa: -0.06, liver: -18, san: -9 },
      flavorTexts: [
        "你順利進入四大會計師事務所查帳實習，把底稿跟函證處理得滴水不漏，直接拿下預聘門票！",
        "忙季加班到深夜搭計程車回木柵報公帳，雖然肝在哭泣，但荷包與實戰力同步暴漲。",
      ],
    };
  } else if (dept === "新聞學系") {
    internAction = {
      ...internAction,
      name: "進入電視台實習",
      subtitle: "跟著主播台與採訪車跑線實戰",
      icon: "📺",
      isDepartmentSpecial: true,
      description:
        "新聞學系專屬實戰！踏入主流電視台新聞部，體驗跟車採訪、即時寫稿與進棚連線的熱血節奏。",
      delta: { money: 4600, social: 16, gpa: -0.08, liver: -17, san: -6 },
      flavorTexts: [
        "你正式進入電視台新聞部實習！第一週就跟著特派記者衝現場連線，螢幕右下角打出你的實習記者署名超有成就感！",
        "在電視台副控室見證晚間新聞 Live 播報的緊繃節奏，學長姐還大方傳授了超多獨家採訪人脈。",
        "雖然趕晚間七點新聞截稿差點忘記吃飯，但看到自己的專題在電視台播出，一切辛苦都值了！",
      ],
    };
  } else if (dept === "廣告學系") {
    internAction = {
      ...internAction,
      name: "挑戰 4A 廣告代理商",
      subtitle: "奧美・電通比稿提案與創意發想",
      icon: "🎨",
      isDepartmentSpecial: true,
      delta: { money: 5200, social: 15, gpa: -0.08, liver: -17, san: -5 },
      flavorTexts: [
        "你在 4A 廣告代理商提案會議中丟出的神級標語居然被大客戶秒選，全場起立鼓掌！",
        "雖然改到第十二版腳本快眼神死，但作品集瞬間多了三個超亮眼的商業案例。",
      ],
    };
  } else if (dept === "廣播電視學系" || dept === "傳播學院大一大二不分系") {
    internAction = {
      ...internAction,
      name: "進入電視台與劇組實習",
      subtitle: "節目錄影、影視製作與後製現場",
      icon: "🎬",
      isDepartmentSpecial: true,
      delta: { money: 4800, social: 15, gpa: -0.08, liver: -17, san: -5 },
      flavorTexts: [
        "你進入電視台棚內參與大型綜藝與戲劇製作，不只認識超多業界導演，還學會一手剪輯絕活！",
        "跟著劇組出外景拍片曬黑一圈，但看著片尾工作人員名單出現自己名字，成就感直接爆棚！",
      ],
    };
  } else if (dept === "法律學系") {
    internAction = {
      ...internAction,
      name: "頂尖律所實習見習",
      subtitle: "大型商務律所研究判決與撰寫書狀",
      icon: "⚖️",
      isDepartmentSpecial: true,
      delta: { money: 6500, social: 11, gpa: 0.04, liver: -16, san: -9 },
      flavorTexts: [
        "你在台北頂尖大型法律事務所跟隨合夥律師處理跨國併購案，寫出的法律意見書大獲肯定！",
        "實習期間把商事法實務摸得一清二楚，不只賺進優渥津貼，對未來執業更有方向。",
      ],
    };
  } else if (dept === "地政學系") {
    internAction = {
      ...internAction,
      name: "商仲與不動產估價實習",
      subtitle: "戴德梁行・高力國際與都更實務",
      icon: "🏙️",
      isDepartmentSpecial: true,
      delta: { money: 6800, social: 13, gpa: -0.05, liver: -14, san: -6 },
      flavorTexts: [
        "你進入外商不動產顧問公司實習，跟著前輩勘察信義區商辦與重劃區，政大地政校友網超給力！",
        "完成一份精準的土地開發評估報告，主管當場問你畢業後願不願意直接轉正。",
      ],
    };
  } else if (collegeId === "informatics") {
    internAction = {
      ...internAction,
      name: "科技業軟體工程師實習",
      subtitle: "外商科技公司與 AI 新創高薪寫扣",
      icon: "💻",
      isDepartmentSpecial: true,
      delta: { money: 9500, social: 9, gpa: -0.06, liver: -18, san: -8 },
      flavorTexts: [
        "順利通過白板題面試進入一線科技公司實習！時薪高到回政大麥側點餐完全不用看價錢。",
        "你開發的新功能正式上線服務數萬名用戶，履歷瞬間鍍上一層耀眼金光！",
      ],
    };
  } else if (collegeId === "flc") {
    internAction = {
      ...internAction,
      name: "跨國外商與口譯實習",
      subtitle: "外商公關、駐台機構與商務翻譯",
      icon: "🌐",
      isDepartmentSpecial: true,
      delta: { money: 6000, social: 14, gpa: -0.04, liver: -14, san: -5 },
      flavorTexts: [
        "憑著外語學院磨練出的超強口說實力，你成功進入跨國外商與國際展會擔任口譯實習生！",
        "流利切換雙語接待海外高層，連外籍主管都驚豔於政大外語學院的專業度。",
      ],
    };
  } else if (collegeId === "css") {
    internAction = {
      ...internAction,
      name: "國會辦公室與智庫實習",
      subtitle: "政策研究、經濟分析與媒體公關",
      icon: "🏛️",
      isDepartmentSpecial: true,
      delta: { money: 4800, social: 15, gpa: 0.02, liver: -14, san: -7 },
      flavorTexts: [
        "你進入立法院國會辦公室與知名研究智庫實習，近距離見證政策法案誕生，人脈視野大爆發！",
        "撰寫的總體經濟與社會政策分析獲採納引用，感覺自己離改變世界又近了一步。",
      ],
    };
  } else if (collegeId === "science") {
    internAction = {
      ...internAction,
      name:
        dept === "心理學系"
          ? "使用者研究與心理實習"
          : "中研院與資料科學實習",
      subtitle:
        dept === "心理學系"
          ? "UX 研究員、諮商機構與人資測評"
          : "量化模型、演算法與頂尖研究團隊",
      icon: "🔬",
      isDepartmentSpecial: true,
      delta: { money: 6400, social: 10, gpa: 0.06, liver: -14, san: -6 },
      flavorTexts: [
        "理學院扎實的數理與實驗訓練在業界超級搶手！你順利拿下研究實習機會，收穫滿滿！",
        "用嚴謹的數據分析幫團隊找出關鍵盲點，讓跨部門主管對政大理學院刮目相看。",
      ],
    };
  }

  // 3. 客製化「準備研究所 / 衝刺國考」（大三上第 5 學期才開放！）
  const gradOrExamAction: SemesterAction = hasLawDegree
    ? {
        id: "grad-school-prep",
        name: "衝刺國考（司律一二試）",
        subtitle: "法律系館閉關・狂刷爭點與解題書",
        icon: "⚖️",
        apCost: 1,
        minSemester: 5,
        unlockLabel: "大三上開放",
        isDepartmentSpecial: true,
        description:
          "法律人必經的修羅場！在全新法律系館閱覽室與補習班函授之間全力衝刺律師司法官國考，GPA 與實力暴升但極耗肝與精神！",
        delta: { gpa: 0.32, liver: -18, san: -15, money: -2600, social: -5 },
        accent: "burgundy",
        flavorTexts: [
          "你在全新啟用的政大法律系館自習室從早讀到晚，把債法各論與刑事訴訟法爭點背得滾瓜爛熟！",
          "模擬考成績衝進全國前 5%！雖然為了買函授跟解題書荷包大失血，但上榜司律指日可待！",
          "每天寫完三題國考申論手腕都在發抖，但看著越來越厚的法條筆記，內心充滿踏實感。",
        ],
      }
    : {
        id: "grad-school-prep",
        name: "準備研究所",
        subtitle: "推甄書審、刷原文書、找教授談研究",
        icon: "🎓",
        apCost: 1,
        minSemester: 5,
        unlockLabel: "大三上開放",
        description:
          "大三起衝刺海內外研究所！找指導教授寫推薦信、準備推甄或筆試，大幅拉高 GPA 與學術實力。",
        delta: { gpa: 0.3, liver: -15, san: -12, money: -2200, social: -3 },
        accent: "navy",
        flavorTexts: [
          "你在達賢與總圖地下室連續啃完三本原文經典，研究計畫寫得滴水不漏！",
          "鼓起勇氣約談系上大老討論推甄方向，教授爽快答應幫你寫一封超強推薦信。",
          "報名了研究所衝刺與英文檢定課程，荷包雖小失血，但上榜實力大幅躍升。",
        ],
      };

  // 4. 大二上（第 3 學期）起開放：申請海外交換（必延畢！）
  const exchangeAction: SemesterAction = {
    id: "study-exchange",
    name: "申請海外交換",
    subtitle: "飛往歐美日韓名校・注意：交換必延畢！",
    icon: "✈️",
    apCost: 1,
    minSemester: 3,
    unlockLabel: "大二上開放",
    causesDelaySemesters: 2,
    oncePerLife: true,
    description:
      "政大最令人稱羨的姊妹校交換計畫！出國開拓國際視野、大幅恢復精神狀態並拓展人脈，但學分抵免與出國一學年必然會延畢（總學期 +2，進入大五）！",
    delta: { san: 18, social: 18, gpa: 0.14, money: -6500, liver: 6 },
    accent: "purple",
    flavorTexts: [
      "收到國際處錄取早稻田／歐洲名校交換通知那刻，你在行政大樓前直接尖叫！雖然確定要延畢到大五，但這趟看世界的旅程絕對值回票價！",
      "背起行囊飛往海外姊妹校展開交換生活！認識來自十個國家的好友，精神狀態與國際視野同步滿格（荷包與畢業時間稍微往後延了一點）。",
    ],
  };

  // 5. 基礎通用行動（大一上起皆可執行）
  const clubAction: SemesterAction = {
    id: "club-life",
    name: "跑社團交朋友",
    subtitle: "四維堂之夜排練＋羅馬廣場熱血社交",
    icon: "🎭",
    apCost: 1,
    minSemester: 1,
    description:
      "投入社團成發、文化盃與之夜籌備，社交人脈與精神狀態同步上升，但排練慶功會微耗體力與荷包。",
    delta: { social: 16, san: 9, liver: -10, money: -1200, gpa: -0.05 },
    accent: "burgundy",
    flavorTexts: [
      "半夜在四維堂排練完大家一起衝麥側宵夜，你默默在通訊錄多存了十幾個未來戰友。",
      "社團成果發表大獲好評！限動被轉發到手機發燙，感覺自己真正融入了政大。",
      "雖然排戲排到隔天差點錯過早九，但看著滿場掌聲，精神狀態瞬間回補一截。",
    ],
  };

  // 5.5 戀愛學分動態行動卡牌（依單身／曖昧／穩定交往狀態切換）
  const loveStatus = profile.love?.status ?? "single";
  const partnerName = profile.love?.partner?.name ?? "心儀對象";

  const loveAction: SemesterAction =
    loveStatus === "dating"
      ? {
          id: "love-credit",
          name: "修戀愛學分：校園約會",
          subtitle: `與 ${partnerName} 逛醉夢溪＆達賢（親密度≥70修滿）`,
          icon: "🌹",
          apCost: 1,
          minSemester: 1,
          description:
            "與另一半約會加溫！大幅提升親密度與精神狀態，花一點約會基金；穩定交往且親密度達 70 以上即正式修滿「政大戀愛學分」！",
          delta: { san: 16, social: 6, money: -1200, gpa: -0.02 },
          accent: "rose",
          flavorTexts: [
            `你和 ${partnerName} 牽手沿著景美溪河堤散步看夕陽，覺得連木柵潮濕的空氣都變甜了！`,
            `兩個人在達賢圖書館並肩讀完書後去指南路吃熱騰騰的拉麵，感情急速升溫！`,
            `週末一起搭貓纜上貓空喝茶看台北夜景，彼此的默契又更近了一步！`,
          ],
        }
      : loveStatus === "crush"
        ? {
            id: "love-credit",
            name: "修戀愛學分：河堤告白",
            subtitle: `向 ${partnerName} 告白衝脫單（社交與親密度越高越穩）`,
            icon: "💌",
            apCost: 1,
            minSemester: 1,
            description:
              "在景美溪河堤或醉夢溪畔向曖昧對象勇敢告白！成功將正式脫單進入「穩定交往中」；若失敗會直接收到好人卡、結束曖昧重回單身！",
            delta: { san: 8, social: 8, money: -500 },
            accent: "rose",
            flavorTexts: [
              `夕陽映照在醉夢溪畔，你鼓起勇氣向 ${partnerName} 說出藏在心底已久的心意……`,
            ],
          }
        : {
            id: "love-credit",
            name: "修戀愛學分：校園邂逅",
            subtitle: "跨院聯誼、達賢共讀（社交越高越容易心動脫單）",
            icon: "💕",
            apCost: 1,
            minSemester: 1,
            description:
              "主動出擊修「政大戀愛學分」！社交人脈越高，越容易在達賢、四維堂或指南路咖啡廳邂逅心儀的政大同學開啟曖昧！",
            delta: { social: 10, san: 6, money: -450 },
            accent: "rose",
            flavorTexts: [
              "你精心打扮參加跨院聯誼與達賢讀書聚會，期待文山區的雨季能遇見一起撐傘的人。",
            ],
          };

  const partTimeAction: SemesterAction = {
    id: "part-time-job",
    name: "打工賺生活費",
    subtitle: "指南路咖啡廳、家教與系辦工讀",
    icon: "☕",
    apCost: 1,
    minSemester: 1,
    description:
      "接家教、當教學助教或在校門口咖啡廳排班，快速補滿荷包深度，為未來交換或生活費存糧。",
    delta: { money: 6400, liver: -11, san: -4, social: 4, gpa: -0.03 },
    accent: "emerald",
    flavorTexts: [
      "在指南路咖啡廳拉花練出心得，老闆不只準時發薪，打烊前還送了你兩個肉桂捲。",
      "接了文山區高中生家教，時薪漂亮又離學校近，荷包瞬間有了滿滿安全感。",
      "當了一整個學期的課程助教，一邊批改作業一邊複習觀念，順利賺進生活費。",
    ],
  };

  const healAction: SemesterAction = {
    id: "heal-and-chill",
    name: "貓空放空補血",
    subtitle: "達賢補眠＋上貓空喝茶擼校貓",
    icon: "🍵",
    apCost: 1,
    minSemester: 1,
    description:
      "暫時把死線拋到腦後！好好睡飽、逛醉夢溪步道與擼校貓，緊急搶救肝指數與精神狀態。",
    delta: { liver: 24, san: 22, money: -600 },
    accent: "slate",
    flavorTexts: [
      "搭纜車上貓空喝了一壺鐵觀音配台北夜景，原本逼近極限的靈魂終於重新歸位。",
      "難得沒設鬧鐘睡滿十小時，下午沿著醉夢溪散步順便擼了三隻校貓，身心煥然一新！",
      "在指南路吃了一頓超豪華早午餐再回宿舍補眠，肝臟發出了感動的歡呼聲。",
    ],
  };

  return [
    studyAction,
    clubAction,
    loveAction,
    partTimeAction,
    exchangeAction,
    internAction,
    gradOrExamAction,
    healAction,
  ];
}
