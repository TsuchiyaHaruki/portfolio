"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { USERNAME } from "@/lib/site";

const LINKS = [
  { href: "/", label: "HOME" },
  { href: "/dashboard", label: "DASHBOARD" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(0,168,255,0.25)] bg-[rgba(3,10,20,0.85)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className="font-[family-name:var(--font-orbitron)] text-sm tracking-[0.3em] text-neon"
        >
          TUTTI<span className="text-blue">.SYS</span>
        </Link>
        <div className="flex items-center gap-1 text-xs">
          {LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`px-3 py-1.5 tracking-widest transition-colors ${
                  active
                    ? "bg-[rgba(179,255,0,0.12)] text-neon border border-[rgba(179,255,0,0.4)]"
                    : "text-muted hover:text-ink"
                }`}
              >
                {active ? "▸ " : ""}
                {label}
              </Link>
            );
          })}
          <a
            href={`https://github.com/${USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 border border-[rgba(0,168,255,0.4)] px-3 py-1.5 tracking-widest text-blue transition-colors hover:bg-[rgba(0,168,255,0.12)]"
          >
            GITHUB ↗
          </a>
        </div>
      </nav>
    </header>
  );
}
