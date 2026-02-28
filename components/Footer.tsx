import { ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="w-full px-4 md:px-8 lg:px-12 py-7"
      style={{
        borderTop: "1px solid rgba(148, 163, 184, 0.16)",
        backgroundColor: "rgba(7, 13, 25, 0.78)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} color="#38bdf8" />
          <span style={{ fontSize: "0.82rem", color: "#cbd5e1", fontWeight: 600 }}>VISHWAS</span>
          <span style={{ fontSize: "0.78rem", color: "#64748b" }}>Content Authenticity Platform</span>
        </div>

        <p style={{ fontSize: "0.8rem", color: "#94a3b8", textAlign: "center" }}>
          Built for trustworthy content checks with explainable text verification
        </p>

        <p style={{ fontSize: "0.78rem", color: "#64748b" }}>Copyright 2026 Vishwas</p>
      </div>
    </footer>
  );
}
