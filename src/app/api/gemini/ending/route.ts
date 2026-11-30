import { NextResponse } from "next/server";
import { callGeminiJson, getGeminiKeyInfo } from "@/lib/geminiServer";
import { AIEndingRequest } from "@/types/game";

export async function POST(req: Request) {
  const keyInfo = getGeminiKeyInfo();
  if (!keyInfo.configured) {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  try {
    const body = (await req.json()) as AIEndingRequest & { endingTitle: string };
    const degreeInfo = [
      `${body.player.college.name} ${body.player.department}`,
      body.player.doubleMajor ? `雙主修 ${body.player.doubleMajor.department}` : "",
      body.player.minor ? `輔系 ${body.player.minor.department}` : "",
      body.player.hasExchanged ? "曾赴海外交換" : "",
      body.player.love?.creditsEarned && body.player.love.partner
        ? `與${body.player.love.partner.department}${body.player.love.partner.name}修滿政大戀愛學分`
        : body.player.love?.status === "broken"
          ? "曾歷經指南宮分手魔咒洗禮"
          : "單身專心拚學業",
    ]
      .filter(Boolean)
      .join("、");

    const prompt = [
      "你是《政大人的一生》的日系輕小說旁白，請用溫暖幽默、充滿國立政治大學在地梗（木柵下雨、達賢圖書館、全新法律系館、指南路、輝哥校車、萬芳醫院、指南宮）的繁體中文，為剛結束遊戲的玩家撰寫一段 90~140 字的專屬結局評語。",
      `玩家：${body.player.name}（${degreeInfo}），天賦：${body.player.traits.map((t) => t.name).join("、")}。`,
      `結局類型：${body.triggerReason === "graduation" ? `順利完成 ${body.maxSemesters} 學期畢業` : `在第 ${body.semesterReached} 學期提早結束`}，結局名稱：「${body.endingTitle}」。`,
      `最終數值：肝指數 ${body.finalStats.liver}、精神狀態 ${body.finalStats.san}、GPA ${body.finalStats.gpa.toFixed(2)}、社交 ${body.finalStats.social}、荷包 NT$${body.finalStats.money}，解鎖 ${body.unlockedAchievementIds.length} 枚徽章。`,
      '請嚴格回傳 JSON 格式：{ "personalizedComment": "你的專屬總評文字" }。',
    ].join("\n");

    const aiRes = await callGeminiJson(prompt, 0.85);
    if (!aiRes.ok || typeof aiRes.data.personalizedComment !== "string") {
      return NextResponse.json({ configured: false }, { status: 200 });
    }

    return NextResponse.json(
      {
        configured: true,
        personalizedComment: aiRes.data.personalizedComment.slice(0, 300),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ configured: false }, { status: 200 });
  }
}
