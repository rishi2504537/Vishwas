import { scoreSignals, type SignalScores, type VerdictLabel } from "@/lib/scoring";

export type TextHighlight = {
  start: number;
  end: number;
  type: "repetitive";
};

export type AnalyzeTextResult = {
  score: number;
  label: VerdictLabel;
  reasons: string[];
  uncertainty: {
    score: number;
    level: "Low" | "Moderate" | "High";
    note: string;
  };
  signals: SignalScores;
  highlights: TextHighlight[];
};

type Token = {
  value: string;
  start: number;
  end: number;
};

const CONNECTORS = new Set([
  "moreover",
  "furthermore",
  "therefore",
  "however",
  "consequently",
  "additionally",
  "thus",
  "hence",
]);

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function tokenizeWithIndices(text: string): Token[] {
  const tokens: Token[] = [];
  const pattern = /[A-Za-z0-9']+/g;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    const value = match[0].toLowerCase();
    tokens.push({ value, start, end: start + match[0].length });
  }
  return tokens;
}

function splitSentences(text: string): string[] {
  return text
    .split(/[.!?]+/g)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
}

function computeSentenceUniformity(sentences: string[]): number {
  if (sentences.length <= 1) return 1;
  const lengths = sentences.map((sentence) => sentence.split(/\s+/).filter(Boolean).length).filter((n) => n > 0);
  if (lengths.length <= 1) return 1;

  const mean = lengths.reduce((sum, current) => sum + current, 0) / lengths.length;
  if (mean <= 0) return 1;

  const variance = lengths.reduce((sum, current) => sum + (current - mean) ** 2, 0) / lengths.length;
  const stdDev = Math.sqrt(variance);
  const coefficientOfVariation = stdDev / mean;

  return clamp(1 - coefficientOfVariation / 0.75, 0, 1);
}

function computeRepetition(tokens: Token[]): { ratio: number; highlights: TextHighlight[] } {
  if (tokens.length < 2) return { ratio: 0, highlights: [] };

  const counts = new Map<string, number>();
  const occurrences = new Map<string, Array<{ start: number; end: number }>>();

  for (let i = 0; i < tokens.length - 1; i += 1) {
    const first = tokens[i];
    const second = tokens[i + 1];
    const bigram = `${first.value} ${second.value}`;

    counts.set(bigram, (counts.get(bigram) ?? 0) + 1);

    const spans = occurrences.get(bigram) ?? [];
    spans.push({ start: first.start, end: second.end });
    occurrences.set(bigram, spans);
  }

  let repeatedBigramInstances = 0;
  const highlights: TextHighlight[] = [];

  for (const [bigram, count] of counts.entries()) {
    if (count > 1) {
      repeatedBigramInstances += count;
      const spans = occurrences.get(bigram) ?? [];
      for (const span of spans.slice(0, 2)) {
        highlights.push({ ...span, type: "repetitive" });
      }
    }
  }

  const totalBigrams = tokens.length - 1;
  const ratio = clamp(repeatedBigramInstances / Math.max(totalBigrams, 1), 0, 1);

  highlights.sort((a, b) => a.start - b.start);
  return { ratio, highlights: highlights.slice(0, 8) };
}

function computeConnectorScore(tokens: Token[]): number {
  if (tokens.length === 0) return 0;
  const connectorCount = tokens.reduce((sum, token) => (CONNECTORS.has(token.value) ? sum + 1 : sum), 0);
  const ratio = connectorCount / tokens.length;
  return clamp(ratio / 0.035, 0, 1);
}

function computeLexicalDiversity(tokens: Token[]): number {
  if (tokens.length === 0) return 0;

  // MATTR (moving-average type-token ratio) is less biased by passage length than plain TTR.
  const windowSize = Math.max(20, Math.min(50, tokens.length));
  if (tokens.length <= windowSize) {
    const unique = new Set(tokens.map((token) => token.value));
    return clamp(unique.size / tokens.length, 0, 1);
  }

  const step = tokens.length > 600 ? 2 : 1;
  let total = 0;
  let count = 0;

  for (let i = 0; i <= tokens.length - windowSize; i += step) {
    const window = tokens.slice(i, i + windowSize);
    const unique = new Set(window.map((token) => token.value)).size;
    total += unique / windowSize;
    count += 1;
  }

  return clamp(total / Math.max(count, 1), 0, 1);
}

export function analyzeText(text: string): AnalyzeTextResult {
  const tokens = tokenizeWithIndices(text);
  const sentences = splitSentences(text);
  const wordCount = tokens.length;

  const repetitionInfo = computeRepetition(tokens);
  const lexicalDiversity = computeLexicalDiversity(tokens);
  const signals: SignalScores = {
    repetition: repetitionInfo.ratio,
    uniformity: computeSentenceUniformity(sentences),
    connectors: computeConnectorScore(tokens),
    lexicalDiversity,
  };

  const scored = scoreSignals(signals, wordCount);

  return {
    score: scored.score,
    label: scored.label,
    reasons: scored.reasons,
    uncertainty: scored.uncertainty,
    signals: {
      repetition: Number(signals.repetition.toFixed(2)),
      uniformity: Number(signals.uniformity.toFixed(2)),
      connectors: Number(signals.connectors.toFixed(2)),
      lexicalDiversity: Number(signals.lexicalDiversity.toFixed(2)),
    },
    highlights: repetitionInfo.highlights,
  };
}
