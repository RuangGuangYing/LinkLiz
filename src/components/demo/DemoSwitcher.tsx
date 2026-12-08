"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  LayoutDashboard,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import { useBioStore } from "@/context/BioStoreContext";
import { formatVND } from "@/lib/utils";

const REF_TEST_LINKS = [
  { label: "?ref=tiktok", query: "?ref=tiktok" },
  { label: "?ref=x", query: "?ref=x" },
  { label: "?ref=discord", query: "?ref=discord" },
  { label: "?ref=threads", query: "?ref=threads" },
];

export function DemoSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const {
    isHydrated,
    state,
    demoRole,
    setDemoRole,
    activeCreatorId,
    setActiveCreatorId,
    confirmOrderPayment,
    resetDemoData,
  } = useBioStore();

  const [isOpen, setIsOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeCreator =
    state.creators.find((c) => c.id === activeCreatorId) ?? state.creators[0];

  const latestPendingOrder = isHydrated
    ? state.orders.find((o) => o.status === "PENDING")
    : undefined;
  const isOnDashboard = pathname?.startsWith("/dashboard");

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2800);
  };

  const handleSwitchToGuest = () => {
    setDemoRole("GUEST");
    if (activeCreator) {
      router.push(`/u/${activeCreator.slug}`);
    }
  };

  const handleSwitchToOwner = () => {
    setDemoRole("OWNER");
    router.push("/dashboard");
  };

  const handleTriggerWebhook = () => {
    if (!latestPendingOrder) {
      showToast("Hiện chưa có đơn PENDING nào để xác nhận.");
      return;
    }
    const res = confirmOrderPayment(latestPendingOrder.orderCode);
    if (!res.ok) {
      showToast(res.error || "Không thể xác nhận đơn hàng.");
    } else {
      showToast(
        `Webhook OK: Đơn ${latestPendingOrder.orderCode} → PAID (${formatVND(
          latestPendingOrder.amountPaid
        )})`
      );
    }
  };

  const handleReset = () => {
    resetDemoData();
    showToast("Đã khôi phục dữ liệu mẫu ban đầu.");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {feedback ? (
        <div className="max-w-xs rounded-xl border border-emerald-500/40 bg-zinc-900/95 px-3.5 py-2 text-xs font-medium text-emerald-300 shadow-xl backdrop-blur-md">
          {feedback}
        </div>
      ) : null}

      {isOpen ? (
        <div className="w-80 rounded-2xl border border-zinc-700/90 bg-zinc-950/95 p-4 text-xs shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
            <div className="flex items-center gap-1.5 font-bold text-white">
              <Zap className="h-3.5 w-3.5 text-amber-400" />
              <span>Demo Switcher • Trình diễn Nhanh</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Role Toggle */}
          <div className="mt-3">
            <div className="mb-1.5 text-[11px] font-semibold text-zinc-400">
              Chuyển đổi Vai trò
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleSwitchToGuest}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-semibold transition ${
                  !isOnDashboard && demoRole === "GUEST"
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>Khách (Bio)</span>
              </button>
              <button
                type="button"
                onClick={handleSwitchToOwner}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 font-semibold transition ${
                  isOnDashboard || demoRole === "OWNER"
                    ? "border-indigo-500 bg-indigo-600 text-white"
                    : "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700"
                }`}
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>Chủ sở hữu</span>
              </button>
            </div>
          </div>

          {/* Creator & ?ref= Quick Launcher */}
          <div className="mt-3 space-y-2 border-t border-zinc-800/80 pt-3">
            <label className="block text-[11px] font-semibold text-zinc-400">
              Chọn Creator đang trình diễn
            </label>
            <select
              value={activeCreator?.id ?? ""}
              onChange={(e) => {
                const nextId = e.target.value;
                setActiveCreatorId(nextId);
                const nextCreator = state.creators.find((c) => c.id === nextId);
                if (nextCreator && !isOnDashboard) {
                  router.push(`/u/${nextCreator.slug}`);
                }
              }}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
            >
              {state.creators.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.displayName} ({c.category})
                </option>
              ))}
            </select>

            {activeCreator ? (
              <div className="flex flex-wrap gap-1.5">
                {REF_TEST_LINKS.map((ref) => (
                  <button
                    key={ref.label}
                    type="button"
                    onClick={() => {
                      setDemoRole("GUEST");
                      router.push(`/u/${activeCreator.slug}${ref.query}`);
                    }}
                    className="rounded-lg border border-zinc-800 bg-zinc-900 px-2 py-1 font-mono text-[10px] text-zinc-300 hover:border-indigo-500 hover:text-white"
                  >
                    {ref.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {/* Simulated Bank Webhook */}
          <div className="mt-3 space-y-2 border-t border-zinc-800/80 pt-3">
            <button
              type="button"
              onClick={handleTriggerWebhook}
              disabled={!latestPendingOrder}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 font-bold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {latestPendingOrder
                  ? `Giả lập Webhook (${latestPendingOrder.orderCode})`
                  : "Webhook: Chưa có đơn PENDING"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset dữ liệu mẫu ban đầu</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Floating Pill Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-zinc-900/95 px-4 py-2.5 text-xs font-bold text-white shadow-2xl backdrop-blur-md transition hover:border-indigo-400 hover:bg-zinc-800"
      >
        <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
        <span>Demo Switcher</span>
        {latestPendingOrder ? (
          <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] text-amber-300">
            1 PENDING
          </span>
        ) : null}
        {isOpen ? (
          <ChevronDown className="h-3.5 w-3.5 text-zinc-400" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 text-zinc-400" />
        )}
      </button>
    </div>
  );
}
