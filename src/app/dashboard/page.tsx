"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useBioStore } from "@/context/BioStoreContext";
import {
  DashboardLayout,
  DashboardTabId,
} from "@/components/dashboard/DashboardLayout";
import { BioBuilderForm } from "@/components/dashboard/BioBuilderForm";
import { AttributionChart } from "@/components/dashboard/AttributionChart";
import { MiniCrmTable } from "@/components/dashboard/MiniCrmTable";

export default function DashboardPage() {
  const { isHydrated, state, activeCreatorId, setActiveCreatorId } =
    useBioStore();

  const [activeTab, setActiveTab] = useState<DashboardTabId>("analytics");
  const [scopeMode, setScopeMode] = useState<"SELECTED" | "ALL">("ALL");

  const activeCreator =
    state.creators.find((c) => c.id === activeCreatorId) ?? state.creators[0];

  const scopedCreator =
    scopeMode === "ALL" ? null : (activeCreator ?? null);

  const headerActions = (
    <div className="flex flex-wrap items-center gap-2.5">
      {activeTab !== "builder" ? (
        <select
          value={scopeMode === "ALL" ? "ALL" : activeCreator?.id ?? ""}
          onChange={(e) => {
            if (e.target.value === "ALL") {
              setScopeMode("ALL");
            } else {
              setScopeMode("SELECTED");
              setActiveCreatorId(e.target.value);
            }
          }}
          className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-200 focus:border-indigo-500 focus:outline-none"
        >
          <option value="ALL">Tất cả Creator ({state.creators.length})</option>
          {state.creators.map((c) => (
            <option key={c.id} value={c.id}>
              {c.displayName}
            </option>
          ))}
        </select>
      ) : null}

      {activeCreator ? (
        <Link
          href={`/u/${activeCreator.slug}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-zinc-500 hover:text-white"
        >
          <span>Xem Bio: /{activeCreator.slug}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      ) : null}
    </div>
  );

  return (
    <DashboardLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      headerActions={headerActions}
    >
      {!isHydrated ? (
        <div className="space-y-4">
          <div className="h-32 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50" />
          <div className="h-64 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50" />
        </div>
      ) : activeTab === "builder" ? (
        <BioBuilderForm />
      ) : activeTab === "analytics" ? (
        <AttributionChart selectedCreator={scopedCreator} />
      ) : (
        <MiniCrmTable selectedCreator={scopedCreator} />
      )}
    </DashboardLayout>
  );
}
