import Link from "next/link";
import { ArrowLeft, LayoutDashboard, Sparkles } from "lucide-react";

interface BioShellProps {
  /** Left column: creator profile header & vertical-specific metadata */
  leftColumn: React.ReactNode;
  /** Right column: service catalog, slot selector & booking trigger */
  rightColumn: React.ReactNode;
  /** Optional custom theme accent background class */
  themeBackdropClass?: string;
  /** Optional creator slug label for top bar */
  slug?: string;
}

export function BioShell({
  leftColumn,
  rightColumn,
  themeBackdropClass = "from-indigo-950/40 via-zinc-950 to-zinc-950",
  slug,
}: BioShellProps) {
  return (
    <div
      className={`min-h-screen bg-gradient-to-b ${themeBackdropClass} text-zinc-100`}
    >
      {/* Top Laptop Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Trang chủ
            </Link>
            <div className="hidden items-center gap-2 text-sm sm:flex">
              <Sparkles className="h-4 w-4 text-indigo-400" />
              <span className="font-semibold tracking-tight text-white">
                LinkLiz
              </span>
              {slug ? (
                <span className="rounded-md bg-zinc-900 px-2 py-0.5 font-mono text-xs text-zinc-400">
                  /u/{slug}
                </span>
              ) : null}
            </div>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Creator Dashboard
          </Link>
        </div>
      </header>

      {/* Main Laptop-First 2-Column Bio Layout */}
      <main className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <section className="lg:col-span-5">{leftColumn}</section>
          <section className="lg:col-span-7">{rightColumn}</section>
        </div>
      </main>
    </div>
  );
}
