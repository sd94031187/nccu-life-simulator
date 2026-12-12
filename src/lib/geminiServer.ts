/**
 * 伺服器端 Google Gemini API 呼叫共用模組
 * 統一使用 generativelanguage.googleapis.com，優先採用低延遲 gemini-flash-lite-latest（~1秒內回應）
 * 並搭配單次逾時保護與多模型自動備援，避免雲端 Serverless 環境發生 504 Timeout
 */

export const PRIMARY_GEMINI_MODEL = "gemini-flash-lite-latest";

export function getGeminiKeyInfo() {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || "";
  if (!apiKey) {
    return { configured: false as const, apiKey: "", provider: "none" as const };
  }
  return { configured: true as const, apiKey, provider: "google-gemini" as const };
}

function getCandidateEndpoints(
  apiKey: string
): Array<{ model: string; url: string; timeoutMs: number }> {
  const encoded = encodeURIComponent(apiKey);
  const candidates = [
    { model: "gemini-flash-lite-latest", timeoutMs: 12000 },
    { model: "gemini-3.5-flash-lite", timeoutMs: 12000 },
    { model: "gemini-3.1-flash-lite", timeoutMs: 12000 },
    { model: "gemini-flash-latest", timeoutMs: 18000 },
  ];
  return candidates.map(({ model, timeoutMs }) => ({
    model,
    timeoutMs,
    url: `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encoded}`,
  }));
}

function extractJsonObject(rawText: string): Record<string, unknown> | null {
  const trimmed = rawText.trim();
  const fenced = trimmed.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(fenced) as Record<string, unknown>;
  } catch {
    const start = fenced.indexOf("{");
    const end = fenced.lastIndexOf("}");
    if (start !== -1 && end > start) {
      try {
        return JSON.parse(fenced.slice(start, end + 1)) as Record<string, unknown>;
      } catch {
        return null;
      }
    }
    return null;
  }
}

export async function callGeminiJson(
  prompt: string,
  temperature = 0.85
): Promise<
  { ok: true; data: Record<string, unknown>; model: string } | { ok: false; error: string }
> {
  const { configured, apiKey } = getGeminiKeyInfo();
  if (!configured) {
    return { ok: false, error: "GEMINI_API_KEY not configured" };
  }

  const endpoints = getCandidateEndpoints(apiKey);
  let lastError = "Unknown Gemini error";

  for (const { model, url, timeoutMs } of endpoints) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature,
            responseMimeType: "application/json",
          },
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        lastError = `${model} HTTP ${res.status}: ${errBody.slice(0, 180)}`;
        continue;
      }

      const payload = await res.json();
      const rawText: string | undefined =
        payload?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!rawText) {
        lastError = `${model}: Empty response`;
        continue;
      }

      const parsed = extractJsonObject(rawText);
      if (!parsed) {
        lastError = `${model}: Failed to parse JSON`;
        continue;
      }

      return { ok: true, data: parsed, model };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    } finally {
      clearTimeout(timer);
    }
  }

  return { ok: false, error: lastError };
}
