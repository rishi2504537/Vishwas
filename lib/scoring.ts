export type SignalScores = {
  repetition: number;
  uniformity: number;
  connectors: number;
  lexicalDiversity: number;
};

export type VerdictLabel = "Human-leaning" | "AI-leaning" | "Inconclusive";

export type ScoreOutput = {
  score: number;
  label: VerdictLabel;
  reasons: string[];
  uncertainty: {
    score: number;
    level: "Low" | "Moderate" | "High";
    note: string;
  };
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const smoothstep = (edge0: number, edge1: number, value: number) => {
  if (edge0 === edge1) return value >= edge1 ? 1 : 0;
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

const smoothPenaltyBelow = (value: number, noPenaltyAt: number, fullPenaltyAt: number) => {
  if (value >= noPenaltyAt) return 0;
  if (value <= fullPenaltyAt) return 1;
  const t = clamp((noPenaltyAt - value) / (noPenaltyAt - fullPenaltyAt), 0, 1);
  return t * t * (3 - 2 * t);
};

function moveTowardNeutral(score: number, shift: number) {
  const neutral = 50;
  if (score === neutral || shift <= 0) return score;

  const direction = neutral > score ? 1 : -1;
  return score + direction * Math.min(Math.abs(neutral - score), shift);
}

export function scoreSignals(signals: SignalScores, wordCount: number): ScoreOutput {
  const repetitionPressure = smoothstep(0.08, 0.35, signals.repetition);
  const uniformityPressure = smoothstep(0.5, 0.82, signals.uniformity);
  const connectorPressure = smoothstep(0.24, 0.78, signals.connectors);
  const lexicalPressure = smoothPenaltyBelow(signals.lexicalDiversity, 0.58, 0.38);

  const repetitionPenalty = repetitionPressure * 30;
  const uniformityPenalty = uniformityPressure * 46;
  const connectorPenalty = connectorPressure * 12;
  const lexicalPenalty = lexicalPressure * 30;

  const totalPenalty = repetitionPenalty + uniformityPenalty + connectorPenalty + lexicalPenalty;
  const baseScore = Math.round(clamp(100 - totalPenalty, 1, 99));

  // Short text reduces confidence, so shift toward neutral with a smooth rather than abrupt adjustment.
  const shortTextFactor = clamp((170 - wordCount) / 120, 0, 1);
  const confidenceDampener = shortTextFactor * 12;
  const score = Math.round(clamp(moveTowardNeutral(baseScore, confidenceDampener), 1, 99));

  const aiEvidence = clamp(
    repetitionPressure * 0.3 + uniformityPressure * 0.37 + connectorPressure * 0.11 + lexicalPressure * 0.22,
    0,
    1,
  );

  const humanEvidence = clamp(
    (1 - repetitionPressure) * 0.28 +
      (1 - uniformityPressure) * 0.35 +
      (1 - connectorPressure) * 0.11 +
      signals.lexicalDiversity * 0.26,
    0,
    1,
  );

  const distanceFromNeutral = Math.abs(score - 50);
  const neutrality = 1 - distanceFromNeutral / 50;
  const signalConflict = 1 - Math.abs(aiEvidence - humanEvidence);
  const uncertaintyScore = clamp(neutrality * 0.45 + signalConflict * 0.4 + shortTextFactor * 0.35, 0, 1);

  let label: VerdictLabel = "Inconclusive";
  const evidenceGap = aiEvidence - humanEvidence;
  if (uncertaintyScore < 0.62) {
    if (evidenceGap > 0.12) label = "AI-leaning";
    else if (evidenceGap < -0.12) label = "Human-leaning";
  }

  const reasons: string[] = [];
  if (signals.repetition > 0.22) reasons.push("Repeated phrase patterns are elevated.");
  if (signals.uniformity > 0.6) reasons.push("Sentence lengths are unusually uniform for this passage.");
  if (signals.connectors > 0.45) reasons.push("Connector word usage is higher than expected.");
  if (signals.lexicalDiversity < 0.5) reasons.push("Lexical diversity is lower than expected for natural writing.");
  if (wordCount < 150) reasons.push("Short input length lowers confidence and can produce mixed outcomes.");
  if (reasons.length === 0) reasons.push("Low repetition and balanced lexical diversity detected.");
  if (label === "Inconclusive") reasons.push("High-quality AI or edited content may appear human-like.");
  reasons.push("Use this score as decision support alongside manual review.");

  const uncertaintyLevel: "Low" | "Moderate" | "High" =
    uncertaintyScore >= 0.7 ? "High" : uncertaintyScore >= 0.4 ? "Moderate" : "Low";

  const uncertaintyNote =
    wordCount < 150
      ? "Short text length reduces certainty; result should be treated as directional."
      : signalConflict > 0.6
        ? "Signals are conflicting; use this outcome with manual verification."
        : "Confidence is signal-based and should be combined with human review.";

  return {
    score,
    label,
    reasons,
    uncertainty: {
      score: Number(uncertaintyScore.toFixed(2)),
      level: uncertaintyLevel,
      note: uncertaintyNote,
    },
  };
}
