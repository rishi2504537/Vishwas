import { AlertTriangle, CheckCircle2, ChevronRight, CircleHelp } from "lucide-react";
import ConfidenceBar from "@/components/ConfidenceBar";

export type VerifyApiResponse = {
  ok: true;
  score: number;
  label: "Human-leaning" | "AI-leaning" | "Inconclusive";
  reasons: string[];
  uncertainty: {
    score: number;
    level: "Low" | "Moderate" | "High";
    note: string;
  };
  signals: {
    repetition: number;
    uniformity: number;
    connectors: number;
    lexicalDiversity: number;
  };
  highlights: Array<{ start: number; end: number; type: string }>;
};

type ResultCardProps = {
  result: VerifyApiResponse;
  sourceText?: string;
};

type Tone = "human" | "ai" | "inconclusive";

function resolveTone(label: VerifyApiResponse["label"]): Tone {
  if (label === "Human-leaning") return "human";
  if (label === "AI-leaning") return "ai";
  return "inconclusive";
}

export default function ResultCard({ result, sourceText }: ResultCardProps) {
  const tone = resolveTone(result.label);
  const toneColor = tone === "human" ? "#4ade80" : tone === "inconclusive" ? "#38bdf8" : "#fbbf24";

  return (
    <section
      className="rounded-2xl overflow-hidden"
      style={{
        border:
          tone === "human"
            ? "1px solid rgba(34,197,94,0.35)"
            : tone === "inconclusive"
              ? "1px solid rgba(56,189,248,0.35)"
              : "1px solid rgba(245,158,11,0.35)",
        backgroundColor: "rgba(15, 23, 42, 0.88)",
      }}
    >
      <div
        style={{
          height: "4px",
          background:
            tone === "human"
              ? "linear-gradient(90deg, #16a34a, #22c55e, #4ade80)"
              : tone === "inconclusive"
                ? "linear-gradient(90deg, #0369a1, #0ea5e9, #38bdf8)"
                : "linear-gradient(90deg, #b45309, #f59e0b, #fbbf24)",
        }}
      />

      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-7">
          <div className="flex items-center gap-3">
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                backgroundColor:
                  tone === "human"
                    ? "rgba(34,197,94,0.15)"
                    : tone === "inconclusive"
                      ? "rgba(14,165,233,0.15)"
                      : "rgba(245,158,11,0.15)",
                border:
                  tone === "human"
                    ? "1px solid rgba(34,197,94,0.32)"
                    : tone === "inconclusive"
                      ? "1px solid rgba(14,165,233,0.35)"
                      : "1px solid rgba(245,158,11,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {tone === "human" ? (
                <CheckCircle2 size={20} color="#22c55e" />
              ) : tone === "inconclusive" ? (
                <CircleHelp size={20} color="#38bdf8" />
              ) : (
                <AlertTriangle size={20} color="#f59e0b" />
              )}
            </div>
            <h2 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#f8fafc" }}>Text Verification Result</h2>
          </div>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "0.82rem",
              fontWeight: 700,
              color: toneColor,
              backgroundColor:
                tone === "human"
                  ? "rgba(34,197,94,0.12)"
                  : tone === "inconclusive"
                    ? "rgba(14,165,233,0.12)"
                    : "rgba(245,158,11,0.12)",
              border:
                tone === "human"
                  ? "1px solid rgba(34,197,94,0.3)"
                  : tone === "inconclusive"
                    ? "1px solid rgba(14,165,233,0.3)"
                    : "1px solid rgba(245,158,11,0.3)",
            }}
          >
            {result.label}
          </span>
        </div>

        <div className="mb-7">
          <div className="flex items-end justify-between mb-3 flex-wrap gap-3">
            <div>
              <p
                style={{
                  fontSize: "0.76rem",
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: "5px",
                }}
              >
                Confidence Score
              </p>
              <p style={{ fontSize: "2.8rem", fontWeight: 800, color: toneColor, lineHeight: 1 }}>
                {result.score}
                <span style={{ fontSize: "1.6rem", fontWeight: 700 }}>%</span>
              </p>
            </div>
          </div>

          <ConfidenceBar score={result.score} tone={tone} />
        </div>

        <div
          className="rounded-xl p-4 mb-5"
          style={{
            backgroundColor: "rgba(2,6,23,0.45)",
            border: "1px solid rgba(148,163,184,0.16)",
          }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "0.5rem",
            }}
          >
            Uncertainty
          </p>
          <p style={{ fontSize: "0.92rem", color: "#e2e8f0", marginBottom: "0.3rem" }}>
            {result.uncertainty.level} ({Math.round(result.uncertainty.score * 100)}%)
          </p>
          <p style={{ fontSize: "0.82rem", color: "#94a3b8", lineHeight: 1.55 }}>{result.uncertainty.note}</p>
          <p style={{ fontSize: "0.82rem", color: "#94a3b8", lineHeight: 1.55, marginTop: "0.35rem" }}>
            High-quality AI or edited content may appear human-like.
          </p>
        </div>

        <div
          className="rounded-xl p-5"
          style={{
            backgroundColor: "rgba(2,6,23,0.45)",
            border: "1px solid rgba(148,163,184,0.16)",
          }}
        >
          <p
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#94a3b8",
              marginBottom: "0.85rem",
            }}
          >
            Why this result
          </p>
          <ul className="flex flex-col gap-3">
            {result.reasons.map((reason, index) => (
              <li key={`${reason}-${index}`} className="flex items-start gap-3">
                <ChevronRight size={15} color={toneColor} style={{ marginTop: "2px" }} />
                <span style={{ fontSize: "0.9rem", color: "#cbd5e1", lineHeight: 1.6 }}>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          <Metric label="Repetition" value={result.signals.repetition} />
          <Metric label="Uniformity" value={result.signals.uniformity} />
          <Metric label="Connectors" value={result.signals.connectors} />
          <Metric label="Lexical Diversity" value={result.signals.lexicalDiversity} />
        </div>

        {sourceText && (
          <div
            className="rounded-xl p-5 mt-5"
            style={{
              backgroundColor: "rgba(2,6,23,0.45)",
              border: "1px solid rgba(148,163,184,0.16)",
            }}
          >
            <p
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#94a3b8",
                marginBottom: "0.85rem",
              }}
            >
              Highlighted Segments
            </p>
            {result.highlights.length === 0 ? (
              <p style={{ fontSize: "0.88rem", color: "#94a3b8", lineHeight: 1.6 }}>
                No high-repetition spans were detected in this input.
              </p>
            ) : (
              <ul className="flex flex-col gap-3">
                {result.highlights.slice(0, 4).map((highlight, index) => (
                  <li key={`${highlight.start}-${highlight.end}-${index}`}>
                    <p style={{ fontSize: "0.78rem", color: "#94a3b8", marginBottom: "0.25rem" }}>
                      {highlight.type} ({highlight.start}-{highlight.end})
                    </p>
                    <p style={{ fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.6 }}>
                      {snippetFromText(sourceText, highlight.start, highlight.end)}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <p className="mt-5" style={{ fontSize: "0.78rem", color: "#64748b", lineHeight: 1.55 }}>
          This score is an estimate and should be used as a decision-support signal, not a sole source of truth.
        </p>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div
      style={{
        fontSize: "0.82rem",
        color: "#94a3b8",
        border: "1px solid rgba(148,163,184,0.16)",
        backgroundColor: "rgba(2,6,23,0.45)",
        borderRadius: "10px",
        padding: "8px 10px",
      }}
    >
      {label}: {value.toFixed(2)}
    </div>
  );
}

function snippetFromText(text: string, start: number, end: number) {
  const safeStart = Math.max(0, Math.min(start, text.length));
  const safeEnd = Math.max(safeStart, Math.min(end, text.length));
  const context = 35;

  const from = Math.max(0, safeStart - context);
  const to = Math.min(text.length, safeEnd + context);
  const snippet = text.slice(from, to).replace(/\s+/g, " ").trim();

  const prefix = from > 0 ? "... " : "";
  const suffix = to < text.length ? " ..." : "";
  return `${prefix}${snippet}${suffix}`;
}
