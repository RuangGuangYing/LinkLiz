"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Image as ImageIcon,
  Palette,
  X,
} from "lucide-react";
import { CreatorProfile, ServiceItem, TrafficSource } from "@/types";
import { BioShell } from "@/components/bio/BioShell";
import { ProfileHeader } from "@/components/bio/ProfileHeader";
import { ServiceList } from "@/components/bio/ServiceList";

interface ArtistTemplateProps {
  creator: CreatorProfile;
  services: ServiceItem[];
  getBookedSlots: (serviceId: string) => string[];
  onSelectService: (service: ServiceItem, selectedSlot?: string) => void;
  trafficSource: TrafficSource;
}

export function ArtistTemplate({
  creator,
  services,
  getBookedSlots,
  onSelectService,
  trafficSource,
}: ArtistTemplateProps) {
  const [tosOpen, setTosOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const totalSlots = Math.max(1, creator.metadata.totalSlots ?? 5);
  const availableSlots = Math.max(0, creator.metadata.availableSlots ?? 0);
  const isSoldOut = availableSlots === 0;
  const filledSlots = Math.max(0, totalSlots - availableSlots);
  const progressPercent = Math.min(100, Math.round((filledSlots / totalSlots) * 100));

  const portfolioImages = creator.metadata.portfolioImages ?? [];
  const tosText =
    creator.metadata.termsOfService ||
    "Cọc 50% qua VietQR để giữ slot và bắt đầu phác thảo.";

  const leftColumn = (
    <div className="space-y-4">
      <ProfileHeader
        creator={creator}
        badgeLabel="COMMISSION ARTIST"
        badgeClassName="border-fuchsia-500/40 bg-fuchsia-500/15 text-fuchsia-300"
        trafficSource={trafficSource}
      />

      {/* Real-time Slot Status Card */}
      <div className="rounded-2xl border border-fuchsia-500/25 bg-fuchsia-950/15 p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-fuchsia-300">
            <Palette className="h-4 w-4" />
            <span>Trạng thái Slot Thời gian thực</span>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${
              isSoldOut
                ? "bg-rose-500/20 text-rose-300"
                : "bg-emerald-500/20 text-emerald-300"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isSoldOut ? "bg-rose-400" : "animate-pulse bg-emerald-400"
              }`}
            />
            {isSoldOut
              ? "Đã kín (0 slot)"
              : `Đang mở ${availableSlots}/${totalSlots} slot`}
          </span>
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-zinc-900">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isSoldOut
                ? "bg-rose-500"
                : "bg-gradient-to-r from-fuchsia-500 to-pink-400"
            }`}
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-zinc-400">
          Slot tự động trừ ngay khi đơn đặt cọc 50% xác nhận thanh toán VietQR.
        </p>

        {/* Art Grid Showcase */}
        {portfolioImages.length > 0 ? (
          <div className="mt-5">
            <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
              <ImageIcon className="h-3.5 w-3.5 text-pink-400" />
              <span>Tác phẩm tiêu biểu (Bấm để phóng to)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {portfolioImages.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setPreviewImage(imgUrl)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900"
                >
                  <img
                    src={imgUrl}
                    alt={`Portfolio ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* ToS Accordion */}
        <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950/85">
          <button
            type="button"
            onClick={() => setTosOpen((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold text-zinc-200 transition hover:bg-zinc-900"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="h-3.5 w-3.5 text-fuchsia-400" />
              Điều khoản Dịch vụ (ToS)
            </span>
            {tosOpen ? (
              <ChevronUp className="h-4 w-4 text-zinc-400" />
            ) : (
              <ChevronDown className="h-4 w-4 text-zinc-400" />
            )}
          </button>
          {tosOpen ? (
            <div className="border-t border-zinc-800/80 px-4 py-3 text-xs leading-relaxed whitespace-pre-line text-zinc-300">
              {tosText}
            </div>
          ) : null}
        </div>
      </div>

      {/* Lightbox Modal for Portfolio Artwork */}
      {previewImage ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="relative max-w-2xl overflow-hidden rounded-2xl border border-zinc-700 bg-zinc-900 p-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewImage(null)}
              className="absolute right-4 top-4 rounded-full bg-zinc-950/80 p-1.5 text-zinc-200 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={previewImage}
              alt="Artwork preview"
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );

  const rightColumn = (
    <ServiceList
      services={services}
      getBookedSlots={getBookedSlots}
      onSelectService={onSelectService}
      accentButtonClass="bg-fuchsia-600 hover:bg-fuchsia-500 text-white"
      accentBorderClass="border-fuchsia-500 bg-fuchsia-500/20 text-fuchsia-200"
      isArtistSoldOut={isSoldOut}
      ctaLabel="Đặt Commission (Cọc 50%)"
    />
  );

  return (
    <BioShell
      slug={creator.slug}
      themeBackdropClass="from-fuchsia-950/40 via-zinc-950 to-zinc-950"
      leftColumn={leftColumn}
      rightColumn={rightColumn}
    />
  );
}
