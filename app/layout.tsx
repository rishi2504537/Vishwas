import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Prism from "@/components/Prism";

export const metadata: Metadata = {
  title: "Vishwas | Content Verifier",
  description: "Professional content authenticity checks for digital trust workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="relative min-h-screen overflow-x-hidden" style={{ backgroundColor: "#070d19", color: "#e2e8f0" }}>
          <div className="pointer-events-none fixed inset-0 z-0 opacity-90" aria-hidden="true">
            <Prism
              animationType="rotate"
              timeScale={0.2}
              height={3.5}
              baseWidth={5.5}
              scale={3.6}
              hueShift={0}
              colorFrequency={1}
              noise={0}
              glow={0.5}
            />
          </div>
          <div
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background:
                "radial-gradient(circle at 20% 15%, rgba(56,189,248,0.14), transparent 44%), radial-gradient(circle at 82% 18%, rgba(37,99,235,0.12), transparent 44%), linear-gradient(180deg, rgba(7,13,25,0.30) 0%, rgba(7,13,25,0.52) 58%, rgba(7,13,25,0.68) 100%)",
            }}
          />

          <div className="relative z-10 min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-24">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
