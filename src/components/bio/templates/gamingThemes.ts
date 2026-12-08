import { GamingSubTheme } from "@/types";

export interface GamingThemeConfig {
  id: GamingSubTheme;
  gameTitle: string;
  badgeLabel: string;
  backdropClass: string;
  badgeClass: string;
  cardAccentClass: string;
  buttonClass: string;
  slotSelectedClass: string;
  labels: {
    rank: string;
    character: string;
    stat: string;
    laneOrServer: string;
    code: string;
  };
}

export const GAMING_THEME_CONFIG: Record<GamingSubTheme, GamingThemeConfig> = {
  VALORANT: {
    id: "VALORANT",
    gameTitle: "VALORANT",
    badgeLabel: "VALORANT • COACH & DUO",
    backdropClass: "from-rose-950/45 via-zinc-950 to-zinc-950",
    badgeClass: "border-rose-500/40 bg-rose-500/15 text-rose-300",
    cardAccentClass: "border-rose-500/25 bg-rose-950/20",
    buttonClass: "bg-rose-600 hover:bg-rose-500 text-white",
    slotSelectedClass: "border-rose-500 bg-rose-500/20 text-rose-200",
    labels: {
      rank: "Mức Rank hiện tại",
      character: "Main Agent",
      stat: "Chỉ số K/D & Headshot",
      laneOrServer: "Server thi đấu",
      code: "Mã Crosshair",
    },
  },
  LIEN_QUAN: {
    id: "LIEN_QUAN",
    gameTitle: "LIÊN QUÂN MOBILE",
    badgeLabel: "LIÊN QUÂN • COACH & LEO RANK",
    backdropClass: "from-amber-950/40 via-zinc-950 to-zinc-950",
    badgeClass: "border-amber-500/40 bg-amber-500/15 text-amber-300",
    cardAccentClass: "border-amber-500/25 bg-amber-950/20",
    buttonClass: "bg-amber-600 hover:bg-amber-500 text-zinc-950",
    slotSelectedClass: "border-amber-500 bg-amber-500/20 text-amber-200",
    labels: {
      rank: "Bậc Rank cao nhất",
      character: "Tướng tủ",
      stat: "Tỷ lệ thắng",
      laneOrServer: "Vị trí đi đường",
      code: "In-game ID / Quân đoàn",
    },
  },
  IDENTITY_V: {
    id: "IDENTITY_V",
    gameTitle: "IDENTITY V",
    badgeLabel: "IDENTITY V • S-BADGE MENTOR",
    backdropClass: "from-violet-950/50 via-zinc-950 to-zinc-950",
    badgeClass: "border-violet-400/40 bg-violet-500/15 text-violet-300",
    cardAccentClass: "border-violet-500/25 bg-violet-950/20",
    buttonClass: "bg-violet-600 hover:bg-violet-500 text-white",
    slotSelectedClass: "border-violet-500 bg-violet-500/20 text-violet-200",
    labels: {
      rank: "Tier Rank",
      character: "Phe & Nhân vật tủ",
      stat: "Huy hiệu & Winrate",
      laneOrServer: "Máy chủ",
      code: "ID & Huy hiệu",
    },
  },
};
