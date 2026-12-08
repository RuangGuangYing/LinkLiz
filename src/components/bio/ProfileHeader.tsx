"use client";

import { ExternalLink, Radio } from "lucide-react";
import { CreatorProfile, SocialPlatform, TrafficSource } from "@/types";
import { TRAFFIC_SOURCE_LABELS } from "@/lib/attribution";

interface ProfileHeaderProps {
  creator: CreatorProfile;
  badgeLabel: string;
  badgeClassName?: string;
  trafficSource?: TrafficSource;
}

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  TIKTOK: "TikTok",
  X: "X / Twitter",
  DISCORD: "Discord",
  INSTAGRAM: "Instagram",
  YOUTUBE: "YouTube",
};

export function ProfileHeader({
  creator,
  badgeLabel,
  badgeClassName = "border-indigo-500/30 bg-indigo-500/15 text-indigo-300",
  trafficSource,
}: ProfileHeaderProps) {
  return (
    <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-6 backdrop-blur-sm">
      <div className="flex items-start gap-4">
        <img
          src={creator.avatarUrl}
          alt={creator.displayName}
          className="h-20 w-20 shrink-0 rounded-2xl border border-zinc-700/80 bg-zinc-900 object-cover shadow-lg"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide ${badgeClassName}`}
            >
              {badgeLabel}
            </span>
            {trafficSource && trafficSource !== "DIRECT" ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                <Radio className="h-3 w-3" />
                Nguồn: {TRAFFIC_SOURCE_LABELS[trafficSource]}
              </span>
            ) : null}
          </div>

          <h1 className="mt-2 text-xl font-bold tracking-tight text-white">
            {creator.displayName}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
            {creator.tagline}
          </p>
        </div>
      </div>

      {creator.socialLinks.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2 border-t border-zinc-800/80 pt-4">
          {creator.socialLinks.map((link) => (
            <a
              key={`${link.platform}-${link.url}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950/70 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
            >
              <span>{PLATFORM_LABELS[link.platform]}</span>
              <ExternalLink className="h-3 w-3 text-zinc-500" />
            </a>
          ))}
        </div>
      ) : null}
    </div>
  );
}
