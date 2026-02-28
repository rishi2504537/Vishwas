export const MIN_WORDS = 80;
export const MAX_CHARS = 20_000;

export type ValidVerifyPayload = {
  text: string;
  wordCount: number;
};

type ValidationResult =
  | {
      ok: true;
      data: ValidVerifyPayload;
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

export function validateVerifyPayload(payload: unknown): ValidationResult {
  if (!payload || typeof payload !== "object") {
    return { ok: false, status: 400, error: "Invalid JSON payload." };
  }

  const text = "text" in payload ? (payload as { text?: unknown }).text : undefined;
  if (typeof text !== "string") {
    return { ok: false, status: 400, error: 'Request must include a "text" field.' };
  }

  const normalized = text.trim();
  if (!normalized) {
    return { ok: false, status: 400, error: "Text is required." };
  }

  if (normalized.length > MAX_CHARS) {
    return { ok: false, status: 413, error: `Text exceeds max length of ${MAX_CHARS} characters.` };
  }

  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  if (wordCount < MIN_WORDS) {
    return { ok: false, status: 422, error: `Please provide at least ${MIN_WORDS} words.` };
  }

  return {
    ok: true,
    data: {
      text: normalized,
      wordCount,
    },
  };
}
