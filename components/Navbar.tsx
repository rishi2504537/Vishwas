"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  link: string;
};

const navItems: NavItem[] = [
  { name: "Home", link: "/" },
  { name: "Verify", link: "/verify-text" },
  { name: "About", link: "/about" },
  { name: "How It Works", link: "/how-it-works" },
];

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const pathname = usePathname();

  return (
    <div className="fixed inset-x-0 z-40 w-full py-2 px-4 md:px-6">
      <div
        className="relative z-[60] mx-auto hidden w-full max-w-7xl items-center justify-between rounded-full px-4 py-2 lg:flex"
        style={{
          backgroundColor: "rgba(8,18,44,0.9)",
          border: "1px solid rgba(56,189,248,0.24)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 10px 26px rgba(2,6,23,0.45), 0 0 0 1px rgba(125,211,252,0.08) inset",
          fontFamily: "'Segoe UI', 'Trebuchet MS', system-ui, sans-serif",
        }}
      >
        <NavbarLogo />

        <div onMouseLeave={() => setHovered(null)} className="absolute inset-0 hidden flex-1 items-center justify-center space-x-2 lg:flex">
          {navItems.map((item, index) => {
            const active = pathname === item.link;
            return (
              <Link
                key={item.link}
                href={item.link}
                onMouseEnter={() => setHovered(index)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[0.92rem] font-bold no-underline",
                  active ? "text-white" : "text-sky-100/85"
                )}
              >
                {(hovered === index || active) && (
                  <span
                    className={cn(
                      "absolute inset-0 rounded-full transition-colors",
                      active ? "bg-sky-500/25" : "bg-sky-900/45",
                    )}
                  />
                )}
                <span className="relative z-20">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <div className="relative z-20 hidden items-center justify-end lg:flex">
          <Link
            href="/verify-text"
            className="no-underline px-4 py-2 rounded-md text-[0.92rem] font-extrabold text-white border border-sky-400/35 bg-[#0b1f4d] hover:-translate-y-0.5 transition duration-200"
          >
            Verify Now
          </Link>
        </div>
      </div>

      <div
        className="relative z-50 mx-auto flex w-full max-w-[calc(100vw-1rem)] flex-col justify-between rounded-2xl px-3 py-2 lg:hidden"
        style={{
          backgroundColor: "rgba(8,18,44,0.95)",
          border: "1px solid rgba(56,189,248,0.24)",
          backdropFilter: "blur(10px)",
          fontFamily: "'Segoe UI', 'Trebuchet MS', system-ui, sans-serif",
        }}
      >
        <div className="flex w-full items-center justify-between">
          <NavbarLogo />
          {isMobileOpen ? (
            <IconX className="text-white cursor-pointer" onClick={() => setIsMobileOpen(false)} />
          ) : (
            <IconMenu2 className="text-white cursor-pointer" onClick={() => setIsMobileOpen(true)} />
          )}
        </div>

        {isMobileOpen && (
          <div className="mt-3 flex w-full flex-col items-start gap-2 rounded-lg border border-sky-400/20 bg-[#081634] px-3 py-4">
            {navItems.map((item) => (
              <Link
                key={item.link}
                href={item.link}
                onClick={() => setIsMobileOpen(false)}
                className={cn(
                  "w-full rounded-md px-2 py-2 text-sm font-bold no-underline transition-colors",
                  pathname === item.link
                    ? "bg-sky-500/25 text-white"
                    : "text-sky-100/85 hover:bg-sky-900/45 hover:text-white"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/verify-text"
              onClick={() => setIsMobileOpen(false)}
              className="no-underline mt-2 w-full px-4 py-2 rounded-md text-sm font-extrabold text-white border border-sky-400/35 bg-[#0b1f4d] text-center"
            >
              Verify Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

function NavbarLogo() {
  return (
    <Link href="/" className="relative z-20 mr-4 flex items-center space-x-2 px-2 py-1 no-underline">
      <div className="h-8 w-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(140deg, #2563eb 0%, #0ea5e9 100%)" }}>
        <ShieldCheck size={16} color="#fff" />
      </div>
      <span className="text-sm font-extrabold text-white tracking-[0.08em]">VISHWAS</span>
    </Link>
  );
}
