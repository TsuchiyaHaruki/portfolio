import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";
import Konami from "@/components/Konami";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TsuchiyaHaruki // PORTFOLIO",
  description:
    "TsuchiyaHaruki のポートフォリオ。GitHub と直結したゲームHUD風サイト。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${orbitron.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="scanlines min-h-full flex flex-col">
        <CursorGlow />
        <Konami />
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[rgba(0,168,255,0.2)] py-6 text-center text-xs text-muted">
          <p>
            © 2026 TsuchiyaHaruki — POWERED BY NEXT.JS // DATA: GITHUB API
          </p>
          <p className="mt-1 opacity-60">
            HINT: ↑↑↓↓←→←→BA
          </p>
        </footer>
      </body>
    </html>
  );
}
