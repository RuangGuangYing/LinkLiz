"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Crosshair,
  Film,
  Globe,
  Shield,
  Swords,
  Trophy,
} from "lucide-react";
import {
  CreatorProfile,
  GamingSubTheme,
  ServiceItem,
  TrafficSource,
} from "@/types";
import { copyToClipboard } from "@/lib/utils";
import { BioShell } from "@/components/bio/BioShell";
import { ProfileHeader } from "@/components/bio/ProfileHeader";
import { ServiceList } from "@/components/bio/ServiceList";
import { GAMING_THEME_CONFIG } from "@/components/bio/templates/gamingThemes";

interface GamingTemplateProps {
  creator: CreatorProfile;
  services: ServiceItem[];
  getBookedSlots: (serviceId: string) => string[];
  onSelectService: (service: ServiceItem, selectedSlot?: string) => void;
  trafficSource: TrafficSource;
}

export function GamingTemplate({
  creator,
  services,
  getBookedSlots,
  onSelectService,
  trafficSource,
}: GamingTemplateProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  const subThemeKey: GamingSubTheme =
    creator.subTheme === "LIEN_QUAN" || creator.subTheme === "IDENTITY_V"
      ? creator.subTheme
      : "VALORANT";

  const theme = GAMING_THEME_CONFIG[subThemeKey];
  const { metadata } = creator;

  const handleCopyCode = async () => {
    if (!metadata.crosshairOrId) return;
    const ok = await copyToClipboard(metadata.crosshairOrId);
    if (ok) {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    }
  };

  const statCards = [
    {
      label: theme.labels.rank,
      value: metadata.rank || "Chưa cập nhật",
      icon: Trophy,
    },
    {
      label: theme.labels.character,
      value: metadata.mainCharacter || "Đa vị trí",
      icon: Swords,
    },
    {
      label: theme.labels.stat,
      value: metadata.winRateOrKd || "Đang cập nhật",
      icon: Shield,
    },
    {
      label: theme.labels.laneOrServer,
      value: metadata.serverOrLane || "Asia / VN",
      icon: Globe,
    },
  ];

  const leftColumn = (
    <div className="space-y-4">
      <ProfileHeader
        creator={creator}
        badgeLabel={theme.badgeLabel}
        badgeClassName={theme.badgeClass}
        trafficSource={trafficSource}
      />

      {/* Gaming Stats Matrix */}
      <div
        className={`rounded-2xl border p-5 ${theme.cardAccentClass}`}
      >
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-300">
            Hồ sơ Chiến tích • {theme.gameTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {statCards.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-xl border border-zinc-800/80 bg-zinc-950/75 p-3.5"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                  <Icon className="h-3.5 w-3.5 text-zinc-300" />
                  <span>{item.label}</span>
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {item.value}
                </div>
              </div>
            );
          })}
        </div>

        {/* Crosshair / ID Copy Box */}
        {metadata.crosshairOrId ? (
          <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-950/85 px-3.5 py-2.5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400">
                <Crosshair className="h-3.5 w-3.5" />
                <span>{theme.labels.code}</span>
              </div>
              <p className="mt-0.5 truncate font-mono text-xs text-zinc-200">
                {metadata.crosshairOrId}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:text-white"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Đã chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Sao chép</span>
                </>
              )}
            </button>
          </div>
        ) : null}

        {/* Highlight Video Preview */}
        {metadata.highlightVideoUrl ? (
          <div className="mt-3 rounded-xl border border-zinc-800 bg-zinc-950/85 p-3">
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
              <Film className="h-3.5 w-3.5 text-rose-400" />
              <span>Clip Highlight & Phong cách Coaching</span>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900">
              <iframe
                src={metadata.highlightVideoUrl}
                title={`Highlight ${creator.displayName}`}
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
      accentButtonClass={theme.buttonClass}
      accentBorderClass={theme.slotSelectedClass}
      ctaLabel="Đặt lịch Coaching / Duo"
    />
  );

  return (
    <BioShell
      slug={creator.slug}
      themeBackdropClass={theme.backdropClass}
      leftColumn={leftColumn}
      rightColumn={rightColumn}
    />
  );
}
