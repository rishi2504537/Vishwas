import Link from "next/link";
import { BookOpenCheck, ShieldCheck, TriangleAlert, Wrench } from "lucide-react";

const signals = [
  {
    title: "Repetition Ratio",
    body: "Tracks repeated phrase patterns (bigrams). High repetition can indicate templated generation.",
  },
  {
    title: "Sentence Uniformity",
    body: "Measures sentence-length variance. Extremely uniform sentence lengths often look machine-regular.",
  },
  {
    title: "Connector Overuse",
    body: "Checks how often transition words appear. Repeated formal connectors can inflate AI-like patterns.",
  },
];

const limits = [
  "This is a heuristic MVP, not a forensic truth engine.",
  "Scores should support moderation decisions, not replace manual review.",
  "Short or highly technical passages can produce less stable confidence scores.",
];

const futureWork = [
  "Add an ML classifier trained on mixed-domain datasets.",
  "Calibrate thresholds by language/domain profile.",
  "Extend pipeline to image and multimodal authenticity checks.",
];

export default function HowItWorksPage() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 md:px-10 py-14">
      <section
        className="rounded-3xl p-8 md:p-10 mb-8"
        style={{
          backgroundColor: "rgba(15,23,42,0.78)",
          border: "1px solid rgba(148,163,184,0.18)",
          boxShadow: "0 14px 40px rgba(2,6,23,0.35)",
        }}
      >
        <div
          className="inline-flex items-center gap-2 mb-5"
          style={{
            padding: "7px 13px",
            borderRadius: "999px",
            backgroundColor: "rgba(14,165,233,0.12)",
            border: "1px solid rgba(56,189,248,0.35)",
          }}
        >
          <BookOpenCheck size={14} color="#38bdf8" />
          <span style={{ fontSize: "0.78rem", color: "#cbd5e1", fontWeight: 600 }}>How It Works</span>
        </div>

        <h1
          style={{
            fontSize: "clamp(1.9rem, 3.6vw, 2.9rem)",
            fontWeight: 800,
            color: "#f8fafc",
            letterSpacing: "-0.025em",
            marginBottom: "0.95rem",
          }}
        >
          Explainable Verification Signals
        </h1>

        <p style={{ color: "#cbd5e1", lineHeight: 1.75, fontSize: "1rem", maxWidth: "780px" }}>
          Vishwas uses transparent, rule-based scoring for fast hackathon-ready verification. Each result includes
          interpretable signals and reasons.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        {signals.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl p-6"
            style={{
              backgroundColor: "rgba(8,15,32,0.76)",
              border: "1px solid rgba(148,163,184,0.16)",
            }}
          >
            <h2 style={{ fontSize: "1.04rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>
              {item.title}
            </h2>
            <p style={{ fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.68 }}>{item.body}</p>
          </article>
        ))}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <article
          className="rounded-2xl p-6"
          style={{
            backgroundColor: "rgba(8,15,32,0.76)",
            border: "1px solid rgba(148,163,184,0.16)",
          }}
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <TriangleAlert size={15} color="#fbbf24" />
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#e2e8f0" }}>Limitations</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {limits.map((item) => (
              <li key={item} style={{ fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.6 }}>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article
          className="rounded-2xl p-6"
          style={{
            backgroundColor: "rgba(8,15,32,0.76)",
            border: "1px solid rgba(148,163,184,0.16)",
          }}
        >
          <div className="inline-flex items-center gap-2 mb-3">
            <Wrench size={15} color="#38bdf8" />
            <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "#e2e8f0" }}>Future Work</h3>
          </div>
          <ul className="flex flex-col gap-2">
            {futureWork.map((item) => (
              <li key={item} style={{ fontSize: "0.88rem", color: "#cbd5e1", lineHeight: 1.6 }}>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section
        className="rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        style={{
          border: "1px solid rgba(56,189,248,0.22)",
          background: "linear-gradient(130deg, rgba(37,99,235,0.14), rgba(2,6,23,0.45))",
        }}
      >
        <div className="inline-flex items-center gap-2">
          <ShieldCheck size={16} color="#38bdf8" />
          <p style={{ color: "#cbd5e1", fontSize: "0.9rem" }}>
            Always combine automated scoring with editorial or moderation review.
          </p>
        </div>
        <Link
          href="/verify-text"
          className="inline-flex items-center gap-2 no-underline px-4 py-2 rounded-md text-sm font-extrabold text-white border border-sky-400/35 bg-[#0b1f4d] hover:-translate-y-0.5 transition duration-200"
        >
          Open Verifier
        </Link>
      </section>
    </div>
  );
}
