import { GameEvent } from "@/types/game";

/**
 * 26 個充滿政大在地靈魂的隨機事件資料集（v2.0 擴充版）
 * 包含：遇到傳教士、輝哥又不準時開車、踩到噴水磁磚、期中期末吃到系上大八卦、
 * 全新法律系館朝聖、山上公車、達賢搶位、雷隊友等政大人必經歷練！
 */
export const NCCU_EVENTS: GameEvent[] = [
  // === 戀愛學分專屬事件 1：達賢借充電線心動邂逅 ===
  {
    id: "evt-daxian-charger-romance",
    title: "達賢湖畔的借充電線心動瞬間",
    location: "達賢圖書館・四樓落地窗自習區",
    category: "戀愛學分",
    mood: "warm",
    semesterRange: [1, 12],
    narrative:
      "期中前夕你在達賢圖書館趕報告，筆電電量卻突然掉到只剩 4%，偏偏今天忘記帶充電器！正當你焦急翻書包時，隔壁座位那位氣質出眾的政大同學輕聲笑著遞過一條 Type-C 充電線：「我剛好充飽了，先借你用吧！」",
    customPlaceholder: "例如：還線時主動約對方去指南路喝杯手搖飲感謝…",
    choices: [
      {
        id: "daxian-love-spark",
        label: "道謝並約好閉館後請對方喝指南路珍奶，順勢交換聯絡方式！",
        sublabel: "這就是日系輕小說開頭的心動劇本！",
        tag: "戀愛學分衝刺",
        delta: { san: 14, social: 12, money: -130 },
        outcomeText:
          "你們從各自修的大刀教授聊到木柵發霉的衣櫃，一路聊得欲罷不能！彼此交換聯絡方式時，你的心跳比趕早八跑上好漢坡還快！",
        loveEffect: "spark",
      },
      {
        id: "daxian-love-study",
        label: "大方分享自己的重點筆記作為回禮，約好這週一起在達賢並肩讀書",
        sublabel: "學業與戀愛學分我全都要修滿！",
        tag: "學霸浪漫",
        delta: { gpa: 0.16, san: 10, social: 10 },
        outcomeText:
          "一起在達賢落地窗前埋頭讀書的氛圍超有安全感！對方還誇你的筆記寫得比教科書清楚，兩人的距離悄悄拉近一大步。",
        loveEffect: "boost",
      },
      {
        id: "daxian-love-shy",
        label: "害羞小聲說聲謝謝就低頭狂趕報告，錯過進一步搭話的機會",
        sublabel: "報告死線在前，兒女私情先放旁邊……",
        tag: "專心課業",
        delta: { gpa: 0.18, san: 4 },
        outcomeText:
          "雖然平安在死線前交出報告，但閉館走出達賢時，你忍不住回頭望了一眼那個空座位，心裡湧上一股淡淡的青春遺憾。",
      },
    ],
  },

  // === 戀愛學分專屬事件 2：大雨羅馬廣場共撐一把傘 ===
  {
    id: "evt-rainy-umbrella-romance",
    title: "文山暴雨・羅馬廣場的共傘邀請",
    location: "羅馬廣場・風雨走廊盡頭",
    category: "戀愛學分",
    mood: "rain",
    semesterRange: [1, 12],
    narrative:
      "下午五點下課鐘響，木柵天空瞬間降下傾盆大雨。你站在羅馬廣場屋簷下發愁，身旁那位眼熟的同學看著手裡的大雨傘微微臉紅，輕輕轉過頭問你：「你也要往校門口或政大二街走嗎？要不要一起撐？」",
    customPlaceholder: "例如：主動接過傘柄並順路約去吃一碗熱呼呼的拉麵…",
    choices: [
      {
        id: "umb-love-walk",
        label: "微笑點頭答應！並肩走過醉夢溪畔順便一起吃頓熱騰騰晚餐",
        sublabel: "木柵一年下兩百天雨，原來都是為了此刻！",
        tag: "雨天心動",
        delta: { san: 16, social: 12, money: -260 },
        outcomeText:
          "雨聲隔絕了整座校園的喧囂，傘下的距離近到能聽見彼此笑聲。這場大雨成了你們關係急速升溫的浪漫起點！",
        loveEffect: "spark",
      },
      {
        id: "umb-love-gentleman",
        label: "貼心把傘偏向對方那一側，送對方平安走到公車站再回宿",
        sublabel: "肩膀淋濕一半沒關係，溫柔滿分最重要！",
        tag: "溫柔體貼",
        delta: { san: 14, social: 10 },
        outcomeText:
          "對方發現你半邊肩膀都濕了，感動得連忙遞上衛生紙，還約好改天一定換他請你喝熱可可！親密度瞬間暴漲！",
        loveEffect: "boost",
      },
      {
        id: "umb-love-wait",
        label: "笑說不想麻煩對方，決定自己留在廣場等雨勢轉小",
        sublabel: "獨立自主的木柵孤狼！",
        tag: "淡定婉拒",
        delta: { san: 4, liver: 2 },
        outcomeText:
          "你在屋簷下聽著雨聲放空了二十分鐘，心情平靜得像在拍文藝片，只是好像不小心把戀愛學分退選了。",
      },
    ],
  },

  // === 戀愛學分專屬事件 3：景美溪河堤夏夜散步 ===
  {
    id: "evt-riverside-confession",
    title: "景美溪河堤的夏夜微風與心動",
    location: "道南橋下・景美溪河堤步道",
    category: "戀愛學分",
    mood: "night",
    semesterRange: [2, 12],
    narrative:
      "考完一場大考的夏夜，河堤吹來難得涼爽的晚風，道南橋的燈光倒映在景美溪水面上閃閃發光。身旁的他／她遞來一罐超商冰飲，輕聲問你：「欸，如果大學四年只能留住一個回憶，你最想記住什麼？」",
    customPlaceholder: "例如：直球回答「想記住現在跟你一起吹風的這刻」…",
    choices: [
      {
        id: "river-love-straight",
        label: "直球對決！「最想記住的，就是現在跟你一起在河堤吹風的這刻。」",
        sublabel: "政大人修戀愛學分，從不拐彎抹角！",
        tag: "直球告白",
        delta: { san: 18, social: 14 },
        outcomeText:
          "對方瞬間紅透耳根、愣了兩秒後露出超燦爛的笑容！微風、河水與心跳聲交織成政大最美的一頁輕小說！",
        loveEffect: "boost",
      },
      {
        id: "river-love-music",
        label: "分對方一邊耳機，靜靜聽著張雨生與蘇打綠的歌看夜空",
        sublabel: "不說破的溫柔默契，比千言萬語更動人",
        tag: "文青浪漫",
        delta: { san: 16, social: 10 },
        outcomeText:
          "兩人肩並肩坐在河堤草坡上聽完整張專輯，彼此的心靠得無比貼近，彷彿所有課業與未來焦慮都暫時消失了。",
        loveEffect: "boost",
      },
      {
        id: "river-love-funny",
        label: "幽默大笑回答：「當然是記住輝哥不準時開車跟踩噴水磁磚啊！」",
        sublabel: "用政大在地梗把氣氛拉滿！",
        tag: "幽默破冰",
        delta: { san: 12, social: 12 },
        outcomeText:
          "對方被你逗得笑到差點嗆到飲料，兩人一路互相吐槽木柵生活走回校門口，感情在歡笑中自然升溫！",
        loveEffect: "spark",
      },
    ],
  },

  // === 戀愛學分專屬事件 4：期中考週情侶遠距修羅場 ===
  {
    id: "evt-midterm-couple-test",
    title: "期中修羅場・課業與戀愛學分的拉鋸",
    location: "達賢圖書館 / 指南路宵夜攤",
    category: "戀愛學分",
    mood: "panic",
    semesterRange: [3, 12],
    narrative:
      "期中考週進入白熱化！你明天有兩科超硬必修要考，手機卻傳來重要的人（心儀對象或另一半）有點低落的訊息：「我今天報告被教授電慘了，好想找你出來散步吃碗甜湯喔……」",
    customPlaceholder: "例如：立刻買一碗熱紅豆湯送到對方宿舍樓下抱一下再回來唸書…",
    choices: [
      {
        id: "couple-test-deliver",
        label: "抽出半小時買熱甜湯去陪對方散步打氣，再一起回達賢拚到閉館！",
        sublabel: "真正的時間管理大師，愛情與 GPA 我都要守住！",
        tag: "滿分神隊友",
        delta: { san: 12, gpa: 0.12, money: -180, liver: -6 },
        outcomeText:
          "看見你提著熱騰騰甜湯出現的那刻，對方眼睛瞬間亮了起來！互相打氣後你們一起在達賢高效衝刺，感情與成績雙雙過關！",
        loveEffect: "boost",
      },
      {
        id: "couple-test-all-in-love",
        label: "暫時把課本收起來，專心陪對方逛醉夢溪聊天聊到心情轉晴",
        sublabel: "分數可以再補，重要的人難過時不能缺席！",
        tag: "戀愛至上",
        delta: { san: 16, social: 10, gpa: -0.1, money: -220 },
        outcomeText:
          "你溫柔聽完對方所有的委屈，把對方的壞心情徹底清空！雖然隔天考試多猜了兩題，但你們之間的羈絆變得無堅不摧。",
        loveEffect: "boost",
      },
      {
        id: "couple-test-study-only",
        label: "理性回覆「考完試再補給你大餐」，繼續關機閉關狂刷考古題",
        sublabel: "先守住雙主修與 GPA 門檻再說！",
        tag: "學業優先",
        delta: { gpa: 0.22, san: -6 },
        outcomeText:
          "你的期中考拿了漂亮高分，但考完打開手機時對方回得有點冷淡，看來這週得好好花心思哄回來才行。",
        loveEffect: "distance_test",
      },
    ],
  },

  // === 新增 1：遇到傳教士 ===
  {
    id: "evt-campus-missionary",
    title: "校門口突遇熱情傳教士",
    location: "政大校門口・麥側轉角",
    category: "木柵奇譚",
    mood: "chaos",
    semesterRange: [1, 12],
    narrative:
      "剛下課正趕著去吃午餐，兩個笑容燦爛到幾乎會發光的身影瞬間從麥側騎樓精準攔截你的路線：「同學你好！請問你有兩分鐘聽我們分享關於宇宙真理與心靈平靜的福音嗎？順便留個聯絡方式喔！」",
    customPlaceholder: "例如：假裝聽不懂中文飆一串外語、或反過來跟他傳教政大選課攻略…",
    choices: [
      {
        id: "miss-escape",
        label: "立刻舉起手機假裝接電話：「對不起教授我馬上到！」極速脫身",
        sublabel: "政大人大一上必學的究極閃避術",
        tag: "光速閃避",
        delta: { san: 6 },
        outcomeText:
          "你演得比傳院大戲還逼真，三秒內絲滑繞過包圍圈直奔政大二街！順利保住了寶貴的午休時間與精神狀態。",
      },
      {
        id: "miss-chat",
        label: "一時心軟停下來聊了半小時，還順便練習英文口說",
        sublabel: "免費練外語順便聽聽不同觀點好像也不虧？",
        tag: "佛系交流",
        delta: { social: 10, gpa: 0.06, san: -10 },
        outcomeText:
          "你意外跟對方從聖經聊到木柵為什麼天天都在下雨，英文口說流暢度小幅上升，代價是下午第一堂課差點遲到、心累了一陣！",
      },
      {
        id: "miss-counter",
        label: "深吸一口氣反客為主，跟他大聊你這學期最硬的必修跟期中焦慮",
        sublabel: "既然要聊心靈，那換我來倒苦水！",
        tag: "反向輸出",
        delta: { san: 14, social: 6 },
        outcomeText:
          "聽完你滔滔不絕抱怨早八爬坡、水岸電梯與雷隊友後，對方露出了同情的眼神拍拍你的肩：「同學你辛苦了，祝你期末歐趴！」你的壓力莫名全釋放了！",
      },
    ],
  },

  // === 新增 2：輝哥又不準時開車 ===
  {
    id: "evt-brother-hui-bus",
    title: "輝哥又不準時開車了！",
    location: "行政大樓前・校園接駁車亭",
    category: "木柵奇譚",
    mood: "panic",
    semesterRange: [1, 12],
    narrative:
      "距離山上百年樓的必修點名只剩 9 分鐘，表定發車時間已經過了 6 分鐘，傳說中的校車司機「輝哥」依然悠閒地在車旁跟警衛大哥聊天喝茶，完全沒有要關門開車的跡象！候車亭的同學們紛紛露出絕望的眼神……",
    customPlaceholder: "例如：禮貌喊一聲「輝哥我們要遲到了救命」、或直接認命徒步爬山…",
    choices: [
      {
        id: "hui-wait-drift",
        label: "咬牙繼續等！相信輝哥發車後的後山拓海飄移能追回時間",
        sublabel: "只要輝哥踩下油門，沒有追不回來的早八",
        tag: "相信輝哥",
        delta: { gpa: 0.1, san: -6, liver: 4 },
        outcomeText:
          "三分鐘後輝哥瀟灑上車，一路在政大後山髮夾彎展現行雲流水的神級過彎！雖然大家在車上緊抓扶手像坐雲霄飛車，但奇蹟般準時把你送到教室門口！",
        unlockAchievementId: "ach-hui-bus-survivor",
      },
      {
        id: "hui-walk-up",
        label: "不等了！立刻轉頭衝上好漢坡，靠雙腳掌握自己的命運",
        sublabel: "求人不如求己，順便練出政大限定鋼鐵小腿",
        tag: "自力爬山",
        delta: { san: -10, gpa: 0.12 },
        outcomeText:
          "你氣喘如牛衝上山上校區，剛剛好看到輝哥的校車從你身旁呼嘯而過！雖然滿身大汗心超累，但成功壓線進教室點到名。",
        unlockAchievementId: "ach-hui-bus-survivor",
      },
      {
        id: "hui-chat",
        label: "笑著遞上一句早安跟輝哥攀談打好關係，順便提醒快上課了",
        sublabel: "在政大混，跟輝哥變熟絕對是隱藏外掛",
        tag: "校園人脈",
        delta: { social: 12, san: 8, gpa: 0.08 },
        outcomeText:
          "輝哥被你逗樂，笑說「好啦好啦馬上開車！」，不僅立刻發車把全車安全送達山上，之後每次看到你還會特別幫你留一秒關門！",
        unlockAchievementId: "ach-hui-bus-survivor",
      },
    ],
  },

  // === 新增 3：踩到噴水磁磚 ===
  {
    id: "evt-splashing-tile",
    title: "雨天踩中政大傳說噴水磁磚",
    location: "行政大樓前廣場・風雨走廊",
    category: "木柵奇譚",
    mood: "rain",
    semesterRange: [1, 12],
    narrative:
      "木柵剛下過一場傾盆大雨，今天你特地穿上剛買的純白新球鞋配淺色長褲準備去報告。才剛走過行政大樓前廣場，右腳一落——『噗滋！！』一塊暗藏玄機的鬆動磁磚瞬間向上噴出一道精準泥水柱，直擊你的小腿與白鞋！",
    customPlaceholder: "例如：原地幫這塊地雷磁磚畫張避雷地圖發交流版、或直接衝回宿換褲子…",
    choices: [
      {
        id: "tile-accept",
        label: "深呼吸苦笑擦乾，帶著「木柵泥點限定版球鞋」硬著頭皮上台報告",
        sublabel: "沒踩過噴水磁磚，別說你唸過政大",
        tag: "政大洗禮",
        delta: { san: -10, gpa: 0.12, social: 6 },
        outcomeText:
          "上台前你順口自嘲踩到政大地雷磁磚，沒想到全班甚至教授都超有共鳴大笑起來！氣氛瞬間破冰，報告分數居然比預期還高！",
      },
      {
        id: "tile-post-map",
        label: "立刻拍照標記座標，在政大交流版發布《行政大樓噴水磁磚避雷指南》",
        sublabel: "我淋過的泥水，不能讓學弟妹再踩一次！",
        tag: "造福全校",
        delta: { social: 16, san: 10 },
        outcomeText:
          "你的避雷貼文半小時湧入上千個讚與留言，同學尊稱你為「文山區排雷英雄」，連心情都被滿滿的感謝留言療癒了！",
      },
      {
        id: "tile-buy-socks",
        label: "緊急衝去指南路買雙新襪子＋藍白拖先換上，把球鞋送洗",
        sublabel: "鞋可以髒，但腳趾泡水整天精神會直接崩潰",
        tag: "破財保心",
        delta: { money: -450, san: 12, liver: 4 },
        outcomeText:
          "換上乾爽襪子配經典藍白拖走在校園裡，反而有種在地老政大的從容霸氣，原本快炸裂的心情立刻平復！",
      },
    ],
  },

  // === 新增 4：期中期末吃到系上同學的大八卦 ===
  {
    id: "evt-department-gossip",
    title: "考前夜爆出系上世紀大八卦",
    location: "達賢圖書館討論區 / 系上匿名群組",
    category: "社團人際",
    mood: "chaos",
    semesterRange: [1, 12],
    narrative:
      "明天早上九點就是決定生死的專業必修大考，你正準備在達賢圖書館衝刺最後三章，手機突然狂震 99+ 則訊息！原來系上某位風雲人物捲入超扯三角戀外加社團帳目羅生門，當事人還在限動隔空開戰，整座達賢三樓都在低頭瘋狂吃瓜！",
    customPlaceholder: "例如：直接把懶人包整理成時間軸筆記、還是立刻開飛航模式專心讀書…",
    choices: [
      {
        id: "gossip-feast",
        label: "書明天再說！立刻加入吃瓜戰線，把三方截圖跟時間軸追到凌晨兩點",
        sublabel: "期中考每學期都有，但這種等級的八卦四年難得一見！",
        tag: "頂級吃瓜",
        delta: { social: 18, san: 15, gpa: -0.18, liver: -10 },
        outcomeText:
          "你精準掌握了所有第一手內幕，隔天考完試全班都圍過來求你講解懶人包！雖然熬夜追瓜有點傷肝、考卷也寫得有點心虛，但精神愉悅度直接突破天際！",
        unlockAchievementId: "ach-gossip-king",
      },
      {
        id: "gossip-airplane",
        label: "展現鋼鐵意志！開啟飛航模式鎖進書包，考完試再一次補完大結局",
        sublabel: "瓜不會跑，但 GPA 掉下去可是會影響雙主修的！",
        tag: "鋼鐵自律",
        delta: { gpa: 0.24, san: -6 },
        outcomeText:
          "當別人頂著黑眼圈進考場腦中全是八卦截圖時，你神清氣爽把考卷寫到全滿！考完走出教室再打開手機一次追完精選懶人包，根本雙贏！",
      },
      {
        id: "gossip-notes-trade",
        label: "跟隔壁吃瓜同學達成協議：他幫你整理八卦懶人包，你分享重點考古題",
        sublabel: "政大人的分工合作，連吃瓜都講究效率！",
        tag: "雙贏交換",
        delta: { gpa: 0.14, social: 14, san: 10, liver: -2 },
        outcomeText:
          "短短十五分鐘內你既看完了神級精華懶人包、大笑一場舒緩考前壓力，又順利複習完所有必考題型，堪稱時間管理大師！",
        unlockAchievementId: "ach-gossip-king",
      },
    ],
  },

  // === 新增 5：全新法律系館朝聖與迷路記 ===
  {
    id: "evt-new-law-building",
    title: "全新政大法律系館朝聖記",
    location: "政大法學院新館（法律系館）",
    category: "校園日常",
    mood: "warm",
    semesterRange: [1, 12],
    narrative:
      "期盼多年的全新政大法律系館終於正式啟用！挑高大廳、大面落地窗與像極了精品圖書館的閱覽空間讓全校學生爭相朝聖。你今天有堂課排在新系館裡，踏進去卻發現建築美到像百貨公司，一時竟分不清教室在哪一側！",
    customPlaceholder: "例如：先拍十張網美照再問路、或直接順路去閱覽室搶冷氣位讀書…",
    choices: [
      {
        id: "lawbldg-study",
        label: "找到教室後順便在法律系館全新閱覽室讀完一下午的書",
        sublabel: "新館的冷氣、燈光與木頭香氣根本是讀書聖地",
        tag: "新館加持",
        delta: { gpa: 0.2, san: 8 },
        outcomeText:
          "坐在全新法律系館的寬敞書桌前，連平常最催眠的原文教材都變得親切起來，讀書效率直線狂飆！",
      },
      {
        id: "lawbldg-tour",
        label: "揪朋友一起探險全新法律系館各樓層，拍一組日系輕小說風格校園照",
        sublabel: "趁現在剛啟用設施最新，一定要留念！",
        tag: "校園打卡",
        delta: { san: 14, social: 12, liver: 2 },
        outcomeText:
          "你們在新館中庭拍出的照片美到像日本名校招生海報，發上社群立刻被外校朋友狂問「這真的是政大嗎？」",
      },
      {
        id: "lawbldg-ask",
        label: "向路過抱著小六法的法律系同學問路，順便聊起雙主修法律系秘辛",
        sublabel: "打聽一下 GPA 4.2 的真實戰場有多硬",
        tag: "跨院情報",
        delta: { social: 10, gpa: 0.1, san: 5 },
        outcomeText:
          "對方不只熱心帶你走到教室門口，還分享了幾堂法律系佛心又紮實的選修課清單，收穫超豐碩！",
      },
    ],
  },

  // === 新增 6：商院電梯的神秘時空迴圈 ===
  {
    id: "evt-commerce-elevator",
    title: "商學院電梯的時空考驗",
    location: "商學院一樓電梯廳",
    category: "校園日常",
    mood: "panic",
    semesterRange: [1, 12],
    narrative:
      "下節課在商學院九樓，只剩 4 分鐘打鐘！你衝進商院一樓，卻看見兩部電梯正同時停在 11 樓紋絲不動，而前面已經排了三十個拿著星巴克與筆電的同學。",
    customPlaceholder: "例如：直接挑戰一口氣爬九層樓梯、或改走側門秘密電梯…",
    choices: [
      {
        id: "comm-stairs",
        label: "不等了！直接一口氣從一樓狂奔九樓樓梯！",
        sublabel: "只要心肺夠強，就沒有等不到的電梯",
        tag: "極限有氧",
        delta: { san: -10, gpa: 0.1 },
        outcomeText:
          "爬到九樓時你覺得靈魂離身體只剩三公分，但你比電梯早了整整兩分鐘坐進教室，成功搶到冷氣口好位！",
      },
      {
        id: "comm-wait",
        label: "淡定排隊滑手機複習待會的個案簡報，遲到兩分鐘也沒關係",
        sublabel: "商院老師都很懂商院電梯的脾氣",
        tag: "優雅從容",
        delta: { liver: 4, san: 6, gpa: 0.04 },
        outcomeText:
          "走進教室時連教授自己都剛從同一部電梯走出來，還笑著說「今天電梯特別塞齁」，你毫髮無傷過關！",
      },
      {
        id: "comm-secret",
        label: "帶旁邊快急哭的學弟妹一起繞去另一側樓梯轉搭中段電梯",
        sublabel: "老政大的校園隱藏動線大公開",
        tag: "校園老手",
        delta: { social: 12, san: 8, gpa: 0.08 },
        outcomeText:
          "成功帶著大家比原定提早抵達教室！學弟妹看你的眼神像在看校園活地圖，瞬間多了好幾位迷弟迷妹。",
      },
    ],
  },

  // === 新增 7：文化盃合唱大賽與四維堂練唱魂 ===
  {
    id: "evt-culture-cup",
    title: "文化盃合唱大賽熱血魔鬼練唱",
    location: "四維堂・中正圖書館階梯",
    category: "社團人際",
    mood: "warm",
    semesterRange: [1, 4],
    narrative:
      "政大超經典傳統「文化盃」倒數一週！全系新生晚上全都聚集在圖書館階梯與四維堂加練合聲，指揮學姊滿臉熱血地說：「今年我們一定要把冠軍獎盃抱回系辦！」但你明天上午還有小考。",
    customPlaceholder: "例如：練完唱再揪同學去指南路補宵夜讀書、或改幫忙做道具與拍照…",
    choices: [
      {
        id: "cup-sing",
        label: "全力投入練唱到最後一刻！在四維堂舞台上唱出最亮眼的青春",
        sublabel: "有些屬於大一大二的集體回憶，錯過就再也沒有了",
        tag: "熱血青春",
        delta: { social: 18, san: 14, liver: -8, gpa: -0.06 },
        outcomeText:
          "比賽當天你們的和聲響徹整座四維堂，一舉拿下前三名！全系抱在一起歡呼的那一幕成了你大學最閃亮的記憶。",
      },
      {
        id: "cup-balance",
        label: "練完正式時段就先回宿溫書，用高效率兼顧文化盃與小考",
        sublabel: "團隊要挺，小考也要守住！",
        tag: "精準平衡",
        delta: { social: 10, gpa: 0.1, liver: -4, san: 4 },
        outcomeText:
          "你既沒缺席任何一次關鍵彩排，隔天小考也穩穩拿高分，同學都佩服你的時間管理功力。",
      },
      {
        id: "cup-support",
        label: "自願擔任攝影與後勤組，幫大家買潤喉糖順便記錄幕後花絮",
        sublabel: "低耗體力又能跟全系打成一片的聰明選擇",
        tag: "後勤神隊友",
        delta: { social: 12, san: 8, money: -350, liver: 2 },
        outcomeText:
          "你剪出來的文化盃紀錄片讓全系看到眼眶泛淚，大家狂讚你根本是系上最溫暖的靈魂人物！",
      },
    ],
  },

  // === 新增 8：貓空纜車遇雷雨暫停驚魂 ===
  {
    id: "evt-maokong-storm",
    title: "貓空喝茶突遇午後大雷雨",
    location: "貓空茶坊・貓纜車站",
    category: "木柵奇譚",
    mood: "rain",
    semesterRange: [2, 12],
    narrative:
      "難得跟三五好友搭貓纜上山喝鐵觀音看夕陽，沒想到文山區雷公突然大發威，廣播響起：「因落雷因素，貓空纜車暫停營運！」外面狂風暴雨，小 10 公車排隊人龍長到看不到盡頭。",
    customPlaceholder: "例如：乾脆再續一壺茶等雨停順便玩桌遊、或跟路人併車下山…",
    choices: [
      {
        id: "mk-tea-more",
        label: "既來之則安之！再點一壺木柵鐵觀音配炸豆腐，等雨停順便看百萬夜景",
        sublabel: "難得被老天爺強制放假，就好好享受山林雨聲吧",
        tag: "隨遇而安",
        delta: { san: 18, social: 12, money: -420, liver: 6 },
        outcomeText:
          "雨停後的台北盆地出現絕美雲海與彩虹！這場意外的茶坊長談讓你們成為一輩子的摯友。",
      },
      {
        id: "mk-carpool",
        label: "果斷揪現場同樣被困的政大同學一起叫計程車下山回指南路",
        sublabel: "花點小錢買效率，順便結交新朋友",
        tag: "果斷脫困",
        delta: { money: -180, social: 10, liver: 4, san: 6 },
        outcomeText:
          "十幾分鐘就平安回到溫暖的指南路吃晚餐，還順手跟同車的別系同學交換了聯絡方式！",
      },
      {
        id: "mk-bus-line",
        label: "撐傘排小 10 接駁公車一路搖下山，把每分錢都省下來",
        sublabel: "省錢魂永不熄滅！",
        tag: "省錢戰士",
        delta: { money: 200, san: -10 },
        outcomeText:
          "雖然在山風裡排了四十分鐘才擠上公車累到懷疑人生，但順利平安下山還沒多花冤枉錢，荷包表示欣慰。",
      },
    ],
  },

  // === 原有 18 個經典政大梗事件（全面中文化精神狀態 & 支援延畢學期） ===
  {
    id: "evt-mountain-bus-full",
    title: "山上校區公車客滿危機",
    location: "行政大樓前公車站",
    category: "校園日常",
    mood: "panic",
    semesterRange: [1, 12],
    narrative:
      "早九必修還有 12 分鐘就要點名，外面正飄著文山區招牌細雨。你氣喘吁吁衝到行政大樓前，卻看見接駁公車已經塞成沙丁魚罐頭，排隊人龍從公車站一路蜿蜒到郵局門口……",
    customPlaceholder: "例如：直接攔住路過的學長機車、或開啟疾走模式爬上好漢坡…",
    choices: [
      {
        id: "bus-sprint",
        label: "燃燒小腿！直接從好漢坡衝上百年樓",
        sublabel: "只要跑得夠快，缺席就追不上我",
        tag: "體力硬扛",
        delta: { san: -12, gpa: 0.12 },
        outcomeText:
          "你頂著毛毛雨一路跨越好漢坡與大勇樓，踏進教室那刻剛剛好喊到你的名字。雖然小腿發抖、心態差點崩潰，但全勤分數守住了！",
      },
      {
        id: "bus-wait",
        label: "優雅等下一班公車，順便買杯熱美式壓壓驚",
        sublabel: "遲到十分鐘而已，教授應該還沒講到重點",
        tag: "佛系保命",
        delta: { liver: 4, san: 6, gpa: -0.1, money: -85 },
        outcomeText:
          "你暖呼呼地捧著咖啡搭上第二班車，偷偷從後門溜進教室。雖然漏掉一次點名，但今天心情意外平靜。",
      },
      {
        id: "bus-taxi",
        label: "原地揪三個同樣快遲到的同學共乘計程車",
        sublabel: "用新台幣換取時間與新朋友",
        tag: "鈔能力社交",
        delta: { money: -120, social: 9, gpa: 0.08, san: 4 },
        outcomeText:
          "四個人在計程車上邊吐槽木柵天氣邊互加好友，不只準時抵達季陶樓，還意外多了一群同修戰友！",
      },
    ],
  },
  {
    id: "evt-daxian-seat-war",
    title: "達賢圖書館搶位大戰",
    location: "達賢圖書館・湖畔閱讀區",
    category: "課業地獄",
    mood: "panic",
    semesterRange: [1, 12],
    narrative:
      "期中考週前夕，早上 8:00 整點一到，達賢圖書館閘門打開的瞬間宛如奧運百米起跑！你想搶最搶手的「湖景落地窗＋插座」神位，但眼前只剩下最後一個空位，隔壁系同學也正朝那裡快步逼近。",
    customPlaceholder: "例如：禮貌提議共用長桌、還是乾脆轉戰總圖地下室…",
    choices: [
      {
        id: "daxian-rush",
        label: "使出滑步先佔下插座神位，開啟十小時魔鬼讀書模式",
        sublabel: "對不起了同學，這學期 GPA 不能輸",
        tag: "卷王本色",
        delta: { gpa: 0.25, liver: -8, san: -10 },
        outcomeText:
          "你成功坐上黃金湖景席！看著窗外滯洪池鴨子悠閒游過，你一口氣寫完三份考古題，成績直線看漲，只是眼圈又黑了一圈。",
      },
      {
        id: "daxian-share",
        label: "笑著邀請對方一起坐對面共用插座，順便互相監督",
        sublabel: "多一個讀書夥伴，少一份孤單焦慮",
        tag: "雙贏社交",
        delta: { gpa: 0.15, social: 10, san: 6 },
        outcomeText:
          "對方竟然剛好跟你修同一堂通識！你們不只分享了重點筆記，中午還一起去政大二街吃了頓超爽快的午餐。",
      },
      {
        id: "daxian-nap",
        label: "放棄搶位，改去二樓沙發區小睡順便看漫畫紓壓",
        sublabel: "腦袋都快當機了，先充個電再說",
        tag: "養生補血",
        delta: { liver: 14, san: 14, gpa: -0.08 },
        outcomeText:
          "你在達賢柔軟的沙發上不小心睡了兩小時，醒來時窗外陽光正好，原本緊繃到快斷裂的精神線終於放鬆下來。",
      },
    ],
  },
  {
    id: "evt-bad-teammate",
    title: "小組報告遇到世紀雷隊友",
    location: "綜合院館討論室 / 通訊群組",
    category: "課業地獄",
    mood: "chaos",
    semesterRange: [1, 12],
    narrative:
      "距離期末口頭報告只剩 14 小時，雲端簡報上屬於隊友的 15 頁依然是一片純白，他在群組只留下一句：「抱歉我今天社團成發比較晚，明早看情況補喔🙏」便已讀不回。",
    customPlaceholder: "例如：把隊友的名字從封面刪掉、或直接寄信跟助教報備…",
    choices: [
      {
        id: "team-carry",
        label: "喝下兩罐能量飲，通宵把整份簡報跟講稿全部重做",
        sublabel: "為了 GPA，我選擇成為無情的單核凱瑞機器",
        tag: "爆肝凱瑞",
        delta: { gpa: 0.28, liver: -14, san: -12, social: 4 },
        outcomeText:
          "隔天上台你以完美邏輯撐完全場，教授當場給予最高評價。雖然熬夜通宵讓肝臟在哀嚎，但同組另一位認真隊友感動到請你喝了一週手搖飲。",
        unlockAchievementId: "ach-teammate-carry",
      },
      {
        id: "team-expose",
        label: "冷靜蒐集協作紀錄，寄信給教授申請組內互評切割",
        sublabel: "政大人懂契約精神，不當免費工具人",
        tag: "理性維權",
        delta: { gpa: 0.14, san: 6, social: -8 },
        outcomeText:
          "教授核對雲端版本紀錄後採納了你的評分建議，你不必幫人白打工，也保住了自己應得的分數與尊嚴。",
      },
      {
        id: "team-improv",
        label: "放生空白頁，隔天靠三寸不爛之舌現場即興發揮",
        sublabel: "只要我夠自信，空白頁就是極簡留白美學",
        tag: "膽大心細",
        delta: { social: 8, san: 6, gpa: -0.14, liver: 2 },
        outcomeText:
          "你把空白投影片硬生生講成了「留給聽眾反思的互動環節」，全班笑翻，教授苦笑給了個勉強及格的分數。",
      },
    ],
  },
  {
    id: "evt-muzha-endless-rain",
    title: "木柵連續十四天暴雨奇觀",
    location: "風雨走廊＆麥側入口",
    category: "木柵奇譚",
    mood: "rain",
    semesterRange: [1, 12],
    narrative:
      "文山區再度啟動結界，連續兩週雨下到宿舍衣櫃飄出淡淡的菌菇香。今天下午下課剛走出大仁樓，一陣狂風直接把你的摺疊傘吹開花，而你的球鞋已經徹底進水。",
    customPlaceholder: "例如：直接衝去買雙藍白拖、或去麥側吃熱湯麵等雨停…",
    choices: [
      {
        id: "rain-boots",
        label: "狠下心在指南路買高級防水靴＋抗風大傘",
        sublabel: "在政大生存，裝備永遠是最划算的投資",
        tag: "裝備升級",
        delta: { money: -1800, san: 14, liver: 6 },
        outcomeText:
          "穿上防水靴踩過水窪的那一刻，你覺得自己彷彿解鎖了木柵地區的無敵星星，心情豁然開朗！",
      },
      {
        id: "rain-noodle",
        label: "先躲進麥側點一碗熱騰騰的拉麵配燙青菜",
        sublabel: "雨不會停，但熱湯能拯救靈魂",
        tag: "美食療癒",
        delta: { money: -190, san: 10, liver: 5 },
        outcomeText:
          "滾燙的湯頭下肚，整個人都暖了起來。隔壁桌同學看你傘壞了，還大方借你一把備用愛心傘！",
      },
      {
        id: "rain-barefoot",
        label: "乾脆脫鞋淋雨走回宿舍，演一場青春日劇",
        sublabel: "這就是屬於文山區的潮濕浪漫！",
        tag: "中二熱血",
        delta: { san: -12, liver: -4, social: 6 },
        outcomeText:
          "你在醉夢溪旁淋雨狂奔的背影被路過同學拍成迷因，雖然在系版小紅一把，但隔天立刻流了兩包衛生紙的鼻水。",
      },
    ],
  },
  {
    id: "evt-course-enrollment-war",
    title: "選課系統當機與加簽長龍",
    location: "百年樓教室外走廊",
    category: "課業地獄",
    mood: "panic",
    semesterRange: [1, 11],
    narrative:
      "初選放榜慘遭滑鐵盧，你的課表空得像張白紙！傳說中又甜又涼還能學到真功夫的核通開放現場加簽，走廊外已經排了超過 80 個人，教授宣布等一下要靠「猜拳＋自我介紹」決定最後 5 個名額。",
    customPlaceholder: "例如：遞上自製政大風格個人履歷、或改去旁聽別堂神課…",
    choices: [
      {
        id: "course-pitch",
        label: "現場拿出精心準備的三句金句自介＋誠懇眼神攻勢",
        sublabel: "讓教授看見我靈魂裡對知識的渴望",
        tag: "口才魅力",
        delta: { gpa: 0.22, social: 8, san: 6 },
        outcomeText:
          "你的幽默自介逗得全班鼓掌，教授笑著直接把最後一張加簽授權碼塞進你手裡！這學期有救了！",
      },
      {
        id: "course-hardcore",
        label: "不等了！轉頭加簽隔壁號稱全校最硬的專業必修",
        sublabel: "涼課留給別人，我要用硬實力說話",
        tag: "硬核修行",
        delta: { gpa: 0.26, liver: -10, san: -10 },
        outcomeText:
          "教室裡空位超多、保證加簽，代價是每週都有 50 頁英文閱讀與突襲小考。你吞了口口水，正式踏上修羅道。",
      },
      {
        id: "course-chill",
        label: "算了這學期就修最低學分，把時間拿去生活與打工",
        sublabel: "大學不只有學分，還有荷包跟快樂",
        tag: "自由排課",
        delta: { san: 12, liver: 10, money: 1500, gpa: -0.1 },
        outcomeText:
          "難得排出週五整天空堂的夢幻課表！你多出好多時間能安排打工與休息，生活品質瞬間飆升。",
      },
    ],
  },
  {
    id: "evt-waterfront-elevator",
    title: "水岸電梯神祕排隊奇觀",
    location: "水岸電梯廣場",
    category: "校園日常",
    mood: "warm",
    semesterRange: [1, 12],
    narrative:
      "中午十二點十分的下課尖峰，水岸電梯前面排滿了準備下山覓食的人潮。此時你剛好遇見之前在社博聊得很投緣的跨系學姊，她正拿著兩張限量校園講座的免費餐盒兌換券向你揮手。",
    customPlaceholder: "例如：邀請學姊改去指南路吃冰、或幫大家按電梯按鈕…",
    choices: [
      {
        id: "elev-lecture",
        label: "欣然答應！跟學姊去聽中午的業界職人講座順便領便當",
        sublabel: "省一頓飯錢還能拓展跨院人脈，超划算！",
        tag: "人脈與省錢",
        delta: { social: 12, money: 180, gpa: 0.08, san: 5 },
        outcomeText:
          "不僅吃到超豪華雙主菜免費便當，講座後的交流時間你還拿到了講者的職涯聯絡方式，收穫滿滿！",
      },
      {
        id: "elev-walk",
        label: "提議別等電梯了，一起散步下山去政大二街探店",
        sublabel: "慢慢走比較有日系輕小說的氣氛",
        tag: "浪漫散步",
        delta: { social: 14, san: 12, money: -260 },
        outcomeText:
          "一路從山上聊到山下，你們分享了彼此對未來的迷惘與夢想，兩人感情迅速升溫，煩惱也跟著煙消雲散。",
      },
      {
        id: "elev-rush",
        label: "禮貌打招呼後趕回宿舍午休，下午還有三小時連堂課",
        sublabel: "肝指數告急，先保住下午的精神要緊",
        tag: "養肝優先",
        delta: { liver: 12, san: 6, social: 2 },
        outcomeText:
          "你精準搶到四十分鐘的黃金午睡，下午三小時連堂課全程清醒，連筆記字跡都特別工整。",
      },
    ],
  },
  {
    id: "evt-zhinan-temple-legend",
    title: "指南宮情侶分手魔咒之夜",
    location: "貓空＆指南宮千階步道",
    category: "木柵奇譚",
    mood: "night",
    semesterRange: [2, 12],
    narrative:
      "期中考剛結束的週五晚上，一群朋友突然興致勃勃提議夜衝指南宮看台北夜景、順便挑戰傳說中的千階步道。現場還有一對剛曖昧的同學猶豫著「去指南宮會不會觸發呂洞賓分手魔咒」。",
    customPlaceholder: "例如：號召大家改去政大河堤吹風、或直接帶頭挑戰夜爬…",
    choices: [
      {
        id: "temple-climb",
        label: "帶頭夜衝千階步道，在山頂對台北盆地大喊願望",
        sublabel: "青春就是要熱血一次（註：交往中將觸發指南宮情侶魔咒檢定！）",
        tag: "魔咒考驗",
        delta: { san: 16, social: 12, liver: -5 },
        outcomeText:
          "滿身大汗爬上指南宮平台，整個台北燈海在腳下閃耀！大家拍下超好看的合照，成了你大學最難忘的夜晚之一。",
        loveEffect: "zhinan_test",
      },
      {
        id: "temple-tea",
        label: "提議搭纜車直上貓空茶坊，點一桌鐵觀音配炸銀絲卷",
        sublabel: "優雅看夜景，不用拿膝蓋跟階梯對賭",
        tag: "愜意茶局",
        delta: { san: 14, social: 10, money: -450, liver: 4 },
        outcomeText:
          "茶香配微風，大家從大一聊到畢業後想去哪裡生活。那一晚你感覺所有焦慮都被貓空山風輕輕吹散了。",
      },
      {
        id: "temple-pray",
        label: "虔誠向仙公祈求 GPA 4.3 與好實習，捐點香油錢就早點回宿",
        sublabel: "拜拜求心安，早睡更實在",
        tag: "神秘玄學",
        delta: { san: 10, liver: 8, gpa: 0.1, money: -200 },
        outcomeText:
          "說也奇怪，下週原本以為會爆掉的小考居然全都是你前晚剛好看過的範圍，指南宮的靈驗程度讓你嘖嘖稱奇！",
      },
    ],
  },
  {
    id: "evt-umbrella-mystery",
    title: "麥側傘架神祕失蹤懸案",
    location: "政大側門・麥當勞斜對面",
    category: "木柵奇譚",
    mood: "rain",
    semesterRange: [1, 12],
    narrative:
      "剛考完一場耗盡腦細胞的期中考，你在麥側吃完晚餐走出店門，卻驚恐地發現傘架上你那把陪伴三年的愛傘離奇失蹤了——只剩下一把骨架歪掉的透明超商傘孤零零站在原地，外面正下著傾盆大雨。",
    customPlaceholder: "例如：原地開啟偵探推理模式、或在交流版發尋傘啟事…",
    choices: [
      {
        id: "umb-post",
        label: "在「政大交流版」發一篇幽默懸疑風格尋傘文",
        sublabel: "說不定只是有人拿錯，順便娛樂全校師生",
        tag: "交流版傳奇",
        delta: { social: 12, san: 10 },
        outcomeText:
          "你的爆笑尋傘文不到兩小時破 500 讚！隔天真的有位懊惱的學弟私訊歸還愛傘，還附贈了一杯珍珠鮮奶茶賠罪！",
      },
      {
        id: "umb-buy",
        label: "認命去隔壁便利商店再買一把新傘",
        sublabel: "這是每位政大人都必繳的「文山區雨傘稅」",
        tag: "淡定破財",
        delta: { money: -250, san: -4, liver: 2 },
        outcomeText:
          "你默默在心裡把「在政大弄丟過的傘」計數器加一，撐起新傘步入雨夜，突然覺得自己又成熟了一點。",
      },
      {
        id: "umb-share",
        label: "厚著臉皮問剛走出來、同方向回宿舍的同學能不能共撐",
        sublabel: "一場大雨，也許是一段友誼的開端",
        tag: "社交勇氣",
        delta: { social: 10, san: 8 },
        outcomeText:
          "對方爽快答應，一路聊下來發現竟然住在同一棟宿舍還修過同一位教授的課，意外交到一位超合拍的朋友！",
      },
    ],
  },
  {
    id: "evt-nccu-night-festival",
    title: "之夜總召與四維堂熱血大戲",
    location: "四維堂＆羅馬廣場",
    category: "社團人際",
    mood: "warm",
    semesterRange: [1, 8],
    narrative:
      "一年一度的系上之夜倒數兩週！原定的舞台燈控臨時重感冒無法到場，總召急得像熱鍋上的螞蟻，在羅馬廣場抓著你的肩膀問：「拜託救場！只要撐過這兩週排練，你就是全系的救世主！」",
    customPlaceholder: "例如：答應幫忙但要求掛名技術顧問、或推薦神人室友頂上…",
    choices: [
      {
        id: "night-hero",
        label: "義氣相挺！接下燈控與場控大任，陪大家戰到謝幕",
        sublabel: "燃燒肝臟，換取大學最耀眼的集體回憶",
        tag: "熱血救場",
        delta: { social: 18, san: 12, liver: -12, gpa: -0.1 },
        outcomeText:
          "演出當晚四維堂座無虛席，最後一盞聚光燈完美落下的瞬間全場尖叫！你在慶功宴上被全系舉杯致敬！",
      },
      {
        id: "night-balance",
        label: "提出折衷方案：負責前期的腳本與宣傳海報，不用每天熬夜排練",
        sublabel: "善用專長幫忙，同時守住睡眠與課業底線",
        tag: "聰明分工",
        delta: { social: 11, gpa: 0.05, liver: -3, san: 6 },
        outcomeText:
          "你設計的輕小說風格主視覺海報貼滿行政大樓布告欄，不只幫上大忙，也讓你在系上名聲大噪！",
      },
      {
        id: "night-audience",
        label: "婉拒幕後爆肝，但承諾買三張票帶朋友進場當最狂應援團",
        sublabel: "量力而為也是一種成熟的愛",
        tag: "健康邊界",
        delta: { liver: 8, san: 8, money: -300, social: 6 },
        outcomeText:
          "你在台下舉著螢光棒尖叫到差點燒聲，既享受了滿滿的表演感動，也沒有犧牲掉期中複習進度。",
      },
    ],
  },
  {
    id: "evt-midterm-withdrawal",
    title: "期中停修單的惡魔低語",
    location: "行政大樓教務處前",
    category: "課業地獄",
    mood: "panic",
    semesterRange: [2, 11],
    narrative:
      "這學期衝動加簽的跨院選修期中考發下來了——滿分 100 你只考了 46 分，教授還在黑板上寫著「期末只會更難喔^_^」。明天就是期中棄修截止日，你盯著申請表陷入天人交戰。",
    customPlaceholder: "例如：直接衝去教授辦公室問救分方法、或組讀書會逆轉勝…",
    choices: [
      {
        id: "drop-yes",
        label: "果斷停修！及時止損保住 GPA 與寶貴的精神狀態",
        sublabel: "留得青山在，不怕沒學分修",
        tag: "理性停損",
        delta: { gpa: 0.14, san: 14, liver: 10 },
        outcomeText:
          "把停修單送進系統的那一刻，你彷彿卸下千斤重擔！多出來的時間讓你其他必修通通拉上 A+。",
      },
      {
        id: "drop-fight",
        label: "不服輸！找教授請益時段討教，硬拚期末逆轉勝",
        sublabel: "政大人字典裡沒有退縮兩個字！",
        tag: "絕地反攻",
        delta: { gpa: 0.24, liver: -10, san: -10, social: 5 },
        outcomeText:
          "你每週固定報到助教課與教授辦公室，期末考竟然飆出 91 分全班前三！教授在成績單旁寫下「令人敬佩的進步」。",
      },
      {
        id: "drop-gamble",
        label: "不棄修也不爆肝，決定佛系祈禱教授期末大調分",
        sublabel: "相信全班一起低分，教授就會開啟仁慈光環",
        tag: "賭徒心態",
        delta: { san: 4, liver: 4, gpa: -0.18 },
        outcomeText:
          "教授確實調了分……從 46 調到 61 低空飛過。學分拿到了，但 GPA 曲線留下了一道令人心碎的凹槽。",
      },
    ],
  },
  {
    id: "evt-dorm-lottery",
    title: "自強十舍抽籤與租屋大戰",
    location: "自強十舍山坡 / 政大二街",
    category: "校園日常",
    mood: "chaos",
    semesterRange: [2, 10],
    narrative:
      "新學年宿舍抽籤放榜！結果你落榜候補第 247 名，必須火速在木柵找到下學年的落腳處。指南路套房租金年年看漲，這時有位學長說他剛畢業，可以把政大二街的採光雅房優惠轉租給你。",
    customPlaceholder: "例如：跟三個好友合租整層家庭式、或每天通車住家裡…",
    choices: [
      {
        id: "dorm-takeover",
        label: "立刻簽約承接學長的政大二街採光雅房！",
        sublabel: "免仲介費又離宵夜街超近，手慢就沒了",
        tag: "精準出手",
        delta: { money: -2800, san: 14, liver: 8, social: 4 },
        outcomeText:
          "房子乾淨又有除濕機，連學長留下的書桌跟小冰箱都免費送你！住進去後睡眠品質大幅躍升！",
      },
      {
        id: "dorm-commute",
        label: "為了省錢決定改搭捷運＋公車通勤，住遠一點的便宜分租",
        sublabel: "荷包優先，通勤時間拿來聽廣播節目剛剛好",
        tag: "極致省錢",
        delta: { money: 3200, liver: -4, san: -12 },
        outcomeText:
          "帳戶每個月確實多存了一筆可觀金額，只是每次搭文湖線轉 236 遇上早八塞車，你都懷疑人生。",
      },
      {
        id: "dorm-friends",
        label: "揪三個好麻吉一起在木新路合租溫馨家庭式公寓",
        sublabel: "每天回家都能開伙、打桌遊、互相叫起床",
        tag: "室友物語",
        delta: { money: -1600, social: 16, san: 12 },
        outcomeText:
          "客廳成了你們的秘密基地！雖然偶爾會為了誰倒垃圾猜拳，但這種熱鬧的合宿日常簡直像在演戀愛喜劇。",
      },
    ],
  },
  {
    id: "evt-midnight-snack",
    title: "指南路宵夜街靈魂拷問",
    location: "指南路二段・宵夜戰區",
    category: "校園日常",
    mood: "night",
    semesterRange: [1, 12],
    narrative:
      "凌晨 12:30，剛結束社團討論兼趕完一份小報告，肚子發出震耳欲聾的抗議。走在燈火通明的指南路上，豆漿蛋餅、鹹酥雞與熱炒攤同時飄來邪惡香氣，而你手機跳出銀行餘額偏低通知。",
    customPlaceholder: "例如：買一碗清粥小菜配老闆閒聊、或回宿舍泡高級泡麵加蛋…",
    choices: [
      {
        id: "snack-feast",
        label: "管他的！鹹酥雞加九層塔＋起司蛋餅＋大冰奶全點！",
        sublabel: "熱量是明天的事，現在的我需要多巴胺",
        tag: "快樂萬歲",
        delta: { san: 16, liver: -4, money: -260 },
        outcomeText:
          "咬下酥脆雞排的那一刻，一整週的委屈與疲憊瞬間蒸發！你帶著滿足的笑容回到宿舍，倒頭就睡。",
      },
      {
        id: "snack-group",
        label: "在系群喊「指南路吃宵夜 +1」，直接揪成一桌深夜談心局",
        sublabel: "一個人吃是孤單，一群人吃是回憶",
        tag: "深夜社交",
        delta: { social: 14, san: 12, liver: -8, money: -350 },
        outcomeText:
          "原本只想隨便吃吃，結果一路聊到凌晨三點！你跟平常不太熟的同學意外發現彼此超合拍。",
      },
      {
        id: "snack-healthy",
        label: "去超商買無糖豆漿配茶葉蛋，早點睡覺愛護肝臟",
        sublabel: "自律的政大人，連宵夜都充滿克制",
        tag: "自律養生",
        delta: { liver: 10, money: -60, san: -2 },
        outcomeText:
          "雖然聞著鹹酥雞香有點心痛，但隔天起床神清氣爽、完全沒有水腫，看著鏡子裡的自己不禁點頭讚許。",
      },
    ],
  },
  {
    id: "evt-xinyi-intern-crunch",
    title: "信義區實習突發魔鬼加班",
    location: "信義區商辦大樓 28 樓",
    category: "職涯抉擇",
    mood: "panic",
    semesterRange: [5, 12],
    narrative:
      "你在信義區夢幻企業當實習生，原本下午五點就能準時搭綠 1 回政大複習明天的專業必修考。但主管突然急匆匆走過來：「明天大客戶提案簡報要大改，你能幫忙留下來一起處理到晚上十點嗎？」",
    customPlaceholder: "例如：跟主管談條件改遠端支援、或用工具兩小時神速搞定…",
    choices: [
      {
        id: "intern-stay",
        label: "咬牙答應留下來支援！展現政大人的即戰力與責任感",
        sublabel: "這可能是提前拿到轉正錄取的黃金門票",
        tag: "職場拚搏",
        delta: { money: 3800, social: 14, liver: -12, san: -10, gpa: -0.14 },
        outcomeText:
          "你精準重整了數據與簡報版面，隔天提案大成功！主管不只核發加班獎金，還私下問你畢業後願不願意直接轉正！",
      },
      {
        id: "intern-negotiate",
        label: "專業溝通：先完成最核心的圖表，剩下明天早起遠端補齊",
        sublabel: "展現效率與溝通邊界，課業與工作我都要守住",
        tag: "高情商談判",
        delta: { money: 1900, social: 10, gpa: 0.08, liver: -4, san: 4 },
        outcomeText:
          "主管欣賞你清楚評估時程的成熟態度！你九點前就順利回到木柵，既有績效又沒考爆隔天的必修課。",
      },
      {
        id: "intern-decline",
        label: "誠實告知明天有重要考試，準時下班衝回達賢讀書",
        sublabel: "學生本分還是要先顧好，別本末倒置了",
        tag: "學業優先",
        delta: { gpa: 0.2, san: 6, liver: 4, social: -4 },
        outcomeText:
          "主管雖然有點小遺憾但表示理解。隔天你順利在必修考拿到全班高分，覺得這個取捨很踏實。",
      },
    ],
  },
  {
    id: "evt-english-presentation",
    title: "教授突襲全英文即席報告",
    location: "商學院玉山廳",
    category: "課業地獄",
    mood: "panic",
    semesterRange: [2, 12],
    narrative:
      "商院跨系選修課上，剛從國外歸來的教授突然眼神一亮：「為了訓練各位國際競爭力，今天的個案討論改為隨機抽點五分鐘全英文發表！」下一秒，投影片上的轉輪停在了你的學號上。",
    customPlaceholder: "例如：加入幽默的政大木柵下雨梗破冰、或邀請台下同學互動…",
    choices: [
      {
        id: "eng-confident",
        label: "深吸一口氣上台！用流暢肢體語言與架構征服全場",
        sublabel: "氣勢拿出來，文法小錯沒人會在意！",
        tag: "自信光環",
        delta: { gpa: 0.24, social: 12, san: 6 },
        outcomeText:
          "你的台風穩健到像在國際論壇演講，講完還順手開了個木柵下雨的英文小玩笑，全場掌聲雷動，教授直接加總分 5 分！",
      },
      {
        id: "eng-notes",
        label: "緊急在平板列出三個關鍵字，照著精簡筆記穩穩講完",
        sublabel: "不求驚豔全場，只求邏輯清楚安全下莊",
        tag: "穩健輸出",
        delta: { gpa: 0.12, san: -8 },
        outcomeText:
          "雖然手心微微冒汗，但重點都有講到位，教授點點頭肯定你的分析架構，成功平安下莊！",
      },
      {
        id: "eng-funny",
        label: "坦白今天沒準備好，但用中英夾雜的真誠分享逗笑大家",
        sublabel: "真誠永遠是最強的必殺技",
        tag: "幽默化解",
        delta: { social: 10, san: 8, gpa: -0.06 },
        outcomeText:
          "你自嘲的幽默感瞬間緩和全場緊張氣氛，雖然分數普通，但下課後多了好幾位外籍交換生主動跑來跟你聊天！",
      },
    ],
  },
  {
    id: "evt-campus-cat-cafe",
    title: "行政大樓校貓的午後召喚",
    location: "行政大樓花圃＆醉夢溪畔",
    category: "校園日常",
    mood: "warm",
    semesterRange: [1, 12],
    narrative:
      "難得木柵放晴！剛考完一連串小考的你走在行政大樓旁，遇見傳說中平常超難親近的校貓「橘座」竟然主動蹭上你的褲管、翻肚發出呼嚕聲。旁邊還有攝影社同學正在拍校園專題。",
    customPlaceholder: "例如：幫校貓拍一組輕小說封面照、或買罐頭請客…",
    choices: [
      {
        id: "cat-pet",
        label: "直接原地蹲下嚕貓二十分鐘，徹底療癒疲憊身心",
        sublabel: "世間萬物皆可緩，唯獨貓咪翻肚不可辜負",
        tag: "極致療癒",
        delta: { san: 20, liver: 10, gpa: -0.03 },
        outcomeText:
          "陽光灑在貓咪蓬鬆的橘毛上，你感覺連日來的期中焦慮瞬間被淨化歸零，整個人重新充滿電！",
      },
      {
        id: "cat-photo",
        label: "幫攝影社同學一起逗貓拍出奇蹟美照，順便聊聊社團",
        sublabel: "以貓會友，快樂加倍",
        tag: "文青交流",
        delta: { san: 14, social: 12, liver: 4 },
        outcomeText:
          "這組校貓寫真後來登上政大官方粉專！你也因此結識了一群超愛拍照跟探店的攝影社好友。",
      },
      {
        id: "cat-treat",
        label: "去校門口買一條高級肉泥請橘座吃大餐，順便許願歐趴",
        sublabel: "向政大守護神上貢，保佑學期平安",
        tag: "玄學上貢",
        delta: { money: -120, san: 15, gpa: 0.1 },
        outcomeText:
          "橘座滿意地舔完肉泥，高貴地拍了拍你的手背。莫名地，你下午讀起書來記憶力居然翻倍了！",
      },
    ],
  },
  {
    id: "evt-secondhand-books",
    title: "交流版二手原文書競標戰",
    location: "政大交流版＆羅馬廣場",
    category: "校園日常",
    mood: "warm",
    semesterRange: [1, 10],
    narrative:
      "這學期的專業原文書一本要價 NT$1,650！就在你準備忍痛刷卡時，突然看到「政大交流版」有位剛考上頂大研究所的學霸拋售九成新原文書，裡面還附滿重點筆記與歷屆考古題，售價只要 NT$350！",
    customPlaceholder: "例如：立刻留言秒收外加一杯手搖飲致謝、或找同學合買共享…",
    choices: [
      {
        id: "book-snipe",
        label: "手速全開留言「排收＋可馬上在羅馬廣場面交＋附珍奶！」",
        sublabel: "誠意與速度兼具，必勝搶書公式",
        tag: "神速撿寶",
        delta: { money: 1150, gpa: 0.22, social: 8, san: 8 },
        outcomeText:
          "你以 3 秒之差擊敗另外 18 位競爭者！學霸不只把神級筆記交給你，面交時還傳授了三招教授改卷的隱藏加分秘訣！",
      },
      {
        id: "book-library",
        label: "改去總圖預約館藏與電子書，一毛錢都不花",
        sublabel: "學費都繳了，圖書館資源用好用滿",
        tag: "省錢達人",
        delta: { money: 1500, gpa: 0.1, san: -3 },
        outcomeText:
          "成功省下一大筆書錢！雖然每次都要留意續借日期有點麻煩，但看著荷包完好無缺還是很開心。",
      },
      {
        id: "book-new",
        label: "直接去校內書局買全新課本，享受自己從頭畫重點的儀式感",
        sublabel: "新書的油墨香能激發我的學習魂",
        tag: "儀式感派",
        delta: { money: -1650, san: 10, gpa: 0.15 },
        outcomeText:
          "翻開嶄新雪白的書頁，你仔細貼上色系一致的標籤紙，讀書效率與愉悅感同步飆升！",
      },
    ],
  },
  {
    id: "evt-cross-campus-exchange",
    title: "台政跨校修課＆國際學伴抉擇",
    location: "行政大樓國際合作事務處",
    category: "職涯抉擇",
    mood: "warm",
    semesterRange: [3, 10],
    narrative:
      "新學期開始，台政跨校選課系統與國際處學伴計畫同時開放報名！你想趁在學期間多接觸外校資源與外國朋友，但交通通勤與每週交流都會占用課餘時間。",
    customPlaceholder: "例如：同時報名學伴順便揪交換生一起逛貓空…",
    choices: [
      {
        id: "exch-local",
        label: "跨校去台大修一門傳說級神課，拓展不同校園視野",
        sublabel: "搭 236 進城修課，成本低又超充實",
        tag: "跨校探索",
        delta: { gpa: 0.2, social: 12, san: -6, money: -400 },
        outcomeText:
          "每週一次的跨校冒險讓你結識了不同領域的強者，不只眼界大開，連期末專題靈感都源源不絕！",
      },
      {
        id: "exch-buddy",
        label: "留在政大當國際學伴，在校園內練外語交外國朋友",
        sublabel: "不用花大錢也能擁有國際朋友圈！",
        tag: "超高人氣",
        delta: { social: 16, san: 14, money: 500 },
        outcomeText:
          "你帶著日本與德國交換生逛指南路夜市、爬貓空喝茶，外語口說突飛猛進，還收穫了滿滿跨國友誼！",
      },
      {
        id: "exch-focus",
        label: "先專心顧好政大本系與雙輔學分，把體力留到期末考",
        sublabel: "穩紮穩打也是一種聰明策略",
        tag: "穩健求勝",
        delta: { gpa: 0.16, liver: 8, san: 6 },
        outcomeText:
          "少了通勤奔波，你這學期作息超級規律，不僅成績漂亮，精神狀態也保持在顛峰。",
      },
    ],
  },
  {
    id: "evt-graduation-credit-scare",
    title: "畢業學分審核驚魂記",
    location: "教務系統・畢業初審頁面",
    category: "職涯抉擇",
    mood: "panic",
    semesterRange: [7, 12],
    narrative:
      "眼看離戴上學士帽只剩最後一哩路，你點開教務系統查看「畢業學分檢核表」，卻赫然看見『自然通識領域：尚缺 2 學分』亮著刺眼的紅字！而且加退選只剩下最後 48 小時！",
    customPlaceholder: "例如：直接殺去教務處確認抵免規則、或發動人脈打聽空位通識…",
    choices: [
      {
        id: "grad-hunt",
        label: "立刻衝教務處＋瘋狂刷新選課系統，搶下最後一門通識！",
        sublabel: "就算這堂課在山上早八我也要準時報到！",
        tag: "絕命搶救",
        delta: { gpa: 0.16, liver: -6, san: -12, social: 4 },
        outcomeText:
          "你在截止前三十分鐘奇蹟搶到最後一個空位！雖然緊張到心跳快破表又多了早八通識，但『順利畢業』四個字穩穩落袋！",
      },
      {
        id: "grad-network",
        label: "在系群與社團群求救，請人脈廣的朋友幫忙打聽佛心加簽課",
        sublabel: "養兵千日，用在一時，感謝過去跑社團的自己！",
        tag: "人脈救援",
        delta: { social: 10, san: 10, gpa: 0.12, money: -300 },
        outcomeText:
          "三位不同學院的好友同時傳來加簽攻略，你隔天順利拿到授權碼！事後你大方請他們喝了一整排手搖飲致謝。",
      },
      {
        id: "grad-check",
        label: "冷靜重算修課紀錄，發現有門跨院選修其實可以申請抵免",
        sublabel: "先看清楚法規與公告，不要自己嚇自己",
        tag: "冷靜查證",
        delta: { san: 14, gpa: 0.14, liver: 4 },
        outcomeText:
          "系辦助教幫你核對完笑說「這個可以抵啦！」，你長長舒了一口氣，感覺這幾年的行政抗壓訓練終於修成正果！",
      },
    ],
  },
];
