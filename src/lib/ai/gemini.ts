import "server-only";
import { serverEnv } from "@/lib/env";

/** One piece of the user turn: plain text, or a file (PDF/image) sent inline as base64. */
export type Part = { text: string } | { inlineData: { mimeType: string; data: string } };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Rate gate: request starts are spaced by GEMINI_MIN_INTERVAL_MS so parallel work (4 documents per
// submission) never bursts past the per-minute quota.
// shortcut: the gate is per server instance; if many Vercel instances run at once and still hit 429s, move it to a shared store (e.g. Upstash).
let queue: Promise<void> = Promise.resolve();
let lastStart = 0;
function waitTurn(): Promise<void> {
  const turn = queue.then(async () => {
    const wait = lastStart + serverEnv.geminiMinIntervalMs() - Date.now();
    if (wait > 0) await sleep(wait);
    lastStart = Date.now();
  });
  queue = turn.catch(() => {});
  return turn;
}

/** Google's 429 says how long to wait ("RetryInfo.retryDelay": "31s"); use it when present. */
function retryAfterMs(err: unknown): number | null {
  const details = (err as { error?: { details?: { "@type"?: string; retryDelay?: string }[] } })?.error?.details ?? [];
  const delay = details.find((d) => d["@type"]?.endsWith("RetryInfo"))?.retryDelay;
  const s = delay ? parseFloat(delay) : NaN;
  return Number.isFinite(s) ? s * 1000 + 500 : null;
}

/**
 * Calls Gemini and returns its JSON answer, constrained to `schema`. Retries rate limits (429) and
 * transient server errors up to 4 times, waiting as long as Google asks (capped at 60 s per wait).
 */
export async function generateJson<T>(o: { system: string; parts: Part[]; schema: object }): Promise<T> {
  const key = serverEnv.geminiKey();
  const model = serverEnv.geminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: o.system }] },
    contents: [{ role: "user", parts: o.parts }],
    generationConfig: { temperature: 0, responseMimeType: "application/json", responseJsonSchema: o.schema },
  });

  for (let attempt = 0; ; attempt++) {
    await waitTurn();
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key }, body, signal: AbortSignal.timeout(120_000) });
    if (res.ok) {
      const j = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] }; finishReason?: string }[]; promptFeedback?: { blockReason?: string } };
      const text = j.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("");
      if (!text) throw new Error(`Gemini returned no answer (${j.candidates?.[0]?.finishReason ?? j.promptFeedback?.blockReason ?? "empty response"})`);
      return JSON.parse(text) as T;
    }
    const err = await res.json().catch(() => null);
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      await sleep(Math.min(60_000, retryAfterMs(err) ?? 5_000 * 2 ** attempt));
      continue;
    }
    const msg = (err as { error?: { message?: string } } | null)?.error?.message ?? res.statusText;
    throw new Error(`Gemini ${res.status}: ${msg}`.slice(0, 300));
  }
}
