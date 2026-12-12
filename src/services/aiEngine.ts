/**
 * ============================================================================
 * 《政大人的一生》AI 敘事引擎介面層 (src/services/aiEngine.ts)
 * ============================================================================
 * - 支援自動偵測後端 Google Gemini API（只要 .env.local 填入 GEMINI_API_KEY 即自動啟用）
 * - 未設定 API Key 時，使用「情境感知本地敘事裁判引擎」，會同時分析：
 *   1) 玩家輸入的語意意圖（拒絕、答應、吐槽、逃避、鈔能力、爆肝、社交、玄學等）
 *   2) 當下事件的專屬上下文（特定事件劇情、發生地點、事件類型）
 *   產出自然流暢且數值完全合乎邏輯的輕小說後續。
 * ============================================================================
 */

import { NCCU_EVENTS } from "@/data/nccuEvents";
import { NCCU_ENDINGS } from "@/data/nccuEndings";
import {
  AICustomActionRequest,
  AICustomActionResponse,
  AIEndingRequest,
  AIEndingResponse,
  AIEventRequest,
  AIEventResponse,
  EventCategory,
  GameEvent,
  StatDelta,
} from "@/types/game";

export const AI_ENGINE_MODE: "mock" | "gemini" = "mock";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCampusEvent(
  request: AIEventRequest
): Promise<AIEventResponse> {
  await sleep(220);

  const unseenInRange = NCCU_EVENTS.filter(
    (evt) =>
      !request.seenEventIds.includes(evt.id) &&
      request.semesterIndex >= evt.semesterRange[0] &&
      request.semesterIndex <= evt.semesterRange[1]
  );

  const unseenAny = NCCU_EVENTS.filter(
    (evt) => !request.seenEventIds.includes(evt.id)
  );

  const pool: GameEvent[] =
    unseenInRange.length > 0
      ? unseenInRange
      : unseenAny.length > 0
        ? unseenAny
        : NCCU_EVENTS;

  const picked = pool[Math.floor(Math.random() * pool.length)];

  return {
    source: "mock",
    event: picked,
  };
}

type UserIntent =
  | "refusal"
  | "snark"
  | "accept_step_up"
  | "avoid_chill"
  | "money_power"
  | "mystic"
  | "grind"
  | "social_negotiate"
  | "general";

function classifyIntent(rawText: string): UserIntent {
  const text = rawText.trim();
  const lower = text.toLowerCase();

  // 1. 明確拒絕／婉拒（例：我不要、不要、拒絕、沒空、不去、才不要、不幫、免談）
  if (
    /^(不|不要|我不要|才不要|不要啦|沒空|不去|不想|不行|不幫|拒絕|婉拒|免談|掰|算了吧|pass|no|nope)[\s！!。.?？~～]*$/i.test(
      text
    ) ||
    /我不要|不要去|不要幫|拒絕|婉拒|才不要|不想去|不想幫|不幹|不做|不接|沒興趣|不理|不鳥|懶得理/.test(
      text
    )
  ) {
    return "refusal";
  }

  // 2. 直球嗆聲／爆氣吐槽
  if (
    /滾|吵死|煩死|閉嘴|白癡|白痴|智障|有病|神經|去死|干我|關我|靠北|傻眼|太扯|罵|嗆|檢舉|投訴|開噴|翻白眼/.test(
      text
    )
  ) {
    return "snark";
  }

  // 3. 鈔能力／花錢解決
  if (
    /錢|請客|買|搭車|uber|計程車|珍奶|星巴克|賄賂|鈔能力|付錢|花錢|包車|刷卡/.test(
      lower
    )
  ) {
    return "money_power";
  }

  // 4. 擺爛／睡覺／逃離現場
  if (/睡|躺平|放棄|逃跑|翹課|回家|回宿|不管|算了|休學|裝死|放生|溜走|閃人/.test(text)) {
    return "avoid_chill";
  }

  // 5. 政大玄學／療癒系
  if (/貓|校貓|狗|指南宮|拜拜|祈禱|貓空|喝茶|算命|玄學|輝哥|抽籤/.test(text)) {
    return "mystic";
  }

  // 6. 認真爆肝／全力拚搏
  if (
    /熬夜|通宵|爆肝|咖啡|能量飲|拚|衝|寫|讀|考古題|國考|chat|ai|gpt|gemini|加班|硬扛|自己做/.test(
      lower
    )
  ) {
    return "grind";
  }

  // 7. 社交談判／找人支援
  if (
    /朋友|同學|學長|學姊|教授|助教|揪|合作|談判|溝通|交流版|ig|限動|八卦|找人|介紹|推薦|轉介|問/.test(
      lower
    )
  ) {
    return "social_negotiate";
  }

  // 8. 爽快答應／熱血接下
  if (/^(好|好啊|好喔|答應|沒問題|可以|衝了|我來|交給我|ok|yes)/i.test(text) || /答應|幫忙|救場|扛下|接受/.test(text)) {
    return "accept_step_up";
  }

  return "general";
}

/**
 * 依據「特定事件 ID」與「玩家意圖」產生高度貼合上下文的回應
 */
function buildContextAwareMockResponse(
  request: AICustomActionRequest
): AICustomActionResponse {
  const text = request.userInput.trim();
  const intent = classifyIntent(text);
  const { currentEvent, player } = request;
  const cat: EventCategory = currentEvent.category;

  // === 情境 1：明確拒絕（如玩家輸入「我不要」、「拒絕」、「沒空」） ===
  if (intent === "refusal") {
    if (currentEvent.id === "evt-nccu-night-festival") {
      return {
        source: "mock",
        outcomeTitle: "果斷說不！守住自己的睡眠與底線",
        judgementTag: "清醒拒接",
        outcomeText: `面對總召在羅馬廣場熱血又焦急的求救，你直截了當地回了一句「${text}」，隨即揮揮手轉身離去。總召當場石化三秒，只能摸摸鼻子去找下一位救火隊。雖然系上氣氛微妙了兩天，但你成功躲過連續兩週熬夜排練，肝臟與精神狀態都大大鬆了口氣！`,
        delta: { liver: 10, san: 8, social: -7 },
      };
    }

    if (currentEvent.id === "evt-campus-missionary") {
      return {
        source: "mock",
        outcomeTitle: "乾脆婉拒，帥氣全身而退！",
        judgementTag: "果斷脫身",
        outcomeText: `你眼神堅定、語氣俐落地對著傳教士說出「${text}」，腳步連半秒都沒停。對方只能禮貌點頭祝你平安，你毫髮無傷地保住了寶貴的午餐時間與內心平靜！`,
        delta: { san: 10, liver: 3 },
      };
    }

    if (currentEvent.id === "evt-xinyi-intern-crunch") {
      return {
        source: "mock",
        outcomeTitle: "準時下班！拒絕無償加班內卷",
        judgementTag: "捍衛下班權",
        outcomeText: `面對主管臨時丟來的加班請求，你冷靜直白地表達了「${text}」，準時收拾筆電搭上綠 1 回木柵。雖然主管表情有點微妙、錯過了加班獎金，但你守住了隔天考試的複習時間與寶貴的肝指數！`,
        delta: { liver: 12, san: 8, gpa: 0.08, social: -6 },
      };
    }

    if (currentEvent.id === "evt-bad-teammate") {
      return {
        source: "mock",
        outcomeTitle: "拒絕當免費工具人！",
        judgementTag: "拒絕內耗",
        outcomeText: `看著雲端上整片空白的投影片，你直接在群組霸氣丟出一句「${text}」，堅決不替雷隊友無條件善後。雖然最後整組報告分數受了點影響，但至少你沒有為了擺爛隊友把自己的肝燒乾！`,
        delta: { liver: 10, san: 6, gpa: -0.1, social: -5 },
      };
    }

    if (currentEvent.id === "evt-department-gossip") {
      return {
        source: "mock",
        outcomeTitle: "拒絕吃瓜！專心守護明天的考卷",
        judgementTag: "冷靜絕緣體",
        outcomeText: `群組八卦吵得沸沸揚揚，你淡淡說了句「${text}」便把手機扣在桌上繼續埋頭唸書。雖然隔天聽不太懂同學們的暗號梗，但你的考卷寫得無比順手！`,
        delta: { gpa: 0.16, san: 4, social: -4 },
      };
    }

    // 依事件分類給出完全符合上下文的「拒絕」結果
    const refusalByCategory: Record<
      EventCategory,
      { title: string; tag: string; body: string; delta: StatDelta }
    > = {
      社團人際: {
        title: "果斷婉拒！把時間留給自己",
        tag: "守住邊界",
        body: `面對「${currentEvent.title}」的盛情邀約與壓力，你乾脆地表明了「${text}」。雖然讓現場氣氛短暫安靜了兩秒、少了一點人際熱度，但你成功避開無謂的體力消耗，晚上難得能早點回宿舍休息！`,
        delta: { liver: 9, san: 7, social: -7 },
      },
      課業地獄: {
        title: "拒絕硬扛！先保住身心比較重要",
        tag: "及時止損",
        body: `面對「${currentEvent.title}」排山倒海的課業壓力，你直接表態「${text}」，選擇不再把自己逼進死胡同。雖然成績稍微受了點波及，但你的肝指數與精神狀態成功止血！`,
        delta: { liver: 10, san: 9, gpa: -0.12 },
      },
      職涯抉擇: {
        title: "婉拒這回合，照自己的節奏走",
        tag: "冷靜取捨",
        body: `在「${currentEvent.title}」的十字路口上，你想了想後堅定回答「${text}」。雖然少了一次高壓歷練機會，但你保住了從容的大學步調，身心輕鬆許多。`,
        delta: { liver: 8, san: 8, social: -4 },
      },
      木柵奇譚: {
        title: "拒絕被文山區日常打敗！",
        tag: "冷漠無視",
        body: `面對${currentEvent.location}突如其來的荒謬狀況，你面無表情地吐出一句「${text}」便迅速轉身離開現場。雖然還是有點無奈，但沒讓這場鬧劇耗掉太多精力。`,
        delta: { san: 6, liver: 4 },
      },
      校園日常: {
        title: "直接跳過這回合，回宿休息最實在",
        tag: "佛系婉拒",
        body: `遇上「${currentEvent.title}」，你毫不糾結地回答「${text}」，決定按原本步調行事。省下了不少體力與麻煩，日子過得相當安穩。`,
        delta: { liver: 8, san: 6, social: -3 },
      },
      戀愛學分: {
        title: "果斷發好人卡！專心拚學業與前途",
        tag: "單身萬歲",
        body: `面對「${currentEvent.title}」的粉紅泡泡，你冷靜直白地說了句「${text}」，決定先把重心留給課業與自己。雖然戀愛學分暫時停修，但荷包跟專注度守得超穩！`,
        delta: { gpa: 0.08, san: 4, social: -5 },
      },
    };

    const chosen = refusalByCategory[cat];
    return {
      source: "mock",
      outcomeTitle: chosen.title,
      judgementTag: chosen.tag,
      outcomeText: chosen.body,
      delta: chosen.delta,
    };
  }

  // === 情境 2：直球嗆聲／爆氣吐槽 ===
  if (intent === "snark") {
    return {
      source: "mock",
      outcomeTitle: "火力全開！政大人的直球反擊",
      judgementTag: "辛辣吐槽",
      outcomeText: `在${currentEvent.location}遇到「${currentEvent.title}」，忍無可忍的你直接脫口而出「${text}」！現場空氣瞬間凝結三秒，對方立刻收斂了不少。雖然人際關係稍微掉了點好感，但把悶在心裡的怨氣一口氣吐出來真的太舒爽了！`,
      delta: { san: 14, social: -9, liver: 2 },
    };
  }

  // === 情境 3：爽快答應／熱血接下 ===
  if (intent === "accept_step_up") {
    return {
      source: "mock",
      outcomeTitle: "二話不說扛下來！全場最罩政大人",
      judgementTag: "熱血接單",
      outcomeText: `面對「${currentEvent.title}」，你豪氣地回應「${text}」便捲起袖子投入處理！雖然過程耗掉不少睡眠與體力，但你的義氣與擔當讓身邊所有人都對你刮目相看！`,
      delta: { social: 14, gpa: 0.08, liver: -12, san: 4 },
    };
  }

  // === 情境 4：擺爛／睡覺／逃跑 ===
  if (intent === "avoid_chill") {
    return {
      source: "mock",
      outcomeTitle: "佛系撤退，先保命再說！",
      judgementTag: "躺平美學",
      outcomeText: `面對「${currentEvent.title}」，身為${player.collegeName}的你決定「${text}」，瀟灑轉身消失在木柵的細雨之中。雖然課業或進度稍微落後了一點，但你的肝臟與精神狀態獲得了難得的喘息空間！`,
      delta: { liver: 12, san: 14, gpa: -0.12 },
    };
  }

  // === 情境 5：鈔能力 ===
  if (intent === "money_power") {
    return {
      source: "mock",
      outcomeTitle: "鈔能力解決了 99% 的校園難題",
      judgementTag: "指南路大富翁",
      outcomeText: `面對「${currentEvent.title}」，你霸氣選擇「${text}」！新台幣在${currentEvent.location}發出了柔和而耀眼的聖光，難題瞬間迎刃而解，只有你的銀行帳戶默默嘆了一口氣。`,
      delta: { money: -850, social: 12, san: 10, gpa: 0.06 },
    };
  }

  // === 情境 6：政大玄學／療癒 ===
  if (intent === "mystic") {
    return {
      source: "mock",
      outcomeTitle: "文山區神秘力量介入！",
      judgementTag: "政大玄學大師",
      outcomeText: `面對「${currentEvent.title}」，你居然想到「${text}」！說也奇怪，一陣微風拂過醉夢溪，原本僵住的局面竟然奇蹟似地出現轉機——連路過的行政大樓橘貓都點頭讚許！`,
      delta: { san: 15, social: 8, gpa: 0.08, liver: 4 },
    };
  }

  // === 情境 7：認真硬拚／爆肝 ===
  if (intent === "grind") {
    return {
      source: "mock",
      outcomeTitle: "極限操作！燃燒生命換取神級結果",
      judgementTag: "卷王覺醒",
      outcomeText: `在「${currentEvent.title}」的關鍵時刻，你毫無保留地決定「${text}」！你的執念震動了整座${currentEvent.location}，成果亮眼到讓旁人目瞪口呆，代價是肝指數悄悄響起了警報聲。`,
      delta: { gpa: 0.22, liver: -15, san: -6, social: 5 },
    };
  }

  // === 情境 8：社交談判／找人合作 ===
  if (intent === "social_negotiate") {
    return {
      source: "mock",
      outcomeTitle: "政大人脈網發動神級助攻！",
      judgementTag: "高情商外交",
      outcomeText: `面對「${currentEvent.title}」，你發揮${player.collegeName}的溝通力，果斷採取「${text}」。不僅巧妙化解尷尬局面，還意外串聯起熱心同學一起幫忙，人緣與評價雙雙上升！`,
      delta: { social: 15, san: 9, gpa: 0.08, liver: -4 },
    };
  }

  // === 情境 9：一般自由創意輸入（依事件分類自然銜接，絕不使用僵硬模板） ===
  const byCategoryFallback: Record<
    EventCategory,
    { title: string; tag: string; body: string; delta: StatDelta }
  > = {
    社團人際: {
      title: "出乎意料的社團神展開！",
      tag: "臨場機智",
      body: `在${currentEvent.location}遇到這場突發狀況，你的反應居然是——「${text}」！現場原本緊張的氣氛瞬間被你的奇招打破，大家面面相覷兩秒後忍不住笑出聲，事情也就這樣順理成章地有了新轉機。`,
      delta: { social: 10, san: 9, liver: -4 },
    },
    課業地獄: {
      title: "不按牌理出牌的解題思路！",
      tag: "奇招破局",
      body: `面對「${currentEvent.title}」的壓力，你沒有照著常規選項走，而是選擇「${text}」。雖然過程有點驚險，但這個跳脫框架的做法意外幫你撐過了這一關，還累積了一段日後能拿來說嘴的政大傳奇！`,
      delta: { gpa: 0.12, san: 7, liver: -6 },
    },
    木柵奇譚: {
      title: "用魔法打敗木柵奇觀！",
      tag: "文山區奇才",
      body: `面對${currentEvent.location}的離奇考驗，你淡定祭出「${text}」。路過的政大同學看得一愣一愣，卻不得不佩服你在文山區練就的超強生存適應力！`,
      delta: { san: 11, social: 7, liver: -3 },
    },
    職涯抉擇: {
      title: "走出屬於自己的第四條路！",
      tag: "獨立思考",
      body: `在「${currentEvent.title}」面前，你給出了自己的答案：「${text}」。雖然跳出了標準範本，但這份果斷與主見讓你對未來方向反而更加清晰！`,
      delta: { san: 8, social: 8, gpa: 0.08, liver: -5 },
    },
    校園日常: {
      title: "輕小說主角般的臨場反應！",
      tag: "腦洞大開",
      body: `遇上「${currentEvent.title}」，你靈光一閃回應了「${text}」。這個出其不意的發展讓原本平凡的校園插曲瞬間變成有趣回憶，心情也跟著明朗起來！`,
      delta: { san: 10, social: 8, liver: -3 },
    },
    戀愛學分: {
      title: "青春滿點的政大戀愛番外篇！",
      tag: "心動展開",
      body: `在${currentEvent.location}的浪漫氣氛裡，你出乎意料地拋出「${text}」！對方被你獨特又真誠的反應逗得臉紅又大笑，兩人的校園戀愛學分悄悄加分了！`,
      delta: { san: 14, social: 10 },
    },
  };

  const fallback = byCategoryFallback[cat];
  return {
    source: "mock",
    outcomeTitle: fallback.title,
    judgementTag: fallback.tag,
    outcomeText: fallback.body,
    delta: fallback.delta,
  };
}

/**
 * 評定玩家在「自訂行動輸入框」的自由回覆：
 * 1) 優先嘗試呼叫 /api/gemini/custom-action（若 .env.local 已設定 GEMINI_API_KEY 則由真 Gemini 即時判讀）
 * 2) 若尚未設定金鑰，則無縫使用「情境感知本地敘事裁判引擎」
 */
export async function evaluateCustomAction(
  request: AICustomActionRequest
): Promise<AICustomActionResponse> {
  try {
    const res = await fetch("/api/gemini/custom-action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.configured && data?.result) {
        return data.result as AICustomActionResponse;
      }
    }
  } catch {
    // 離線或未啟用 API 時自動切換到本地情境判讀
  }

  await sleep(360);
  return buildContextAwareMockResponse(request);
}

export function resolveLocalGameEnding(
  request: AIEndingRequest
): AIEndingResponse {
  const {
    triggerReason,
    finalStats,
    player,
    unlockedAchievementIds,
    actionCounters,
    maxSemesters,
  } = request;

  let ending = NCCU_ENDINGS.grad_balanced_wanderer;

  if (triggerReason === "early_liver") {
    ending = NCCU_ENDINGS.early_wanfang_er;
  } else if (triggerReason === "early_san") {
    ending = NCCU_ENDINGS.early_zhinan_monk;
  } else {
    if (
      player.love?.creditsEarned &&
      player.love.status === "dating" &&
      finalStats.gpa >= 3.2
    ) {
      ending = NCCU_ENDINGS.grad_campus_sweethearts;
    } else if (
      finalStats.gpa >= 3.85 ||
      (finalStats.gpa >= 3.65 && actionCounters.gradPrepCount >= 2) ||
      Boolean(player.doubleMajor)
    ) {
      ending = NCCU_ENDINGS.grad_academic_legend;
    } else if (
      finalStats.money >= 22000 ||
      (finalStats.money >= 15000 && actionCounters.internCount >= 2)
    ) {
      ending = NCCU_ENDINGS.grad_career_tycoon;
    } else if (finalStats.social >= 78 || actionCounters.clubCount >= 4) {
      ending = NCCU_ENDINGS.grad_social_icon;
    } else {
      ending = NCCU_ENDINGS.grad_balanced_wanderer;
    }
  }

  const degreeParts = [`${player.college.name}・${player.department}`];
  if (player.doubleMajor) {
    degreeParts.push(`雙主修 ${player.doubleMajor.department}`);
  }
  if (player.minor) {
    degreeParts.push(`輔系 ${player.minor.department}`);
  }
  const extraMilestones: string[] = [];
  if (player.hasExchanged) extraMilestones.push("完成海外姊妹校交換");
  if (player.love?.creditsEarned && player.love.partner) {
    extraMilestones.push(
      `與${player.love.partner.department}的${player.love.partner.name}修滿政大戀愛學分`
    );
  }
  if (maxSemesters > 8) {
    extraMilestones.push(`共歷經 ${maxSemesters} 學期（光榮延畢）`);
  }

  const milestoneNote =
    extraMilestones.length > 0 ? `${extraMilestones.join("、")}，` : "";

  const personalizedComment =
    triggerReason === "graduation"
      ? `${player.name}同學（${degreeParts.join("／")}）${milestoneNote}在政大走過充滿雨聲與笑聲的大學歲月，最終以 GPA ${finalStats.gpa.toFixed(2)}、存款 NT$${finalStats.money.toLocaleString()} 與 ${unlockedAchievementIds.length} 枚政大徽章光榮畢業！`
      : triggerReason === "early_liver"
        ? `${player.name}同學（${degreeParts.join("／")}）勇闖政大，可惜在第 ${request.semesterReached} 學期因長期爆肝過勞、肝指數歸零，被救護車一路鳴笛急送萬芳醫院急診室吊點滴。健康永遠比學分重要，養好身體再戰指南路！`
        : `${player.name}同學（${degreeParts.join("／")}）勇闖政大，可惜在第 ${request.semesterReached} 學期因精神狀態徹底歸零，獨自登上指南宮看破紅塵。休息是為了走更長遠的指南路！`;

  return {
    source: "mock",
    ending,
    personalizedComment,
  };
}

export async function fetchGeminiEndingComment(
  request: AIEndingRequest,
  endingTitle: string
): Promise<string | null> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 18000);
  try {
    const res = await fetch("/api/gemini/ending", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...request, endingTitle }),
      signal: controller.signal,
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.configured && typeof data?.personalizedComment === "string") {
        return data.personalizedComment;
      }
    }
  } catch {
    // 逾時、離線或未設定金鑰時保留本地總評
  } finally {
    clearTimeout(timeoutId);
  }
  return null;
}

export async function resolveGameEnding(
  request: AIEndingRequest
): Promise<AIEndingResponse> {
  const local = resolveLocalGameEnding(request);
  const aiComment = await fetchGeminiEndingComment(request, local.ending.title);
  if (aiComment) {
    return {
      source: "gemini",
      ending: local.ending,
      personalizedComment: aiComment,
    };
  }
  return local;
}

export function buildGeminiCustomActionPrompt(req: AICustomActionRequest): string {
  return [
    "你是文字模擬遊戲《政大人的一生 (NCCU Life Simulator)》的日系輕小說風格敘事裁判。",
    "請熟悉台灣國立政治大學（木柵下雨、輝哥校車、好漢坡、水岸電梯、噴水磁磚、達賢圖書館、全新法律系館、指南路、麥側、傳教士、指南宮、萬芳醫院等）在地梗。",
    "請務必『精準理解玩家輸入的上下文與語氣』（例如玩家說「我不要」代表拒絕對方請求，絕不可硬寫成執行某件事），給予合乎邏輯的數值增減與生動自然的 60~110 字繁體中文後續劇情。",
    "【數值評分原則】「肝指數 (liver)」只用於真正熬夜、通宵、連續加班或長期爆肝（扣分建議 -4 ~ -14）；白天爬好漢坡、爬樓梯、等車、淋雨、心累、社交衝突或突發鳥事，請增減「精神狀態 (san)」，不要隨便扣肝指數！",
    `玩家資訊：${req.player.name}，${req.player.collegeName} ${req.player.department}。`,
    `目前學期：${req.semesterLabel}。目前數值：肝指數 ${req.stats.liver}、精神狀態 ${req.stats.san}、GPA ${req.stats.gpa.toFixed(2)}、社交 ${req.stats.social}、荷包 NT$${req.stats.money}。`,
    `目前事件：「${req.currentEvent.title}」（地點：${req.currentEvent.location}，分類：${req.currentEvent.category}）— ${req.currentEvent.narrative}`,
    `玩家的自訂回覆／行動：「${req.userInput}」`,
    "請嚴格回傳 JSON 格式：{ outcomeTitle: string, judgementTag: string, outcomeText: string, delta: { liver?: number, san?: number, gpa?: number, social?: number, money?: number } }。",
  ].join("\n");
}
