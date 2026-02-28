import Link from "next/link";
import { ClipboardPaste, ScanSearch, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";
import SplitText from "./SplitText";
import TextType from "./TextType";

const steps = [
  {
    icon: ClipboardPaste,
    number: "01",
    title: "Provide Input",
    description: "Paste written content for authenticity evaluation.",
    accent: "#2563eb",
  },
  {
    icon: ScanSearch,
    number: "02",
    title: "Run Analysis",
    description: "Vishwas evaluates structural, linguistic, and consistency signals in seconds.",
    accent: "#0ea5e9",
  },
  {
    icon: BarChart3,
    number: "03",
    title: "Review Confidence",
    description: "Get a clear confidence score with explainable signals for confident decisions.",
    accent: "#14b8a6",
  },
];

const trustPoints = [
  "Fast response times",
  "Designed for editorial workflows",
  "Clear explainable scoring",
];

export default function LandingPage() {
  return (
    <div className="w-full">
      <section
        className="relative w-full flex flex-col items-center justify-center px-6 py-24 md:py-32 text-center overflow-hidden"
        style={{ minHeight: "78vh" }}
      >
        <div className="relative z-10 max-w-5xl mx-auto">
          <div
            className="inline-flex items-center gap-2 mb-8"
            style={{
              padding: "7px 14px",
              borderRadius: "999px",
              border: "1px solid rgba(56,189,248,0.35)",
              backgroundColor: "rgba(14,165,233,0.10)",
            }}
          >
            <CheckCircle2 size={14} color="#38bdf8" />
            <span style={{ fontSize: "0.78rem", color: "#cbd5e1", fontWeight: 600, letterSpacing: "0.03em" }}>
              Built for high-trust verification teams
            </span>
          </div>

          <div className="mb-2">
            <SplitText
              text="VISHWAS"
              className="font-extrabold text-slate-100 tracking-[-0.03em] leading-none text-[clamp(3.1rem,7vw,5.8rem)]"
              delay={45}
              duration={1.1}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 34 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.1}
              rootMargin="-80px"
              textAlign="center"
              tag="h1"
            />
          </div>

          <h2
            className="max-w-4xl mx-auto"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3rem)",
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "#f8fafc",
              marginBottom: "1.25rem",
            }}
          >
            Professional Content Authenticity Checks
          </h2>

          <p
            className="max-w-2xl mx-auto"
            style={{
              fontSize: "clamp(1rem, 1.9vw, 1.14rem)",
              color: "#cbd5e1",
              lineHeight: 1.75,
              marginBottom: "2.2rem",
            }}
          >
            Evaluate whether content appears human-authored or machine-generated with a fast,
            readable scoring interface designed for real market use.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/verify-text"
              className="group inline-flex items-center gap-2"
              style={{
                padding: "12px 24px",
                borderRadius: "12px",
                border: "1px solid rgba(56,189,248,0.35)",
                background: "linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)",
                color: "#f8fafc",
                fontSize: "0.94rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 10px 28px rgba(14,165,233,0.26)",
              }}
            >
              Start Verification
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>

            <Link
              href="/about"
              style={{
                padding: "12px 20px",
                borderRadius: "12px",
                border: "1px solid rgba(148,163,184,0.28)",
                backgroundColor: "rgba(15,23,42,0.72)",
                color: "#cbd5e1",
                fontSize: "0.92rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Learn Platform Details
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-5">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2"
                style={{ fontSize: "0.82rem", color: "#94a3b8" }}
              >
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "999px",
                    backgroundColor: "#38bdf8",
                    boxShadow: "0 0 8px rgba(56,189,248,0.5)",
                  }}
                />
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-6 md:px-12 lg:px-20 pb-20">
        <div
          className="max-w-6xl mx-auto rounded-3xl p-8 md:p-10"
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.72)",
            border: "1px solid rgba(148,163,184,0.17)",
            backdropFilter: "blur(8px)",
          }}
        >
          <div className="text-center mb-12">
            <p
              style={{
                fontSize: "0.76rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#38bdf8",
                marginBottom: "0.8rem",
              }}
            >
              How It Works
            </p>
            <TextType
              as="h2"
              className="font-bold tracking-[-0.02em]"
              style={{
                fontSize: "clamp(1.55rem, 3vw, 2.3rem)",
                color: "#f8fafc",
              }}
              text="Three steps to authentic content checks"
              typingSpeed={62}
              pauseDuration={1200}
              deletingSpeed={40}
              loop={false}
              showCursor
              cursorCharacter="_"
              variableSpeedEnabled={false}
              cursorBlinkDuration={0.5}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="rounded-2xl p-6 h-full"
                  style={{
                    backgroundColor: "rgba(8,15,32,0.74)",
                    border: "1px solid rgba(148,163,184,0.16)",
                    boxShadow: "0 8px 24px rgba(2,6,23,0.25)",
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${step.accent}24`,
                        border: `1px solid ${step.accent}4A`,
                      }}
                    >
                      <Icon size={20} color={step.accent} />
                    </div>
                    <span style={{ fontSize: "1.7rem", fontWeight: 800, color: "rgba(148,163,184,0.28)" }}>
                      {step.number}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.04rem", fontWeight: 700, color: "#e2e8f0", marginBottom: "0.48rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.9rem", color: "#94a3b8", lineHeight: 1.7 }}>{step.description}</p>
                </article>
              );
            })}
          </div>

          <div
            className="mt-10 rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            style={{
              border: "1px solid rgba(56,189,248,0.25)",
              background: "linear-gradient(120deg, rgba(37,99,235,0.15), rgba(15,23,42,0.45))",
            }}
          >
          <p style={{ color: "#cbd5e1", fontSize: "0.92rem", lineHeight: 1.65 }}>
              Ready for deployment workflows: consistent UI, transparent score presentation, and API-driven text
              verification.
          </p>
            <Link
              href="/verify-text"
              className="inline-flex items-center gap-2 shrink-0"
              style={{
                padding: "10px 18px",
                borderRadius: "10px",
                border: "1px solid rgba(56,189,248,0.36)",
                backgroundColor: "rgba(2,6,23,0.55)",
                color: "#e2e8f0",
                fontSize: "0.86rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Go To Verify
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
