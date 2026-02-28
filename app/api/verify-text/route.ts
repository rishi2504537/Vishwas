import { NextRequest, NextResponse } from "next/server";
import { analyzeText } from "@/lib/analyzeText";
import { validateVerifyPayload } from "@/lib/validators";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 25;

type RateLimitEntry = {
  count: number;
  windowStart: number;
};

const globalForRateLimit = globalThis as typeof globalThis & {
  verifyRateLimitStore?: Map<string, RateLimitEntry>;
};

const rateLimitStore = globalForRateLimit.verifyRateLimitStore ?? new Map<string, RateLimitEntry>();
globalForRateLimit.verifyRateLimitStore = rateLimitStore;

function getClientIp(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(clientIp: string) {
  const now = Date.now();
  const current = rateLimitStore.get(clientIp);
  if (!current || now - current.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(clientIp, { count: 1, windowStart: now });
    return { allowed: true };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - current.windowStart)) / 1000);
    return { allowed: false, retryAfterSeconds };
  }

  current.count += 1;
  rateLimitStore.set(clientIp, current);
  return { allowed: true };
}

export async function POST(request: NextRequest) {
  const startedAt = performance.now();
  const clientIp = getClientIp(request);

  const limitState = checkRateLimit(clientIp);
  if (!limitState.allowed) {
    return NextResponse.json(
      { ok: false, error: `Too many requests. Retry in ${limitState.retryAfterSeconds ?? 60} seconds.` },
      { status: 429 },
    );
  }

  try {
    const rawBody = (await request.json()) as unknown;
    const validated = validateVerifyPayload(rawBody);

    if (!validated.ok) {
      return NextResponse.json({ ok: false, error: validated.error }, { status: validated.status });
    }

    const analyzed = analyzeText(validated.data.text);
    const elapsedMs = Math.round(performance.now() - startedAt);

    console.info(
      `[verify-text] ip=${clientIp} words=${validated.data.wordCount} chars=${validated.data.text.length} elapsedMs=${elapsedMs}`,
    );

    return NextResponse.json({
      ok: true,
      score: analyzed.score,
      label: analyzed.label,
      reasons: analyzed.reasons,
      uncertainty: analyzed.uncertainty,
      signals: analyzed.signals,
      highlights: analyzed.highlights,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON request body." }, { status: 400 });
  }
}
