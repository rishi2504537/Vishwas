import Link from "next/link";
import { ShieldCheck, Zap, Eye, Cpu, FileText, ArrowRight } from "lucide-react";

const capabilities = [
  {
    icon: FileText,
    title: "Text Authenticity Analysis",
    description: "Evaluate linguistic and structural signals to estimate whether content appears human-authored.",
    color: "#2563eb",
  },
  {
    icon: Cpu,
    title: "API-First Architecture",
    description: "Frontend and backend are integrated in one Next.js stack for deployable hackathon demos.",
    color: "#0ea5e9",
  },
  {
    icon: Eye,
    title: "Explainable Results",
    description: "Every score includes signal-level insights so teams can justify and communicate decisions quickly.",
    color: "#14b8a6",
  },
  {
    icon: Zap,
    title: "Rapid Workflow",
    description: "Built for production speed with lightweight UI interactions and fast response experience.",
    color: "#22c55e",
  },
];

export default function AboutPage() {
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
          <ShieldCheck size={14} color="#38bdf8" />
          <span style={{ fontSize: "0.78rem", color: "#cbd5e1", fontWeight: 600 }}>About Vishwas</span>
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
          Professional Authenticity Scoring for Real-World Content
        </h1>

        <p style={{ color: "#cbd5e1", lineHeight: 1.75, fontSize: "1rem", maxWidth: "780px" }}>
          Vishwas is designed as a market-ready interface for publishers, moderation teams, and digital platforms that
          need a faster first-pass view of content authenticity. It focuses on clarity, speed, and operational usability
          rather than experimental UI noise.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {capabilities.map((item) => {
          const Icon = item.icon;
          return (
            <article
              key={item.title}
              className="rounded-2xl p-6"
              style={{
                backgroundColor: "rgba(8,15,32,0.76)",
                border: "1px solid rgba(148,163,184,0.16)",
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: `${item.color}20`,
                  border: `1px solid ${item.color}4A`,
                }}
              >
                <Icon size={20} color={item.color} />
              </div>
              <h2 style={{ fontSize: "1.04rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.5rem" }}>
                {item.title}
              </h2>
              <p style={{ fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.68 }}>{item.description}</p>
            </article>
          );
        })}
      </section>

      <section
        className="rounded-2xl p-7 mb-8"
        style={{
          border: "1px solid rgba(56,189,248,0.22)",
          background: "linear-gradient(130deg, rgba(37,99,235,0.14), rgba(2,6,23,0.45))",
        }}
      >
        <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.7rem" }}>
          Design Principles
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            "Professional visual consistency across all pages",
            "Readable confidence signals for non-technical teams",
            "Clear path to extend from text to multimodal verification",
          ].map((point) => (
            <li
              key={point}
              style={{
                fontSize: "0.88rem",
                color: "#cbd5e1",
                lineHeight: 1.6,
                padding: "10px 12px",
                borderRadius: "10px",
                backgroundColor: "rgba(15,23,42,0.58)",
                border: "1px solid rgba(148,163,184,0.14)",
              }}
            >
              {point}
            </li>
          ))}
        </ul>
      </section>

      <div className="flex justify-center">
        <Link
          href="/verify-text"
          className="inline-flex items-center gap-2"
          style={{
            padding: "12px 24px",
            borderRadius: "12px",
            border: "1px solid rgba(56,189,248,0.35)",
            background: "linear-gradient(135deg, #2563eb, #0ea5e9)",
            color: "#f8fafc",
            fontSize: "0.92rem",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Open Verification Workspace
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
