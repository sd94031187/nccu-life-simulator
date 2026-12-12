import { NextResponse } from "next/server";
import { callGeminiJson, getGeminiKeyInfo } from "@/lib/geminiServer";
import { buildGeminiCustomActionPrompt } from "@/services/aiEngine";
import {
  AICustomActionRequest,
  AICustomActionResponse,
  StatDelta,
} from "@/types/game";

export const maxDuration = 60;

function clampNumber(val: unknown, min: number, max: number): number | undefined {
  if (typeof val !== "number" || Number.isNaN(val)) return undefined;
  return Math.max(min, Math.min(max, val));
}

function sanitizeDelta(raw: unknown): StatDelta {
  if (!raw || typeof raw !== "object") return { san: 4 };
  const obj = raw as Record<string, unknown>;
  const delta: StatDelta = {};
  const liver = clampNumber(obj.liver, -25, 25);
  const san = clampNumber(obj.san, -25, 25);
  const gpa = clampNumber(obj.gpa, -0.35, 0.35);
  const social = clampNumber(obj.social, -20, 25);
  const money = clampNumber(obj.money, -5000, 6000);

  if (liver !== undefined && liver !== 0) delta.liver = Math.round(liver);
  if (san !== undefined && san !== 0) delta.san = Math.round(san);
  if (gpa !== undefined && gpa !== 0) delta.gpa = Number(gpa.toFixed(2));
  if (social !== undefined && social !== 0) delta.social = Math.round(social);
  if (money !== undefined && money !== 0) delta.money = Math.round(money);

  return delta;
}

export async function POST(req: Request) {
  const keyInfo = getGeminiKeyInfo();
  if (!keyInfo.configured) {
    return NextResponse.json({ configured: false }, { status: 200 });
  }

  try {
    const body = (await req.json()) as AICustomActionRequest;
    const prompt = buildGeminiCustomActionPrompt(body);
    const aiRes = await callGeminiJson(prompt, 0.85);

    if (!aiRes.ok) {
      return NextResponse.json(
        { configured: false, error: aiRes.error },
        { status: 200 }
      );
    }

    const parsed = aiRes.data;
    const result: AICustomActionResponse = {
      source: "gemini",
      outcomeTitle: String(parsed.outcomeTitle || "命運的臨場抉擇").slice(0, 30),
      judgementTag: String(parsed.judgementTag || "Gemini 判定").slice(0, 12),
      outcomeText: String(
        parsed.outcomeText || "你的臨場反應讓現場眾人一時語塞，展開了意想不到的後續。"
      ).slice(0, 320),
      delta: sanitizeDelta(parsed.delta),
    };

    return NextResponse.json({ configured: true, result }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        configured: false,
        error: err instanceof Error ? err.message : "Unexpected error",
      },
      { status: 200 }
    );
  }
}
