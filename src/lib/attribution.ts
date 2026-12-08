import { TrafficSource } from "@/types";

const REF_SESSION_PREFIX = "nexusbio_ref_";
const VIEW_SESSION_PREFIX = "nexusbio_viewed_";

export const TRAFFIC_SOURCE_LABELS: Record<TrafficSource, string> = {
  TIKTOK: "TikTok",
  X: "X (Twitter)",
  DISCORD: "Discord",
  THREADS: "Threads",
  DIRECT: "Truy cập trực tiếp",
};

export function normalizeTrafficSource(
  rawRef: string | null | undefined
): TrafficSource {
  if (!rawRef) return "DIRECT";
  const normalized = rawRef.trim().toLowerCase();
  if (normalized === "tiktok" || normalized === "tt") return "TIKTOK";
  if (normalized === "x" || normalized === "twitter") return "X";
  if (normalized === "discord" || normalized === "dc") return "DISCORD";
  if (normalized === "threads") return "THREADS";
  return "DIRECT";
}

/**
 * Capture ?ref= on page visit and persist across F5 / navigation in sessionStorage.
 * Keeps existing non-direct source if user reloads without ?ref= in the same session.
 */
export function captureAndGetTrafficSource(
  creatorId: string,
  rawRef: string | null
): TrafficSource {
  const incoming = normalizeTrafficSource(rawRef);
  if (typeof window === "undefined") return incoming;

  const key = `${REF_SESSION_PREFIX}${creatorId}`;
  try {
    if (incoming !== "DIRECT") {
      window.sessionStorage.setItem(key, incoming);
      return incoming;
    }
    const existing = window.sessionStorage.getItem(key);
    if (existing) {
      return normalizeTrafficSource(existing);
    }
    window.sessionStorage.setItem(key, "DIRECT");
    return "DIRECT";
  } catch {
    return incoming;
  }
}

export function getStoredTrafficSource(creatorId: string): TrafficSource {
  if (typeof window === "undefined") return "DIRECT";
  try {
    const existing = window.sessionStorage.getItem(
      `${REF_SESSION_PREFIX}${creatorId}`
    );
    return normalizeTrafficSource(existing);
  } catch {
    return "DIRECT";
  }
}

/**
 * Prevents F5 spam from inflating view counts for the same creator+source in one session,
 * while still recording a fresh view when switching ?ref= channels during demo.
 */
export function shouldRecordViewInSession(
  creatorId: string,
  source: TrafficSource
): boolean {
  if (typeof window === "undefined") return false;
  const key = `${VIEW_SESSION_PREFIX}${creatorId}_${source}`;
  try {
    if (window.sessionStorage.getItem(key) === "1") {
      return false;
    }
    window.sessionStorage.setItem(key, "1");
    return true;
  } catch {
    return true;
  }
}
