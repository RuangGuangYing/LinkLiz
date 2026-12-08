"use client";

import Link from "next/link";
import {
  BarChart3,
  Coins,
  ExternalLink,
  Eye,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import { CreatorProfile, TrafficSource } from "@/types";
import { useBioStore } from "@/context/BioStoreContext";
import { TRAFFIC_SOURCE_LABELS } from "@/lib/attribution";
import { formatVND } from "@/lib/utils";

interface AttributionChartProps {
  selectedCreator: CreatorProfile | null; // null = tất cả creator
}

interface ChannelRow {
  source: TrafficSource;
  label: string;
  views: number;
  paidOrders: number;
  revenue: number;
  conversionRate: number;
  barColor: string;
}

const CHANNEL_META: {
  source: TrafficSource;
  barColor: string;
  refSlug: string;
}[] = [
  { source: "TIKTOK", barColor: "bg-pink-500", refSlug: "tiktok" },
  { source: "X", barColor: "bg-sky-400", refSlug: "x" },
  { source: "DISCORD", barColor: "bg-indigo-500", refSlug: "discord" },
  { source: "THREADS", barColor: "bg-emerald-400", refSlug: "threads" },
  { source: "DIRECT", barColor: "bg-zinc-500", refSlug: "" },
];

export function AttributionChart({ selectedCreator }: AttributionChartProps) {
  const { state } = useBioStore();

  const relevantStats = selectedCreator
    ? state.trafficStats.filter((t) => t.creatorId === selectedCreator.id)
    : state.trafficStats;

  const relevantOrders = selectedCreator
    ? state.orders.filter((o) => o.creatorId === selectedCreator.id)
    : state.orders;

  const convertedOrders = relevantOrders.filter(
    (o) => o.status === "PAID" || o.status === "COMPLETED"
  );

  const rows: ChannelRow[] = CHANNEL_META.map((meta) => {
    const views = relevantStats
      .filter((t) => t.source === meta.source)
      .reduce((acc, item) => acc + item.views, 0);

    const channelOrders = convertedOrders.filter(
      (o) => o.trafficSource === meta.source
    );
    const paidOrders = channelOrders.length;
    const revenue = channelOrders.reduce((acc, o) => acc + o.amountPaid, 0);
    const conversionRate = views > 0 ? (paidOrders / views) * 100 : 0;

    return {
      source: meta.source,
      label: TRAFFIC_SOURCE_LABELS[meta.source],
      views,
      paidOrders,
      revenue,
      conversionRate,
      barColor: meta.barColor,
    };
  });

  const totalViews = rows.reduce((sum, r) => sum + r.views, 0);
  const totalOrders = rows.reduce((sum, r) => sum + r.paidOrders, 0);
  const totalRevenue = rows.reduce((sum, r) => sum + r.revenue, 0);

  const maxViews = Math.max(1, ...rows.map((r) => r.views));
  const maxRevenue = Math.max(1, ...rows.map((r) => r.revenue));

  const topChannel = [...rows].sort((a, b) => b.revenue - a.revenue)[0];
  const sampleSlug = selectedCreator?.slug ?? state.creators[0]?.slug ?? "kira-valorant";

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">
          Phân tích Nguồn Chuyển đổi (Attribution Analytics)
        </h2>
        <p className="text-xs text-zinc-400">
          Theo dõi tự động qua tham số{" "}
          <code className="font-mono text-indigo-300">?ref=tiktok|x|discord|threads</code>{" "}
          để đối chiếu Lượt xem với Doanh thu thực tế (chỉ tính đơn PAID / COMPLETED).
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Tổng Lượt xem Bio</span>
            <Eye className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {totalViews.toLocaleString("vi-VN")}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Đơn hàng Đã thanh toán</span>
            <ShoppingBag className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {totalOrders} đơn
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Doanh thu Thực tế</span>
            <Coins className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-300">
            {formatVND(totalRevenue)}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>Kênh Top Doanh thu</span>
            <TrendingUp className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 text-lg font-bold text-white">
            {topChannel && topChannel.revenue > 0 ? topChannel.label : "Chưa có"}
          </div>
          <div className="text-[11px] text-zinc-400">
            {topChannel && topChannel.revenue > 0
              ? formatVND(topChannel.revenue)
              : "Đang chờ đơn PAID"}
          </div>
        </div>
      </div>

      {/* Dual Comparison Bar Chart */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <BarChart3 className="h-4 w-4 text-indigo-400" />
            <span>Biểu đồ Đối chiếu Views vs. Converted Revenue</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-zinc-500" />
              Lượt truy cập (Views)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />
              Doanh thu (VND)
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {rows.map((row) => {
            const viewWidth = Math.round((row.views / maxViews) * 100);
            const revWidth = Math.round((row.revenue / maxRevenue) * 100);

            return (
              <div key={row.source} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 font-semibold text-zinc-200">
                    <span className={`h-2.5 w-2.5 rounded-full ${row.barColor}`} />
                    <span>{row.label}</span>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px]">
                    <span className="text-zinc-400">{row.views} views</span>
                    <span className="font-bold text-emerald-300">
                      {formatVND(row.revenue)}
                    </span>
                  </div>
                </div>

                {/* Views bar */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-950">
                  <div
                    className="h-full rounded-full bg-zinc-600 transition-all duration-500"
                    style={{ width: `${row.views > 0 ? Math.max(4, viewWidth) : 0}%` }}
                  />
                </div>

                {/* Revenue bar */}
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-950">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${row.barColor}`}
                    style={{
                      width: `${row.revenue > 0 ? Math.max(4, revWidth) : 0}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Attribution Table */}
      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
        <div className="border-b border-zinc-800 px-5 py-3.5 text-sm font-bold text-white">
          Bảng Thống kê Chuyển đổi & Link Test Nhanh (?ref=)
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-zinc-800 bg-zinc-950/60 text-zinc-400">
              <tr>
                <th className="px-5 py-3 font-semibold">Kênh Nguồn</th>
                <th className="px-5 py-3 font-semibold">Lượt xem</th>
                <th className="px-5 py-3 font-semibold">Đơn PAID</th>
                <th className="px-5 py-3 font-semibold">Tỷ lệ Chốt</th>
                <th className="px-5 py-3 font-semibold">Doanh thu Thực</th>
                <th className="px-5 py-3 font-semibold text-right">
                  Mở thử kèm ?ref=
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/70">
              {rows.map((row) => {
                const refMeta = CHANNEL_META.find((m) => m.source === row.source);
                const testHref = refMeta?.refSlug
                  ? `/u/${sampleSlug}?ref=${refMeta.refSlug}`
                  : `/u/${sampleSlug}`;

                return (
                  <tr key={row.source} className="hover:bg-zinc-900/70">
                    <td className="px-5 py-3.5 font-semibold text-white">
                      {row.label}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-zinc-300">
                      {row.views}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-zinc-300">
                      {row.paidOrders}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-indigo-300">
                      {row.conversionRate.toFixed(1)}%
                    </td>
                    <td className="px-5 py-3.5 font-mono font-bold text-emerald-300">
                      {formatVND(row.revenue)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={testHref}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-indigo-500 hover:text-white"
                      >
                        <span>
                          {refMeta?.refSlug ? `?ref=${refMeta.refSlug}` : "Direct"}
                        </span>
                        <ExternalLink className="h-3 w-3" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
