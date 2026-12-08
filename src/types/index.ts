export type CreatorCategory = "GAMING" | "COACHING" | "ARTIST";

export type GamingSubTheme = "VALORANT" | "LIEN_QUAN" | "IDENTITY_V";

export type CreatorSubTheme = GamingSubTheme | "DEFAULT";

export type SocialPlatform =
  | "TIKTOK"
  | "X"
  | "DISCORD"
  | "INSTAGRAM"
  | "YOUTUBE";

export type TrafficSource =
  | "TIKTOK"
  | "X"
  | "DISCORD"
  | "THREADS"
  | "DIRECT";

export type OrderStatus = "PENDING" | "PAID" | "COMPLETED";

export type DemoRole = "GUEST" | "OWNER";

export interface SocialLinkItem {
  platform: SocialPlatform;
  url: string;
}

export interface BankConfig {
  bankId: string;
  accountNo: string;
  accountName: string;
}

export interface CreatorMetadata {
  // Gaming & Esports
  rank?: string;
  mainCharacter?: string;
  winRateOrKd?: string;
  crosshairOrId?: string;
  serverOrLane?: string;
  highlightVideoUrl?: string;
  // Coaching & Gia sư
  credentials?: string[];
  beforeAfterText?: string;
  introVideoUrl?: string;
  // Commission Artist
  totalSlots?: number;
  availableSlots?: number;
  termsOfService?: string;
  portfolioImages?: string[];
}

// 1. Hồ sơ nhà cung cấp dịch vụ (Bio Profile)
export interface CreatorProfile {
  id: string;
  slug: string;
  displayName: string;
  avatarUrl: string;
  tagline: string;
  category: CreatorCategory;
  subTheme?: CreatorSubTheme;
  socialLinks: SocialLinkItem[];
  bankConfig: BankConfig;
  metadata: CreatorMetadata;
}

// 2. Danh mục dịch vụ cung cấp
export interface ServiceItem {
  id: string;
  creatorId: string;
  title: string;
  description: string;
  price: number; // Đơn vị: VND
  depositPercent: number; // 100 cho booking giờ, 50 cho commission
  durationOrDelivery: string; // VD: "60 phút" hoặc "5-7 ngày"
  availableTimeSlots?: string[]; // VD: ["19:00", "20:00", "21:00"]
}

// 3. Đơn đặt lịch / Giao dịch
export interface BookingOrder {
  orderCode: string;
  creatorId: string;
  serviceId: string;
  customerName: string;
  customerContact: string; // Discord ID / Email / In-game ID
  selectedSlot?: string;
  note: string;
  amountPaid: number;
  trafficSource: TrafficSource;
  status: OrderStatus;
  meetingOrDeliveryLink: string;
  createdAt: string;
}

// 4. Thống kê lượt truy cập theo nguồn ?ref= cho Attribution Analytics
export interface TrafficViewStat {
  creatorId: string;
  source: TrafficSource;
  views: number;
}

export interface AppState {
  schemaVersion: number;
  creators: CreatorProfile[];
  services: ServiceItem[];
  orders: BookingOrder[];
  trafficStats: TrafficViewStat[];
}
