"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Repeat,
  Search,
  ShieldCheck,
} from "lucide-react";
import { CreatorProfile, OrderStatus } from "@/types";
import { useBioStore } from "@/context/BioStoreContext";
import { TRAFFIC_SOURCE_LABELS } from "@/lib/attribution";
import { formatDateTimeVN, formatVND } from "@/lib/utils";

interface MiniCrmTableProps {
  selectedCreator: CreatorProfile | null;
}

const STATUS_BADGES: Record<OrderStatus, { label: string; className: string }> = {
  PENDING: {
    label: "Chờ thanh toán",
    className: "border-amber-500/40 bg-amber-500/15 text-amber-300",
  },
  PAID: {
    label: "Đã thanh toán (PAID)",
    className: "border-indigo-500/40 bg-indigo-500/15 text-indigo-300",
  },
  COMPLETED: {
    label: "Hoàn thành",
    className: "border-emerald-500/40 bg-emerald-500/15 text-emerald-300",
  },
};

export function MiniCrmTable({ selectedCreator }: MiniCrmTableProps) {
  const { state, confirmOrderPayment, updateOrderStatus } = useBioStore();

  const [statusFilter, setStatusFilter] = useState<"ALL" | OrderStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const baseOrders = selectedCreator
    ? state.orders.filter((o) => o.creatorId === selectedCreator.id)
    : state.orders;

  const sortedOrders = [...baseOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Count how many times each customerContact appears for returning-customer tracking
  const contactCountMap = new Map<string, number>();
  sortedOrders.forEach((order) => {
    const key = order.customerContact.trim().toLowerCase();
    contactCountMap.set(key, (contactCountMap.get(key) ?? 0) + 1);
  });

  const filteredOrders = sortedOrders.filter((order) => {
    if (statusFilter !== "ALL" && order.status !== statusFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.trim().toLowerCase();
    return (
      order.orderCode.toLowerCase().includes(q) ||
      order.customerName.toLowerCase().includes(q) ||
      order.customerContact.toLowerCase().includes(q)
    );
  });

  const handleConfirmPending = (orderCode: string) => {
    const res = confirmOrderPayment(orderCode);
    if (!res.ok) {
      setActionMessage(res.error || "Không thể xác nhận đơn hàng.");
    } else {
      setActionMessage(
        `Đã giả lập Webhook thành công cho đơn ${orderCode} → PAID.`
      );
    }
    setTimeout(() => setActionMessage(null), 3000);
  };

  const handleMarkCompleted = (orderCode: string) => {
    updateOrderStatus(orderCode, "COMPLETED");
    setActionMessage(`Đã cập nhật đơn ${orderCode} sang Hoàn thành.`);
    setTimeout(() => setActionMessage(null), 3000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            Quản lý Đơn hàng & Lịch hẹn (Mini-CRM)
          </h2>
          <p className="text-xs text-zinc-400">
            Theo dõi khách hàng, nhận diện khách quay lại và cập nhật trạng thái
            xử lý đơn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mã đơn, tên, liên hệ..."
              className="w-56 rounded-xl border border-zinc-800 bg-zinc-900 py-2 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex rounded-xl border border-zinc-800 bg-zinc-900 p-1 text-xs">
            {(["ALL", "PENDING", "PAID", "COMPLETED"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-2.5 py-1 font-medium transition ${
                  statusFilter === st
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {st === "ALL" ? "Tất cả" : st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {actionMessage ? (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-2.5 text-xs font-medium text-emerald-300">
          {actionMessage}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
        {filteredOrders.length === 0 ? (
          <div className="p-10 text-center text-sm text-zinc-400">
            Không có đơn hàng nào khớp bộ lọc hiện tại.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-zinc-800 bg-zinc-950/70 text-zinc-400">
                <tr>
                  <th className="px-4 py-3 font-semibold">Mã đơn & Thời gian</th>
                  <th className="px-4 py-3 font-semibold">Khách hàng</th>
                  <th className="px-4 py-3 font-semibold">Dịch vụ & Slot</th>
                  <th className="px-4 py-3 font-semibold">Nguồn & Số tiền</th>
                  <th className="px-4 py-3 font-semibold">Trạng thái</th>
                  <th className="px-4 py-3 font-semibold text-right">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/80">
                {filteredOrders.map((order) => {
                  const service = state.services.find(
                    (s) => s.id === order.serviceId
                  );
                  const creator = state.creators.find(
                    (c) => c.id === order.creatorId
                  );
                  const repeatCount =
                    contactCountMap.get(
                      order.customerContact.trim().toLowerCase()
                    ) ?? 1;
                  const statusMeta = STATUS_BADGES[order.status];

                  return (
                    <tr key={order.orderCode} className="hover:bg-zinc-900/70">
                      <td className="px-4 py-3.5 align-top">
                        <div className="font-mono text-sm font-bold text-indigo-300">
                          {order.orderCode}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          {formatDateTimeVN(order.createdAt)}
                        </div>
                        {!selectedCreator && creator ? (
                          <div className="mt-1 text-[11px] font-medium text-zinc-400">
                            {creator.displayName}
                          </div>
                        ) : null}
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-bold text-white">
                            {order.customerName}
                          </span>
                          {repeatCount > 1 ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-cyan-500/15 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
                              <Repeat className="h-2.5 w-2.5" />
                              Quay lại ({repeatCount} lần)
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-0.5 font-mono text-[11px] text-zinc-300">
                          {order.customerContact}
                        </div>
                        {order.note ? (
                          <p className="mt-1 max-w-xs line-clamp-2 text-[11px] text-zinc-400">
                            “{order.note}”
                          </p>
                        ) : null}
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="font-semibold text-zinc-200">
                          {service?.title ?? "Gói dịch vụ"}
                        </div>
                        {order.selectedSlot ? (
                          <span className="mt-1 inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                            <Clock className="h-3 w-3" />
                            {order.selectedSlot}
                          </span>
                        ) : (
                          <span className="mt-1 inline-block text-[11px] text-zinc-500">
                            Theo tiến độ gói
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="font-mono font-bold text-emerald-300">
                          {formatVND(order.amountPaid)}
                        </div>
                        <div className="mt-1 text-[11px] text-zinc-400">
                          {TRAFFIC_SOURCE_LABELS[order.trafficSource]}
                        </div>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusMeta.className}`}
                        >
                          {statusMeta.label}
                        </span>
                        <div className="mt-1.5">
                          <a
                            href={order.meetingOrDeliveryLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-indigo-400 hover:underline"
                          >
                            <span>Link phòng/giao</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right align-top">
                        {order.status === "PENDING" ? (
                          <button
                            type="button"
                            onClick={() => handleConfirmPending(order.orderCode)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-emerald-500"
                          >
                            <ShieldCheck className="h-3.5 w-3.5" />
                            <span>Xác nhận Tiền</span>
                          </button>
                        ) : order.status === "PAID" ? (
                          <button
                            type="button"
                            onClick={() => handleMarkCompleted(order.orderCode)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-indigo-500"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Hoàn thành</span>
                          </button>
                        ) : (
                          <span className="text-[11px] font-medium text-emerald-400">
                            Đã bàn giao xong
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
