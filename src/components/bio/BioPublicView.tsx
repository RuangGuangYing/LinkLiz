"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { ServiceItem } from "@/types";
import { useBioStore } from "@/context/BioStoreContext";
import {
  captureAndGetTrafficSource,
  normalizeTrafficSource,
  shouldRecordViewInSession,
} from "@/lib/attribution";
import { GamingTemplate } from "@/components/bio/templates/GamingTemplate";
import { CoachingTemplate } from "@/components/bio/templates/CoachingTemplate";
import { ArtistTemplate } from "@/components/bio/templates/ArtistTemplate";
import { BookingModal } from "@/components/checkout/BookingModal";

interface BioPublicViewProps {
  slug: string;
}

export function BioPageSkeleton() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="h-14 border-b border-zinc-800/80 bg-zinc-950" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-12">
        <div className="h-96 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50 lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <div className="h-44 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50" />
          <div className="h-44 animate-pulse rounded-2xl border border-zinc-800 bg-zinc-900/50" />
        </div>
      </div>
    </div>
  );
}

export function BioPublicView({ slug }: BioPublicViewProps) {
  const searchParams = useSearchParams();
  const rawRef = searchParams.get("ref");

  const {
    isHydrated,
    getCreatorBySlug,
    getServicesByCreator,
    getBookedSlotsForService,
    recordPageView,
    setActiveCreatorId,
  } = useBioStore();

  const [selectedBooking, setSelectedBooking] = useState<{
    service: ServiceItem;
    slot?: string;
  } | null>(null);

  const creator = isHydrated ? getCreatorBySlug(slug) : undefined;
  const trafficSource =
    isHydrated && creator
      ? captureAndGetTrafficSource(creator.id, rawRef)
      : normalizeTrafficSource(rawRef);

  useEffect(() => {
    if (!isHydrated || !creator) return;
    setActiveCreatorId(creator.id);

    if (shouldRecordViewInSession(creator.id, trafficSource)) {
      recordPageView(creator.id, trafficSource);
    }
  }, [isHydrated, creator, trafficSource, recordPageView, setActiveCreatorId]);

  if (!isHydrated) {
    return <BioPageSkeleton />;
  }

  if (!creator) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
        <div className="max-w-md rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8">
          <AlertCircle className="mx-auto h-10 w-10 text-rose-400" />
          <h1 className="mt-4 text-xl font-bold text-white">
            Không tìm thấy trang Bio
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            Đường dẫn <code className="font-mono text-zinc-200">/u/{slug}</code>{" "}
            chưa tồn tại trong dữ liệu trình duyệt hiện tại.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              <ArrowLeft className="h-4 w-4" />
              Về Trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const services = getServicesByCreator(creator.id);

  const handleSelectService = (service: ServiceItem, selectedSlot?: string) => {
    setSelectedBooking({ service, slot: selectedSlot });
  };

  return (
    <>
      {creator.category === "GAMING" ? (
        <GamingTemplate
          creator={creator}
          services={services}
          getBookedSlots={getBookedSlotsForService}
          onSelectService={handleSelectService}
          trafficSource={trafficSource}
        />
      ) : creator.category === "COACHING" ? (
        <CoachingTemplate
          creator={creator}
          services={services}
          getBookedSlots={getBookedSlotsForService}
          onSelectService={handleSelectService}
          trafficSource={trafficSource}
        />
      ) : (
        <ArtistTemplate
          creator={creator}
          services={services}
          getBookedSlots={getBookedSlotsForService}
          onSelectService={handleSelectService}
          trafficSource={trafficSource}
        />
      )}

      {selectedBooking ? (
        <BookingModal
          creator={creator}
          service={selectedBooking.service}
          selectedSlot={selectedBooking.slot}
          trafficSource={trafficSource}
          onClose={() => setSelectedBooking(null)}
        />
      ) : null}
    </>
  );
}
