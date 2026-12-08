import { AppState } from "@/types";

export const SCHEMA_VERSION = 1;

export const SEED_DATA: AppState = {
  schemaVersion: SCHEMA_VERSION,
  creators: [
    {
      id: "creator-kira",
      slug: "kira-valorant",
      displayName: "Kira Vũ • Valorant Coach",
      avatarUrl: "/presets/avatar-valorant.svg",
      tagline:
        "Immortal 3 (480 RR) | Coaching Aim, Crosshair Placement & Game Sense 1-1.",
      category: "GAMING",
      subTheme: "VALORANT",
      socialLinks: [
        { platform: "TIKTOK", url: "https://tiktok.com/@kiravalorant" },
        { platform: "DISCORD", url: "https://discord.gg/kiraval" },
        { platform: "YOUTUBE", url: "https://youtube.com/@kiravalorant" },
      ],
      bankConfig: {
        bankId: "MB",
        accountNo: "0988123456",
        accountName: "VU MINH KIRA",
      },
      metadata: {
        rank: "Immortal 3 • 480 RR",
        mainCharacter: "Jett / Clove / Reyna",
        winRateOrKd: "K/D 1.38 • HS 31%",
        serverOrLane: "Singapore / Hong Kong",
        crosshairOrId: "0;P;c;5;h;0;f;0;0l;4;0o;2;0a;1;0f;0;1b;0",
        highlightVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    },
    {
      id: "creator-ryu",
      slug: "ryu-lienquan",
      displayName: "Ryu • Chiến Tướng Liên Quân",
      avatarUrl: "/presets/avatar-lienquan.svg",
      tagline:
        "Top Thách Đấu đi Rừng & Mid | Coaching Macro kiểm soát mục tiêu và leo rank.",
      category: "GAMING",
      subTheme: "LIEN_QUAN",
      socialLinks: [
        { platform: "TIKTOK", url: "https://tiktok.com/@ryulq" },
        { platform: "YOUTUBE", url: "https://youtube.com/@ryulq" },
        { platform: "DISCORD", url: "https://discord.gg/ryulq" },
      ],
      bankConfig: {
        bankId: "TCB",
        accountNo: "190366889900",
        accountName: "NGUYEN HOANG RYU",
      },
      metadata: {
        rank: "Chiến Tướng 65★",
        mainCharacter: "Nakroth / Paine / Raz",
        winRateOrKd: "Tỷ lệ thắng 68.4%",
        serverOrLane: "Đi Rừng & Đường Giữa",
        crosshairOrId: "ID: 884920114 (Clan: NEXUS)",
      },
    },
    {
      id: "creator-noctis",
      slug: "noctis-idv",
      displayName: "Noctis • Top Hunter IDV",
      avatarUrl: "/presets/avatar-identityv.svg",
      tagline:
        "S-Badge Naiad & Opera Singer | Phân tích Replay, tối ưu Camp & Kite 1-1.",
      category: "GAMING",
      subTheme: "IDENTITY_V",
      socialLinks: [
        { platform: "X", url: "https://x.com/noctisidv" },
        { platform: "DISCORD", url: "https://discord.gg/noctisidv" },
        { platform: "TIKTOK", url: "https://tiktok.com/@noctisidv" },
      ],
      bankConfig: {
        bankId: "ACB",
        accountNo: "188299011",
        accountName: "TRAN BAO NOCTIS",
      },
      metadata: {
        rank: "Dragon Tier • 42★",
        mainCharacter: "Hunter (Naiad / Opera Singer)",
        winRateOrKd: "82% Winrate • S-Badge",
        serverOrLane: "Asia Server",
        crosshairOrId: "ID: 44190238 (S-Badge #14)",
      },
    },
    {
      id: "creator-minhanh",
      slug: "minhanh-ielts",
      displayName: "Minh Anh • IELTS 8.5 Mentor",
      avatarUrl: "/presets/avatar-coach.svg",
      tagline:
        "Cố vấn Speaking & Tư duy phản biện IELTS 1-1 | Lộ trình tăng 1.5 band trong 8 tuần.",
      category: "COACHING",
      subTheme: "DEFAULT",
      socialLinks: [
        { platform: "TIKTOK", url: "https://tiktok.com/@minhanhielts" },
        { platform: "INSTAGRAM", url: "https://instagram.com/minhanh.ielts" },
        { platform: "YOUTUBE", url: "https://youtube.com/@minhanhielts" },
      ],
      bankConfig: {
        bankId: "VCB",
        accountNo: "1029384756",
        accountName: "DANG MINH ANH",
      },
      metadata: {
        credentials: [
          "IELTS 8.5 Overall (Speaking 8.5)",
          "Chứng chỉ TESOL Quốc tế",
          "5+ năm Mentoring 1-1 (300+ học viên)",
        ],
        beforeAfterText:
          "Học viên Minh Khang: Band 5.5 → 7.5 Speaking sau 8 tuần luyện phản xạ & sửa lỗi phát âm thực chiến.",
        introVideoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      },
    },
    {
      id: "creator-mochi",
      slug: "mochi-studio",
      displayName: "Mochi Studio • Digital Artist",
      avatarUrl: "/presets/avatar-artist.svg",
      tagline:
        "Anime Illustration, Chibi & VTuber Stream Overlay | Nhận đơn cá nhân & thương mại.",
      category: "ARTIST",
      subTheme: "DEFAULT",
      socialLinks: [
        { platform: "X", url: "https://x.com/mochistudio_vn" },
        { platform: "INSTAGRAM", url: "https://instagram.com/mochistudio.vn" },
        { platform: "DISCORD", url: "https://discord.gg/mochistudio" },
      ],
      bankConfig: {
        bankId: "TPB",
        accountNo: "04455667788",
        accountName: "LE THAO MOCHI",
      },
      metadata: {
        totalSlots: 5,
        availableSlots: 2,
        termsOfService:
          "• Thanh toán cọc 50% qua VietQR để giữ slot và bắt đầu phác thảo.\n• Miễn phí chỉnh sửa tối đa 2 lần ở bước Sketch và 1 lần màu cơ bản.\n• Bàn giao file PNG/PSD chất lượng cao 300 DPI qua Google Drive/Discord.\n• Không nhận nội dung vi phạm bản quyền hoặc NSFW.",
        portfolioImages: [
          "/presets/art-1.svg",
          "/presets/art-2.svg",
          "/presets/art-3.svg",
          "/presets/art-4.svg",
        ],
      },
    },
  ],
  services: [
    // Kira Valorant
    {
      id: "svc-kira-1",
      creatorId: "creator-kira",
      title: "Coaching VOD Review & Aim 1-1",
      description:
        "Phân tích trực tiếp 1 trận đấu rank của bạn, sửa góc kê tâm, di chuyển và ra quyết định clutch.",
      price: 150000,
      depositPercent: 100,
      durationOrDelivery: "60 phút",
      availableTimeSlots: ["19:00", "20:00", "21:00", "22:00"],
    },
    {
      id: "svc-kira-2",
      creatorId: "creator-kira",
      title: "Duo Queue & Live Callout (2 Trận)",
      description:
        "Chơi cùng và callout chiến thuật thực chiến trên Discord giúp bạn nắm nhịp độ map.",
      price: 200000,
      depositPercent: 100,
      durationOrDelivery: "90 phút",
      availableTimeSlots: ["20:30", "22:30"],
    },
    // Ryu Liên Quân
    {
      id: "svc-ryu-1",
      creatorId: "creator-ryu",
      title: "Coaching Macro Đi Rừng & Kiểm soát",
      description:
        "Hướng dẫn vòng rừng, đọc map, ép trụ và chia tài nguyên chuẩn giải đấu.",
      price: 120000,
      depositPercent: 100,
      durationOrDelivery: "60 phút",
      availableTimeSlots: ["18:00", "19:30", "21:00"],
    },
    {
      id: "svc-ryu-2",
      creatorId: "creator-ryu",
      title: "Duo Leo Rank Chiến Tướng (Theo giờ)",
      description:
        "Đánh cặp cùng call chiến thuật trực tiếp qua Voice Discord hoặc In-game.",
      price: 180000,
      depositPercent: 100,
      durationOrDelivery: "60 phút",
      availableTimeSlots: ["20:00", "22:00"],
    },
    // Noctis Identity V
    {
      id: "svc-noctis-1",
      creatorId: "creator-noctis",
      title: "Phân tích Replay & Kỹ năng Kite/Camp",
      description:
        "Chấm điểm từng pha xử lý, tối ưu bảng nội tại và đường chạy theo từng map.",
      price: 100000,
      depositPercent: 100,
      durationOrDelivery: "45 phút",
      availableTimeSlots: ["19:00", "20:00", "21:30"],
    },
    {
      id: "svc-noctis-2",
      creatorId: "creator-noctis",
      title: "Duo Rank Survivor (60 phút)",
      description:
        "Hỗ trợ call vị trí Hunter, cứu ghế chuẩn nhịp và mở cổng an toàn.",
      price: 140000,
      depositPercent: 100,
      durationOrDelivery: "60 phút",
      availableTimeSlots: ["21:00", "22:30"],
    },
    // Minh Anh IELTS
    {
      id: "svc-coach-1",
      creatorId: "creator-minhanh",
      title: "Mock Test & Đánh giá Speaking 1-1",
      description:
        "Thi thử đủ 3 Part theo chuẩn phòng thi thật, chấm điểm chi tiết 4 tiêu chí và lên lộ trình cá nhân.",
      price: 199000,
      depositPercent: 100,
      durationOrDelivery: "45 phút",
      availableTimeSlots: ["09:00", "14:00", "20:00", "21:00"],
    },
    {
      id: "svc-coach-2",
      creatorId: "creator-minhanh",
      title: "Gói Đồng hành Tăng tốc 4 Tuần (8 Buổi)",
      description:
        "Kèm cặp 1-1 chuyên sâu, sửa bài nói hàng tuần qua Discord/Google Meet và bộ từ vựng ăn điểm.",
      price: 2400000,
      depositPercent: 100,
      durationOrDelivery: "4 tuần (8 buổi)",
    },
    // Mochi Studio Artist
    {
      id: "svc-art-1",
      creatorId: "creator-mochi",
      title: "Gói Avatar / Bust-up Anime",
      description:
        "Vẽ chân dung từ vai trở lên theo phong cách Anime Cel-shade, tặng kèm nền gradient đơn giản.",
      price: 350000,
      depositPercent: 50,
      durationOrDelivery: "3-5 ngày",
    },
    {
      id: "svc-art-2",
      creatorId: "creator-mochi",
      title: "Gói Half-body Chi tiết",
      description:
        "Vẽ nửa người kèm phụ kiện/vũ khí nhẹ, thích hợp làm ảnh bìa, thẻ nhân vật hoặc quà tặng.",
      price: 600000,
      depositPercent: 50,
      durationOrDelivery: "5-7 ngày",
    },
    {
      id: "svc-art-3",
      creatorId: "creator-mochi",
      title: "Bộ Stream Overlay & Chibi Mascot",
      description:
        "Thiết kế khung stream trọn gói (Starting/Chatting/Gameplay) kèm 1 Chibi biểu cảm.",
      price: 900000,
      depositPercent: 50,
      durationOrDelivery: "7-10 ngày",
    },
  ],
  orders: [
    {
      orderCode: "NXB7421",
      creatorId: "creator-kira",
      serviceId: "svc-kira-1",
      customerName: "Hoàng Nam",
      customerContact: "namhoang#8821",
      selectedSlot: "19:00",
      note: "Muốn sửa lỗi kê tâm khi entry site Ascent bằng Jett.",
      amountPaid: 150000,
      trafficSource: "TIKTOK",
      status: "COMPLETED",
      meetingOrDeliveryLink: "https://discord.gg/kiraval-room-7421",
      createdAt: "2026-12-06T14:20:00.000Z",
    },
    {
      orderCode: "NXB7810",
      creatorId: "creator-kira",
      serviceId: "svc-kira-2",
      customerName: "Hoàng Nam",
      customerContact: "namhoang#8821",
      selectedSlot: "20:30",
      note: "Đặt lịch Duo tiếp tục ôn tập chiến thuật thủ site.",
      amountPaid: 200000,
      trafficSource: "TIKTOK",
      status: "PAID",
      meetingOrDeliveryLink: "https://discord.gg/kiraval-room-7810",
      createdAt: "2026-12-07T10:15:00.000Z",
    },
    {
      orderCode: "NXB8104",
      creatorId: "creator-kira",
      serviceId: "svc-kira-1",
      customerName: "Tuấn Kiệt",
      customerContact: "kietval#102",
      selectedSlot: "21:00",
      note: "Đang kẹt ở Plat 2, cần xem lại 1 trận Haven.",
      amountPaid: 150000,
      trafficSource: "DISCORD",
      status: "PAID",
      meetingOrDeliveryLink: "https://discord.gg/kiraval-room-8104",
      createdAt: "2026-12-07T16:40:00.000Z",
    },
    {
      orderCode: "NXB8295",
      creatorId: "creator-mochi",
      serviceId: "svc-art-2",
      customerName: "Linh Chi",
      customerContact: "linhchi.vtuber@gmail.com",
      note: "Nhân vật nữ tóc bạch kim, áo khoác cyber tím neon.",
      amountPaid: 300000,
      trafficSource: "X",
      status: "PAID",
      meetingOrDeliveryLink: "https://discord.gg/mochistudio-order-8295",
      createdAt: "2026-12-07T18:05:00.000Z",
    },
    {
      orderCode: "NXB8312",
      creatorId: "creator-minhanh",
      serviceId: "svc-coach-1",
      customerName: "Bảo Trâm",
      customerContact: "baotram.uni@gmail.com",
      selectedSlot: "20:00",
      note: "Cần test Speaking mục tiêu 7.0 để nộp hồ sơ du học.",
      amountPaid: 199000,
      trafficSource: "THREADS",
      status: "COMPLETED",
      meetingOrDeliveryLink: "https://meet.google.com/nxb-8312-ielts",
      createdAt: "2026-12-07T12:30:00.000Z",
    },
  ],
  trafficStats: [
    // Kira Valorant
    { creatorId: "creator-kira", source: "TIKTOK", views: 420 },
    { creatorId: "creator-kira", source: "DISCORD", views: 185 },
    { creatorId: "creator-kira", source: "X", views: 95 },
    { creatorId: "creator-kira", source: "THREADS", views: 60 },
    { creatorId: "creator-kira", source: "DIRECT", views: 110 },
    // Ryu Liên Quân
    { creatorId: "creator-ryu", source: "TIKTOK", views: 310 },
    { creatorId: "creator-ryu", source: "DISCORD", views: 120 },
    { creatorId: "creator-ryu", source: "X", views: 40 },
    { creatorId: "creator-ryu", source: "THREADS", views: 55 },
    { creatorId: "creator-ryu", source: "DIRECT", views: 75 },
    // Noctis IDV
    { creatorId: "creator-noctis", source: "X", views: 210 },
    { creatorId: "creator-noctis", source: "DISCORD", views: 150 },
    { creatorId: "creator-noctis", source: "TIKTOK", views: 140 },
    { creatorId: "creator-noctis", source: "THREADS", views: 35 },
    { creatorId: "creator-noctis", source: "DIRECT", views: 50 },
    // Minh Anh IELTS
    { creatorId: "creator-minhanh", source: "THREADS", views: 260 },
    { creatorId: "creator-minhanh", source: "TIKTOK", views: 290 },
    { creatorId: "creator-minhanh", source: "X", views: 45 },
    { creatorId: "creator-minhanh", source: "DISCORD", views: 30 },
    { creatorId: "creator-minhanh", source: "DIRECT", views: 90 },
    // Mochi Studio
    { creatorId: "creator-mochi", source: "X", views: 340 },
    { creatorId: "creator-mochi", source: "DISCORD", views: 165 },
    { creatorId: "creator-mochi", source: "THREADS", views: 130 },
    { creatorId: "creator-mochi", source: "TIKTOK", views: 115 },
    { creatorId: "creator-mochi", source: "DIRECT", views: 80 },
  ],
};
