"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Loader2, ScanSearch, ShieldCheck } from "lucide-react";
import ResultCard, { type VerifyApiResponse } from "@/components/ResultCard";

type VerifyApiError = {
  ok: false;
  error: string;
};

export default function VerifyPage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<VerifyApiResponse | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");

  const wordCount = useMemo(() => (text.trim() ? text.trim().split(/\s+/).length : 0), [text]);

  const handleVerify = async () => {
    if (!text.trim()) {
      setError("Please provide text for analysis.");
      return;
    }

    setError("");
    setResult(null);
    setIsAnalyzing(true);

    try {
      const response = await fetch("/api/verify-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });

      const payload = (await response.json()) as VerifyApiResponse | VerifyApiError;

      if (!response.ok || !payload.ok) {
        setError(payload.ok ? "Unable to verify right now." : payload.error || "Unable to verify right now.");
        return;
      }

      setResult(payload);
    } catch {
      setError("Network error while contacting verification API.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setText("");
    setResult(null);
    setError("");
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 md:px-10 py-14">
      <div className="text-center mb-8">
        <h1
          style={{
            fontSize: "clamp(1.85rem, 3.5vw, 2.8rem)",
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "-0.025em",
            marginBottom: "0.65rem",
          }}
        >
          Verification Workspace
        </h1>
        <p style={{ fontSize: "1rem", color: "#cbd5e1", lineHeight: 1.65 }}>
          Verify text content with explainable confidence scoring.
        </p>
      </div>

      <div
        className="rounded-2xl p-6 md:p-8 mb-6"
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.8)",
          border: "1px solid rgba(148,163,184,0.18)",
        }}
      >
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <span style={{ fontSize: "0.84rem", color: "#cbd5e1", fontWeight: 600 }}>Text Input</span>
          <div className="flex items-center gap-3">
            <span style={{ fontSize: "0.78rem", color: "#94a3b8" }}>
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </span>
            {text.length > 0 && (
              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1"
                style={{
                  padding: "4px 10px",
                  borderRadius: "7px",
                  border: "1px solid rgba(148,163,184,0.28)",
                  backgroundColor: "transparent",
                  color: "#94a3b8",
                  fontSize: "0.78rem",
                  cursor: "pointer",
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <textarea
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (error) setError("");
          }}
          placeholder="Paste article, report, social post, or long-form text for authenticity analysis..."
          rows={11}
          style={{
            width: "100%",
            resize: "vertical",
            borderRadius: "12px",
            padding: "16px",
            color: "#e2e8f0",
            border: error ? "1px solid rgba(248,113,113,0.45)" : "1px solid rgba(148,163,184,0.22)",
            backgroundColor: "rgba(2,6,23,0.55)",
            fontSize: "0.93rem",
            lineHeight: 1.7,
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        {error && (
          <div
            className="flex items-center gap-2 mt-3 px-4 py-3 rounded-lg"
            style={{
              backgroundColor: "rgba(239,68,68,0.12)",
              border: "1px solid rgba(248,113,113,0.3)",
            }}
          >
            <AlertTriangle size={15} color="#f87171" />
            <span style={{ fontSize: "0.84rem", color: "#fecaca" }}>{error}</span>
          </div>
        )}

        <div className="flex justify-center mt-6">
          <button
            onClick={handleVerify}
            disabled={isAnalyzing}
            className="inline-flex items-center gap-2"
            style={{
              padding: "12px 30px",
              borderRadius: "11px",
              border: "1px solid rgba(56,189,248,0.36)",
              background: isAnalyzing
                ? "rgba(37,99,235,0.35)"
                : "linear-gradient(135deg, rgba(37,99,235,1), rgba(14,165,233,1))",
              color: "#f8fafc",
              fontSize: "0.92rem",
              fontWeight: 700,
              cursor: isAnalyzing ? "not-allowed" : "pointer",
              opacity: isAnalyzing ? 0.8 : 1,
              boxShadow: isAnalyzing ? "none" : "0 10px 26px rgba(14,165,233,0.28)",
            }}
          >
            {isAnalyzing ? (
              <>
                <Loader2 size={17} className="animate-spin" />
                Running Analysis...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Verify Authenticity
              </>
            )}
          </button>
        </div>
      </div>

      {isAnalyzing && <LoadingSkeleton />}
      {result && !isAnalyzing && <ResultCard result={result} sourceText={text} />}

      <div
        className="mt-8 rounded-xl px-4 py-3 flex items-center gap-2"
        style={{
          backgroundColor: "rgba(15,23,42,0.62)",
          border: "1px solid rgba(148,163,184,0.16)",
        }}
      >
        <ScanSearch size={16} color="#38bdf8" />
        <p style={{ fontSize: "0.8rem", color: "#94a3b8", lineHeight: 1.55 }}>
          Disclaimer: input text is not stored. Score is heuristic and should be combined with manual review.
        </p>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div
      className="rounded-2xl p-6 mb-6"
      style={{
        backgroundColor: "rgba(15,23,42,0.78)",
        border: "1px solid rgba(148,163,184,0.18)",
      }}
    >
      <div className="flex items-center gap-3 mb-5">
        <Loader2 className="animate-spin" size={20} color="#38bdf8" />
        <div>
          <p style={{ color: "#e2e8f0", fontSize: "0.95rem", fontWeight: 600 }}>Processing verification signals</p>
          <p style={{ color: "#94a3b8", fontSize: "0.82rem" }}>Running text pattern analysis</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-4 rounded bg-slate-700/50 animate-pulse" />
        <div className="h-4 rounded bg-slate-700/40 animate-pulse" />
        <div className="h-4 rounded bg-slate-700/30 animate-pulse" />
      </div>
    </div>
  );
}
