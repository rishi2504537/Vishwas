type ConfidenceBarProps = {
  score: number;
  tone: "human" | "ai" | "inconclusive";
};

export default function ConfidenceBar({ score, tone }: ConfidenceBarProps) {
  return (
    <div>
      <div
        style={{
          height: "10px",
          backgroundColor: "rgba(148,163,184,0.22)",
          borderRadius: "999px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${score}%`,
            height: "100%",
            borderRadius: "999px",
            transition: "width 0.9s ease",
            background:
              tone === "human"
                ? "linear-gradient(90deg, #16a34a, #22c55e, #4ade80)"
                : tone === "inconclusive"
                  ? "linear-gradient(90deg, #0369a1, #0ea5e9, #38bdf8)"
                  : "linear-gradient(90deg, #b45309, #f59e0b, #fbbf24)",
          }}
        />
      </div>
      <div className="flex justify-between mt-2">
        <span style={{ fontSize: "0.72rem", color: "#64748b" }}>0% AI-leaning</span>
        <span style={{ fontSize: "0.72rem", color: "#64748b" }}>100% Human-leaning</span>
      </div>
    </div>
  );
}
