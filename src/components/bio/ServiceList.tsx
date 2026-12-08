"use client";

import { useState } from "react";
import { CalendarClock, Check, Clock, Lock, Sparkles } from "lucide-react";
import { ServiceItem } from "@/types";
import { calculatePayableAmount } from "@/lib/vietqr";
import { formatVND } from "@/lib/utils";

interface ServiceListProps {
  services: ServiceItem[];
  getBookedSlots: (serviceId: string) => string[];
  onSelectService: (service: ServiceItem, selectedSlot?: string) => void;
  accentButtonClass?: string;
  accentBorderClass?: string;
  isArtistSoldOut?: boolean;
  ctaLabel?: string;
}

export function ServiceList({
  services,
  getBookedSlots,
  onSelectService,
  accentButtonClass = "bg-indigo-600 hover:bg-indigo-500 text-white",
  accentBorderClass = "border-indigo-500/60 bg-indigo-500/15 text-indigo-200",
  isArtistSoldOut = false,
  ctaLabel = "Đặt lịch & Thanh toán VietQR",
}: ServiceListProps) {
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>(
    {}
  );

  const handleChooseSlot = (serviceId: string, slot: string) => {
    setSelectedSlots((prev) => ({
      ...prev,
      [serviceId]: prev[serviceId] === slot ? "" : slot,
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">
            Dịch vụ & Đặt lịch Trực tiếp
          </h2>
          <p className="text-xs text-zinc-400">
            Chọn gói hoặc khung giờ trống để thanh toán qua mã VietQR động.
          </p>
        </div>
        <span className="rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
          {services.length} gói dịch vụ
        </span>
      </div>

      {services.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-zinc-800 bg-zinc-900/40 p-8 text-center text-sm text-zinc-400">
          Nhà cung cấp hiện chưa thiết lập gói dịch vụ nào.
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((service) => {
            const hasSlots =
              Array.isArray(service.availableTimeSlots) &&
              service.availableTimeSlots.length > 0;
            const bookedSlots = hasSlots ? getBookedSlots(service.id) : [];
            const availableList = (service.availableTimeSlots ?? []).filter(
              (slot) => !bookedSlots.includes(slot)
            );
            const chosenSlot = selectedSlots[service.id];
            const isValidChosen =
              chosenSlot && !bookedSlots.includes(chosenSlot)
                ? chosenSlot
                : undefined;

            const payable = calculatePayableAmount(
              service.price,
              service.depositPercent
            );
            const isDeposit = service.depositPercent < 100;
            const allSlotsBooked = hasSlots && availableList.length === 0;
            const isDisabled =
              isArtistSoldOut ||
              allSlotsBooked ||
              (hasSlots && !isValidChosen);

            return (
              <div
                key={service.id}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-5 transition hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-white">
                        {service.title}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-md border border-zinc-700/80 bg-zinc-800/80 px-2 py-0.5 text-[11px] font-medium text-zinc-300">
                        <Clock className="h-3 w-3 text-zinc-400" />
                        {service.durationOrDelivery}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {service.description}
                    </p>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-extrabold text-white">
                      {formatVND(service.price)}
                    </div>
                    {isDeposit ? (
                      <div className="mt-0.5 text-xs font-medium text-amber-300">
                        Cọc {service.depositPercent}%: {formatVND(payable)}
                      </div>
                    ) : (
                      <div className="mt-0.5 text-xs text-zinc-400">
                        Thanh toán 100%
                      </div>
                    )}
                  </div>
                </div>

                {/* Time Slot Selector */}
                {hasSlots ? (
                  <div className="mt-4 border-t border-zinc-800/80 pt-4">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-medium text-zinc-300">
                        <CalendarClock className="h-3.5 w-3.5 text-zinc-400" />
                        Chọn khung giờ hôm nay
                      </span>
                      <span className="text-zinc-500">
                        Còn {availableList.length}/
                        {service.availableTimeSlots?.length} khung trống
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {service.availableTimeSlots?.map((slot) => {
                        const isBooked = bookedSlots.includes(slot);
                        const isSelected = isValidChosen === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={isBooked}
                            onClick={() => handleChooseSlot(service.id, slot)}
                            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                              isBooked
                                ? "cursor-not-allowed border-zinc-800 bg-zinc-950/60 text-zinc-600 line-through"
                                : isSelected
                                  ? accentBorderClass
                                  : "border-zinc-700/80 bg-zinc-950/70 text-zinc-200 hover:border-zinc-500"
                            }`}
                          >
                            {isBooked ? (
                              <Lock className="h-3 w-3" />
                            ) : isSelected ? (
                              <Check className="h-3 w-3" />
                            ) : null}
                            <span>{slot}</span>
                            {isBooked ? (
                              <span className="font-sans text-[10px] no-underline">
                                (Đã đặt)
                              </span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {/* Action Button */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="text-xs text-zinc-400">
                    {isArtistSoldOut ? (
                      <span className="text-rose-400">
                        Hiện đã kín slot nhận đơn, vui lòng quay lại sau.
                      </span>
                    ) : allSlotsBooked ? (
                      <span className="text-rose-400">
                        Tất cả khung giờ của gói này đã được đặt.
                      </span>
                    ) : hasSlots && !isValidChosen ? (
                      <span>Vui lòng chọn 1 khung giờ trống phía trên.</span>
                    ) : isValidChosen ? (
                      <span className="text-emerald-300">
                        Đã chọn khung giờ:{" "}
                        <strong className="font-mono">{isValidChosen}</strong>
                      </span>
                    ) : (
                      <span>Tự động trả link phòng / bàn giao sau VietQR.</span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() => onSelectService(service, isValidChosen)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                      isDisabled
                        ? "cursor-not-allowed border border-zinc-800 bg-zinc-900 text-zinc-500"
                        : accentButtonClass
                    }`}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>
                      {isArtistSoldOut
                        ? "Đã kín Slot"
                        : allSlotsBooked
                          ? "Hết khung giờ"
                          : ctaLabel}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
