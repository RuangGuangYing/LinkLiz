"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  Palette,
  Plus,
  Rocket,
  Trash2,
} from "lucide-react";
import {
  CreatorCategory,
  CreatorProfile,
  GamingSubTheme,
  SocialLinkItem,
} from "@/types";
import { CreateServiceDraft, useBioStore } from "@/context/BioStoreContext";
import { SUPPORTED_BANKS } from "@/lib/vietqr";
import { slugify } from "@/lib/utils";

interface ServiceFormRow {
  title: string;
  description: string;
  price: string;
  depositPercent: number;
  durationOrDelivery: string;
  slotsText: string;
}

const AVATAR_PRESETS = [
  { label: "Valorant", url: "/presets/avatar-valorant.svg" },
  { label: "Liên Quân", url: "/presets/avatar-lienquan.svg" },
  { label: "Identity V", url: "/presets/avatar-identityv.svg" },
  { label: "Coach / Mentor", url: "/presets/avatar-coach.svg" },
  { label: "Artist Studio", url: "/presets/avatar-artist.svg" },
];

const ART_PRESETS = [
  { label: "Anime Half-body", url: "/presets/art-1.svg" },
  { label: "Stream Overlay", url: "/presets/art-2.svg" },
  { label: "Chibi Mascot", url: "/presets/art-3.svg" },
  { label: "Full-body Art", url: "/presets/art-4.svg" },
];

const GAMING_SUBTHEMES: { id: GamingSubTheme; label: string }[] = [
  { id: "VALORANT", label: "Valorant" },
  { id: "LIEN_QUAN", label: "Liên Quân Mobile" },
  { id: "IDENTITY_V", label: "Identity V" },
];

function createDefaultService(category: CreatorCategory): ServiceFormRow {
  if (category === "ARTIST") {
    return {
      title: "Gói Avatar / Bust-up Anime",
      description: "Vẽ chân dung cel-shade sắc nét, giao file PNG 300 DPI.",
      price: "350000",
      depositPercent: 50,
      durationOrDelivery: "3-5 ngày",
      slotsText: "",
    };
  }
  if (category === "COACHING") {
    return {
      title: "Đánh giá năng lực & Lộ trình 1-1",
      description: "Kiểm tra trình độ thực tế và đề xuất kế hoạch học tập.",
      price: "199000",
      depositPercent: 100,
      durationOrDelivery: "45 phút",
      slotsText: "09:00, 14:00, 20:00",
    };
  }
  return {
    title: "Coaching VOD Review & Leo Rank 1-1",
    description: "Phân tích lối chơi, sửa lỗi di chuyển và tư duy giao tranh.",
    price: "150000",
    depositPercent: 100,
    durationOrDelivery: "60 phút",
    slotsText: "19:00, 20:00, 21:00",
  };
}

export function BioBuilderForm() {
  const { createCreatorWithServices } = useBioStore();

  const [category, setCategory] = useState<CreatorCategory>("GAMING");
  const [subTheme, setSubTheme] = useState<GamingSubTheme>("VALORANT");
  const [displayName, setDisplayName] = useState("");
  const [customSlug, setCustomSlug] = useState("");
  const [tagline, setTagline] = useState("");
  const [avatarUrl, setAvatarUrl] = useState(AVATAR_PRESETS[0].url);

  // Social links
  const [tiktokUrl, setTiktokUrl] = useState("https://tiktok.com/@creator");
  const [discordUrl, setDiscordUrl] = useState("https://discord.gg/nexusbio");

  // Bank config
  const [bankId, setBankId] = useState("MB");
  const [accountNo, setAccountNo] = useState("0988123456");
  const [accountName, setAccountName] = useState("NGUYEN VAN A");

  // Gaming metadata
  const [rank, setRank] = useState("Immortal 2");
  const [mainCharacter, setMainCharacter] = useState("Jett / Omen");
  const [winRateOrKd, setWinRateOrKd] = useState("K/D 1.32 • HS 29%");
  const [serverOrLane, setServerOrLane] = useState("Singapore");
  const [crosshairOrId, setCrosshairOrId] = useState(
    "0;P;c;5;h;0;f;0;0l;4;0o;2;0a;1"
  );

  // Coaching metadata
  const [credentialsText, setCredentialsText] = useState(
    "IELTS 8.0 Overall, TESOL Certified, 4 năm kinh nghiệm Mentor"
  );
  const [beforeAfterText, setBeforeAfterText] = useState(
    "Học viên tăng từ 5.5 lên 7.0 sau 6 tuần kèm 1-1."
  );

  // Artist metadata
  const [totalSlots, setTotalSlots] = useState("5");
  const [availableSlots, setAvailableSlots] = useState("3");
  const [tosText, setTosText] = useState(
    "• Cọc 50% giữ slot qua VietQR.\n• Sửa miễn phí 2 lần ở bước Sketch.\n• Giao file PNG chất lượng cao qua Discord/Drive."
  );
  const [selectedArt, setSelectedArt] = useState<string[]>([
    "/presets/art-1.svg",
    "/presets/art-2.svg",
  ]);

  // Services
  const [services, setServices] = useState<ServiceFormRow[]>([
    createDefaultService("GAMING"),
  ]);

  const [formError, setFormError] = useState<string | null>(null);
  const [publishedCreator, setPublishedCreator] =
    useState<CreatorProfile | null>(null);

  const handleCategoryChange = (nextCategory: CreatorCategory) => {
    setCategory(nextCategory);
    if (nextCategory === "GAMING") {
      setAvatarUrl(AVATAR_PRESETS[0].url);
    } else if (nextCategory === "COACHING") {
      setAvatarUrl(AVATAR_PRESETS[3].url);
    } else {
      setAvatarUrl(AVATAR_PRESETS[4].url);
    }
    setServices([createDefaultService(nextCategory)]);
    setPublishedCreator(null);
  };

  const toggleArtPreset = (url: string) => {
    setSelectedArt((prev) =>
      prev.includes(url) ? prev.filter((item) => item !== url) : [...prev, url]
    );
  };

  const updateServiceRow = (
    idx: number,
    patch: Partial<ServiceFormRow>
  ) => {
    setServices((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, ...patch } : row))
    );
  };

  const handleAddService = () => {
    if (services.length >= 4) return;
    setServices((prev) => [...prev, createDefaultService(category)]);
  };

  const handleRemoveService = (idx: number) => {
    if (services.length <= 1) return;
    setServices((prev) => prev.filter((_, i) => i !== idx));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim() || !tagline.trim()) {
      setFormError("Vui lòng nhập Tên hiển thị và Mô tả ngắn (Tagline).");
      return;
    }
    if (!accountNo.trim() || !accountName.trim()) {
      setFormError("Vui lòng nhập đầy đủ Số tài khoản và Tên chủ tài khoản VietQR.");
      return;
    }
    const validServices: CreateServiceDraft[] = services
      .filter((s) => s.title.trim() && Number(s.price) > 0)
      .map((s) => {
        const parsedSlots = s.slotsText
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
        return {
          title: s.title,
          description: s.description || "Dịch vụ đặt lịch trực tiếp qua LinkLiz.",
          price: Number(s.price),
          depositPercent: category === "ARTIST" ? s.depositPercent : 100,
          durationOrDelivery: s.durationOrDelivery || "60 phút",
          availableTimeSlots: parsedSlots.length > 0 ? parsedSlots : undefined,
        };
      });

    if (validServices.length === 0) {
      setFormError("Cần ít nhất 1 gói dịch vụ hợp lệ có giá > 0đ.");
      return;
    }

    setFormError(null);

    const socialLinks: SocialLinkItem[] = [];
    if (tiktokUrl.trim()) {
      socialLinks.push({ platform: "TIKTOK", url: tiktokUrl.trim() });
    }
    if (discordUrl.trim()) {
      socialLinks.push({ platform: "DISCORD", url: discordUrl.trim() });
    }

    const totalNum = Math.max(1, Number(totalSlots) || 5);
    const availNum = Math.min(totalNum, Math.max(0, Number(availableSlots) || 0));

    const created = createCreatorWithServices(
      {
        slug: customSlug.trim() || slugify(displayName),
        displayName: displayName.trim(),
        avatarUrl: avatarUrl.trim() || AVATAR_PRESETS[0].url,
        tagline: tagline.trim(),
        category,
        subTheme: category === "GAMING" ? subTheme : "DEFAULT",
        socialLinks,
        bankConfig: {
          bankId,
          accountNo: accountNo.trim(),
          accountName: accountName.trim(),
        },
        metadata:
          category === "GAMING"
            ? {
              rank,
              mainCharacter,
              winRateOrKd,
              serverOrLane,
              crosshairOrId,
            }
            : category === "COACHING"
              ? {
                credentials: credentialsText
                  .split(",")
                  .map((c) => c.trim())
                  .filter(Boolean),
                beforeAfterText,
              }
              : {
                totalSlots: totalNum,
                availableSlots: availNum,
                termsOfService: tosText,
                portfolioImages:
                  selectedArt.length > 0 ? selectedArt : ["/presets/art-1.svg"],
              },
      },
      validServices
    );

    setPublishedCreator(created);
  };

  const previewSlug = customSlug.trim()
    ? slugify(customSlug)
    : displayName.trim()
      ? slugify(displayName)
      : "ten-bio-cua-ban";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white">
            Trình Khởi tạo Bio-Portfolio Tự động (Form-to-UI)
          </h2>
          <p className="text-xs text-zinc-400">
            Điền thông số chuyên môn theo ngành, hệ thống tự động dựng trang Bio
            hoạt động ngay trên trình duyệt.
          </p>
        </div>
      </div>

      {publishedCreator ? (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-950/25 p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white">
                Đã xuất bản trang Bio: {publishedCreator.displayName}
              </h3>
              <p className="mt-0.5 text-xs text-zinc-300">
                Đường dẫn hoạt động ngay:{" "}
                <code className="font-mono text-emerald-300">
                  /u/{publishedCreator.slug}
                </code>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              href={`/u/${publishedCreator.slug}?ref=tiktok`}
              className="rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2 font-mono text-xs text-zinc-200 hover:border-zinc-500"
            >
              Mở kèm ?ref=tiktok
            </Link>
            <Link
              href={`/u/${publishedCreator.slug}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-500"
            >
              <span>Xem trang Bio ngay</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      ) : null}

      <form onSubmit={handlePublish} className="space-y-6">
        {/* Step 1: Select Vertical */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h3 className="text-sm font-bold text-white">
            1. Chọn Ngành nghề & Giao diện Chuyên biệt
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                id: "GAMING" as const,
                label: "Gaming & Esports",
                desc: "3 Theme: Valorant, Liên Quân, Identity V",
                icon: Gamepad2,
              },
              {
                id: "COACHING" as const,
                label: "Coaching & Gia sư",
                desc: "Chứng chỉ, Before/After & Lộ trình",
                icon: GraduationCap,
              },
              {
                id: "ARTIST" as const,
                label: "Commission Artist",
                desc: "Trừ Slot thời gian thực, Art Grid & Cọc 50%",
                icon: Palette,
              },
            ].map((item) => {
              const Icon = item.icon;
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCategoryChange(item.id)}
                  className={`rounded-xl border p-4 text-left transition ${active
                      ? "border-indigo-500 bg-indigo-500/15 text-white"
                      : "border-zinc-800 bg-zinc-950/70 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                    }`}
                >
                  <Icon
                    className={`h-5 w-5 ${active ? "text-indigo-400" : "text-zinc-500"}`}
                  />
                  <div className="mt-2 text-sm font-bold">{item.label}</div>
                  <div className="mt-0.5 text-xs opacity-80">{item.desc}</div>
                </button>
              );
            })}
          </div>

          {category === "GAMING" ? (
            <div className="mt-4 border-t border-zinc-800/80 pt-4">
              <label className="mb-2 block text-xs font-semibold text-zinc-300">
                Chọn Sub-theme Tựa game
              </label>
              <div className="flex flex-wrap gap-2">
                {GAMING_SUBTHEMES.map((game) => (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => setSubTheme(game.id)}
                    className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${subTheme === game.id
                        ? "border-rose-500 bg-rose-500/20 text-rose-200"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700"
                      }`}
                  >
                    {game.label}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        {/* Step 2: Profile & VietQR Bank Config */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h3 className="text-sm font-bold text-white">
            2. Thông tin Định danh & Tài khoản VietQR
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Tên hiển thị <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="VD: Alex • Valorant Immortal Coach"
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Đường dẫn Bio (Slug)
              </label>
              <div className="flex items-center rounded-xl border border-zinc-800 bg-zinc-950 px-3">
                <span className="font-mono text-xs text-zinc-500">/u/</span>
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value)}
                  placeholder={previewSlug}
                  className="w-full bg-transparent px-1.5 py-2.5 font-mono text-sm text-indigo-300 placeholder:text-zinc-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Mô tả ngắn (Tagline) <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="VD: Coaching 1-1 kiểm soát map, sửa tâm và chiến thuật leo rank."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                Chọn Avatar mẫu
              </label>
              <div className="flex flex-wrap items-center gap-2.5">
                {AVATAR_PRESETS.map((preset) => (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setAvatarUrl(preset.url)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition ${avatarUrl === preset.url
                        ? "border-indigo-500 bg-indigo-500/15 text-white"
                        : "border-zinc-800 bg-zinc-950 text-zinc-400"
                      }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      className="h-6 w-6 rounded-md"
                    />
                    <span>{preset.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Link TikTok
              </label>
              <input
                type="url"
                value={tiktokUrl}
                onChange={(e) => setTiktokUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Link Discord / Cộng đồng
              </label>
              <input
                type="url"
                value={discordUrl}
                onChange={(e) => setDiscordUrl(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Bank Config */}
          <div className="mt-4 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-4 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Ngân hàng VietQR
              </label>
              <select
                value={bankId}
                onChange={(e) => setBankId(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              >
                {SUPPORTED_BANKS.map((bank) => (
                  <option key={bank.id} value={bank.id}>
                    {bank.id} — {bank.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Số tài khoản
              </label>
              <input
                type="text"
                value={accountNo}
                onChange={(e) => setAccountNo(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-300">
                Chủ tài khoản (Không dấu)
              </label>
              <input
                type="text"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-sm uppercase text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Step 3: Dynamic Metadata */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <h3 className="text-sm font-bold text-white">
            3. Thông số Đặc thù theo Ngành ({category})
          </h3>

          {category === "GAMING" ? (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Mức Rank hiện tại
                </label>
                <input
                  type="text"
                  value={rank}
                  onChange={(e) => setRank(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Nhân vật / Tướng tủ
                </label>
                <input
                  type="text"
                  value={mainCharacter}
                  onChange={(e) => setMainCharacter(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Winrate / Chỉ số K/D
                </label>
                <input
                  type="text"
                  value={winRateOrKd}
                  onChange={(e) => setWinRateOrKd(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Server / Vị trí đi đường
                </label>
                <input
                  type="text"
                  value={serverOrLane}
                  onChange={(e) => setServerOrLane(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Mã Crosshair / In-game ID (Hỗ trợ sao chép 1 chạm)
                </label>
                <input
                  type="text"
                  value={crosshairOrId}
                  onChange={(e) => setCrosshairOrId(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 font-mono text-xs text-zinc-200"
                />
              </div>
            </div>
          ) : category === "COACHING" ? (
            <div className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Danh sách Chứng chỉ (Ngăn cách bằng dấu phẩy)
                </label>
                <input
                  type="text"
                  value={credentialsText}
                  onChange={(e) => setCredentialsText(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Kết quả học viên thực tế (Before / After)
                </label>
                <textarea
                  rows={2}
                  value={beforeAfterText}
                  onChange={(e) => setBeforeAfterText(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                />
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-300">
                    Tổng số Slot mở nhận
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={totalSlots}
                    onChange={(e) => setTotalSlots(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-zinc-300">
                    Số Slot còn trống hiện tại
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={20}
                    value={availableSlots}
                    onChange={(e) => setAvailableSlots(e.target.value)}
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                  Chọn ảnh trưng bày Art Grid (Preset tối ưu dung lượng)
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {ART_PRESETS.map((art) => {
                    const checked = selectedArt.includes(art.url);
                    return (
                      <button
                        key={art.url}
                        type="button"
                        onClick={() => toggleArtPreset(art.url)}
                        className={`overflow-hidden rounded-xl border p-1.5 text-left transition ${checked
                            ? "border-fuchsia-500 bg-fuchsia-500/15"
                            : "border-zinc-800 bg-zinc-950 opacity-60 hover:opacity-100"
                          }`}
                      >
                        <img
                          src={art.url}
                          alt={art.label}
                          className="aspect-[4/3] w-full rounded-lg object-cover"
                        />
                        <div className="mt-1 truncate text-[11px] font-medium text-zinc-200">
                          {art.label}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-zinc-300">
                  Điều khoản dịch vụ (ToS)
                </label>
                <textarea
                  rows={3}
                  value={tosText}
                  onChange={(e) => setTosText(e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2 text-xs text-zinc-200"
                />
              </div>
            </div>
          )}
        </section>

        {/* Step 4: Service List */}
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">
              4. Danh mục Dịch vụ & Bảng giá
            </h3>
            <button
              type="button"
              onClick={handleAddService}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-zinc-500"
            >
              <Plus className="h-3.5 w-3.5" />
              Thêm gói
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {services.map((svc, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300">
                    Gói dịch vụ #{idx + 1}
                  </span>
                  {services.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveService(idx)}
                      className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Xóa
                    </button>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Tên gói dịch vụ
                    </label>
                    <input
                      type="text"
                      value={svc.title}
                      onChange={(e) =>
                        updateServiceRow(idx, { title: e.target.value })
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Giá (VND)
                    </label>
                    <input
                      type="number"
                      min={10000}
                      step={1000}
                      value={svc.price}
                      onChange={(e) =>
                        updateServiceRow(idx, { price: e.target.value })
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 font-mono text-sm text-white"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Mô tả ngắn
                    </label>
                    <input
                      type="text"
                      value={svc.description}
                      onChange={(e) =>
                        updateServiceRow(idx, { description: e.target.value })
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] text-zinc-400">
                      Thời lượng / Thời gian giao
                    </label>
                    <input
                      type="text"
                      value={svc.durationOrDelivery}
                      onChange={(e) =>
                        updateServiceRow(idx, {
                          durationOrDelivery: e.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200"
                    />
                  </div>

                  {category !== "ARTIST" ? (
                    <div className="md:col-span-3">
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Khung giờ trống (ngăn cách bằng dấu phẩy — bỏ trống nếu
                        là gói lộ trình)
                      </label>
                      <input
                        type="text"
                        value={svc.slotsText}
                        onChange={(e) =>
                          updateServiceRow(idx, { slotsText: e.target.value })
                        }
                        placeholder="VD: 19:00, 20:00, 21:00"
                        className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 font-mono text-xs text-zinc-200"
                      />
                    </div>
                  ) : (
                    <div className="md:col-span-3">
                      <label className="mb-1 block text-[11px] text-zinc-400">
                        Tỷ lệ đặt cọc
                      </label>
                      <select
                        value={svc.depositPercent}
                        onChange={(e) =>
                          updateServiceRow(idx, {
                            depositPercent: Number(e.target.value),
                          })
                        }
                        className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white"
                      >
                        <option value={50}>Đặt cọc 50% (Khuyên dùng)</option>
                        <option value={100}>Thanh toán trước 100%</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {formError ? (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
            {formError}
          </div>
        ) : null}

        <div className="flex items-center justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-950/50 transition hover:bg-indigo-500"
          >
            <Rocket className="h-4 w-4" />
            <span>Xuất bản trang Bio</span>
          </button>
        </div>
      </form>
    </div>
  );
}
