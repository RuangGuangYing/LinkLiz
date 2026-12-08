import Link from "next/link";
import { ArrowLeft, BarChart3, Layers, Users, Sparkles } from "lucide-react";

export type DashboardTabId = "builder" | "analytics" | "crm";

interface DashboardLayoutProps {
  activeTab: DashboardTabId;
  onTabChange?: (tab: DashboardTabId) => void;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: DashboardTabId; label: string; icon: typeof Layers }[] = [
  { id: "builder", label: "Khởi tạo Bio (Form-to-UI)", icon: Layers },
  { id: "analytics", label: "Phân tích Nguồn (?ref=)", icon: BarChart3 },
  { id: "crm", label: "Đơn hàng & Mini-CRM", icon: Users },
];

export function DashboardLayout({
  activeTab,
  onTabChange,
  headerActions,
  children,
}: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Showcase
            </Link>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400 ring-1 ring-indigo-500/30">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h1 className="text-sm font-bold tracking-tight text-white">
                  LinkLiz • Creator Studio
                </h1>
                <p className="text-xs text-zinc-400">
                  Quản trị Bio-Portfolio, VietQR & Chuyển đổi Đa kênh
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">{headerActions}</div>
        </div>
      </header>

      {/* Main Laptop Multi-Column Workspace */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav className="sticky top-24 space-y-1.5 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-3">
            <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Chức năng Quản trị
            </p>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onTabChange?.(item.id)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${isActive
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-950/50"
                      : "text-zinc-400 hover:bg-zinc-800/70 hover:text-zinc-100"
                    }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="lg:col-span-9">{children}</main>
      </div>
    </div>
  );
}
