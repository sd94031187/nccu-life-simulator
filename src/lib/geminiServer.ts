/**
 * 伺服器端 Google Gemini API 呼叫共用模組
 * 統一使用 generativelanguage.googleapis.com 並自動依序嘗試最新可用的 Gemini Flash 模型
 */

export const PRIMARY_GEMINI_MODEL = "gemini-flash-latest";

export function getGeminiKeyInfo() {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || "";
  if (!apiKey) {
    return { configured: false as const, apiKey: "", provider: "none" as const };
  }
  return { configured: true as const, apiKey, provider: "google-gemini" as const };
}

function getCandidateEndpoints(apiKey: string): Array<{ model: string; url: string }> {
  const encoded = encodeURIComponent(apiKey);
  const models = [
    "gemini-flash-latest",
    "gemini-3.8-flash",
    "gemini-3.6-flash",
    "gemini-3.5-flash",
  ];
  return models.map((model) => ({
    model,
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

  for (const { model, url } of endpoints) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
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
    }
  }

  return { ok: false, error: lastError };
}
