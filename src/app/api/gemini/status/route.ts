import { NextResponse } from "next/server";
import { getGeminiKeyInfo, PRIMARY_GEMINI_MODEL } from "@/lib/geminiServer";

export async function GET() {
  const info = getGeminiKeyInfo();
  return NextResponse.json({
    connected: info.configured,
    provider: info.provider,
    model: info.configured ? PRIMARY_GEMINI_MODEL : "local-mock",
  });
}
