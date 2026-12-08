"use client";

import { Award, PlayCircle, TrendingUp } from "lucide-react";
import { CreatorProfile, ServiceItem, TrafficSource } from "@/types";
import { BioShell } from "@/components/bio/BioShell";
import { ProfileHeader } from "@/components/bio/ProfileHeader";
import { ServiceList } from "@/components/bio/ServiceList";

interface CoachingTemplateProps {
  creator: CreatorProfile;
  services: ServiceItem[];
  getBookedSlots: (serviceId: string) => string[];
  onSelectService: (service: ServiceItem, selectedSlot?: string) => void;
  trafficSource: TrafficSource;
}

export function CoachingTemplate({
  creator,
  services,
  getBookedSlots,
  onSelectService,
  trafficSource,
}: CoachingTemplateProps) {
  const { credentials = [], beforeAfterText, introVideoUrl } = creator.metadata;

  const leftColumn = (
    <div className="space-y-4">
      <ProfileHeader
        creator={creator}
        badgeLabel="MENTOR & COACHING 1-1"
        badgeClassName="border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
        trafficSource={trafficSource}
      />

      {/* Credentials Block */}
      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-950/15 p-5">
        <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
          <Award className="h-4 w-4" />
          Chứng chỉ & Kinh nghiệm nổi bật
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {credentials.length > 0 ? (
            credentials.map((cred) => (
              <span
                key={cred}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-zinc-950/80 px-3 py-1.5 text-xs font-semibold text-zinc-100"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {cred}
              </span>
            ))
          ) : (
            <span className="text-xs text-zinc-400">
              Chưa cập nhật chứng chỉ.
            </span>
          )}
        </div>

        {/* Before / After Transformation */}
        {beforeAfterText ? (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/85 p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-teal-300">
              <TrendingUp className="h-4 w-4" />
              Kết quả học viên thực tế (Before / After)
            </div>
            <p className="mt-2 text-sm leading-relaxed text-zinc-200">
              {beforeAfterText}
            </p>
          </div>
        ) : null}

        {/* 60s Intro Video */}
        {introVideoUrl ? (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-950/85 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
              <PlayCircle className="h-4 w-4 text-emerald-400" />
              Video 60s giới thiệu phương pháp giảng dạy
            </div>
            <div className="aspect-video overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
              <iframe
                src={introVideoUrl}
                title={`Giới thiệu ${creator.displayName}`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );

  const rightColumn = (
    <ServiceList
      services={services}
      getBookedSlots={getBookedSlots}
      onSelectService={onSelectService}
      accentButtonClass="bg-emerald-600 hover:bg-emerald-500 text-white"
      accentBorderClass="border-emerald-500 bg-emerald-500/20 text-emerald-200"
      ctaLabel="Đăng ký Buổi / Lộ trình"
    />
  );

  return (
    <BioShell
      slug={creator.slug}
      themeBackdropClass="from-emerald-950/40 via-zinc-950 to-zinc-950"
      leftColumn={leftColumn}
      rightColumn={rightColumn}
    />
  );
}
