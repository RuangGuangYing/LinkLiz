"use client";

import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Gamepad2,
  GraduationCap,
  LayoutDashboard,
  Palette,
  QrCode,
  Share2,
  Sparkles,
} from "lucide-react";
import { useBioStore } from "@/context/BioStoreContext";
import { CreatorCategory } from "@/types";

const CATEGORY_SECTIONS: {
  key: CreatorCategory;
  title: string;
  subtitle: string;
  icon: typeof Gamepad2;
  badgeClass: string;
  containerClass: string;
  iconBoxClass: string;
}[] = [
    {
      key: "GAMING",
      title: "Gaming & Esports (Coach & Duo)",
      subtitle:
        "Hồ sơ hiển thị Rank, tướng tủ và đặt lịch huấn luyện 1-1 hoặc chơi đồng hành theo khung giờ.",
      icon: Gamepad2,
      badgeClass: "border-rose-400/30 bg-rose-500/15 text-rose-200",
      containerClass:
        "border-rose-400/20 bg-gradient-to-br from-[#23173d]/90 via-[#1b1330]/90 to-rose-950/20",
      iconBoxClass: "bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/30",
    },
    {
      key: "COACHING",
      title: "Huấn luyện viên & Gia sư Kỹ năng",
      subtitle:
        "Trưng bày chứng chỉ chuyên môn, kết quả học viên thực tế và đặt lịch tư vấn 1-1 trực tuyến.",
      icon: GraduationCap,
      badgeClass: "border-emerald-400/30 bg-emerald-500/15 text-emerald-200",
      containerClass:
        "border-emerald-400/20 bg-gradient-to-br from-[#23173d]/90 via-[#1b1330]/90 to-emerald-950/20",
      iconBoxClass:
        "bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30",
    },
    {
      key: "ARTIST",
      title: "Họa sĩ & Thiết kế số (Commission Artist)",
      subtitle:
        "Cập nhật số suất (Slot) nhận đơn theo thời gian thực, trưng bày tranh mẫu và đặt cọc 50% qua VietQR.",
      icon: Palette,
      badgeClass: "border-fuchsia-400/30 bg-fuchsia-500/15 text-fuchsia-200",
      containerClass:
        "border-fuchsia-400/20 bg-gradient-to-br from-[#23173d]/90 via-[#1b1330]/90 to-fuchsia-950/25",
      iconBoxClass:
        "bg-fuchsia-500/20 text-fuchsia-300 ring-1 ring-fuchsia-400/30",
    },
  ];

export default function HomePage() {
  const { isHydrated, state } = useBioStore();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-[#1e143b] via-[#16102b] to-[#110c22] text-violet-50">
      {/* Hiệu ứng ánh sáng tím nền giúp giao diện sáng và có chiều sâu */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-500/25 via-purple-600/10 to-transparent" />

      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-violet-400/15 bg-[#191133]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/25 text-violet-200 ring-1 ring-violet-400/40">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-white">
                LinkLiz
              </span>
              <span className="ml-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                Bio-Portfolio & Dịch vụ số
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:from-violet-500 hover:to-indigo-500"
            >
              <LayoutDashboard className="h-4 w-4" />
              Mở Creator Dashboard
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Hero */}
        <section className="rounded-3xl border border-violet-400/25 bg-gradient-to-br from-[#291b4d]/90 via-[#1f153b]/90 to-indigo-900/50 p-8 shadow-xl shadow-purple-950/30 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/15 px-3.5 py-1 text-xs font-medium text-violet-200">
                <QrCode className="h-3.5 w-3.5 text-violet-300" />
                Nền tảng LinkLiz — Quảng bá Cá nhân & Tự động hóa Dịch vụ
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Từ Bio Link tĩnh đến{" "}
                <span className="bg-gradient-to-r from-violet-300 via-fuchsia-300 to-cyan-200 bg-clip-text text-transparent">
                  Đặt lịch, VietQR & Mini-CRM
                </span>
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-violet-200/85 sm:text-base">
                Chọn một trang Bio-Portfolio mẫu theo từng lĩnh vực bên dưới để
                trải nghiệm quy trình đặt lịch tự động, hoặc nhấn{" "}
                <span className="font-semibold text-white">Thử nguồn TikTok</span>{" "}
                để xem cách hệ thống tự động nhận diện khách hàng đến từ mạng
                xã hội.
              </p>
            </div>

            <div className="flex flex-col gap-3 rounded-2xl border border-violet-400/25 bg-[#181030]/75 p-5 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-violet-300">
                <BarChart3 className="h-4 w-4 text-cyan-300" />
                Tổng quan Dữ liệu Demo
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl border border-violet-400/20 bg-[#231842]/80 p-3">
                  <div className="text-xl font-bold text-white">
                    {isHydrated ? state.creators.length : "—"}
                  </div>
                  <div className="text-[11px] text-violet-200/80">Hồ sơ Bio</div>
                </div>
                <div className="rounded-xl border border-violet-400/20 bg-[#231842]/80 p-3">
                  <div className="text-xl font-bold text-white">
                    {isHydrated ? state.services.length : "—"}
                  </div>
                  <div className="text-[11px] text-violet-200/80">
                    Gói dịch vụ
                  </div>
                </div>
                <div className="rounded-xl border border-violet-400/20 bg-[#231842]/80 p-3">
                  <div className="text-xl font-bold text-white">
                    {isHydrated ? state.orders.length : "—"}
                  </div>
                  <div className="text-[11px] text-violet-200/80">Đơn hàng</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Khung ngành nghề riêng biệt */}
        <section className="mt-10 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-white">
              Danh sách Bio-Portfolio theo Lĩnh vực
            </h2>
            <p className="mt-1 text-xs text-violet-200/80">
              Mỗi nhóm ngành được thiết kế mẫu hiển thị thông số năng lực và cơ
              chế nhận đơn chuyên biệt.
            </p>
          </div>

          {CATEGORY_SECTIONS.map((section) => {
            const SectionIcon = section.icon;
            const categoryCreators = state.creators.filter(
              (c) => c.category === section.key
            );

            return (
              <div
                key={section.key}
                className={`rounded-3xl border p-6 shadow-lg shadow-purple-950/20 ${section.containerClass}`}
              >
                {/* Tiêu đề từng khung ngành */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-violet-400/15 pb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${section.iconBoxClass}`}
                    >
                      <SectionIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {section.title}
                      </h3>
                      <p className="text-xs text-violet-200/80">
                        {section.subtitle}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${section.badgeClass}`}
                  >
                    {categoryCreators.length} hồ sơ mẫu
                  </span>
                </div>

                {/* Danh sách thẻ Creator thuộc ngành này */}
                {categoryCreators.length === 0 ? (
                  <p className="rounded-2xl border border-violet-400/15 bg-[#150f29]/60 p-4 text-center text-xs text-violet-300/70">
                    Chưa có hồ sơ nào trong lĩnh vực này.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {categoryCreators.map((creator) => {
                      const serviceCount = state.services.filter(
                        (s) => s.creatorId === creator.id
                      ).length;

                      return (
                        <div
                          key={creator.id}
                          className="flex flex-col justify-between rounded-2xl border border-violet-400/20 bg-[#17102e]/85 p-5 transition hover:border-violet-400/45 hover:bg-[#1d1438]"
                        >
                          <div>
                            <div className="flex items-start gap-3.5">
                              <img
                                src={creator.avatarUrl}
                                alt={creator.displayName}
                                className="h-14 w-14 shrink-0 rounded-xl border border-violet-400/30 bg-[#120c24] object-cover"
                              />
                              <div className="min-w-0 flex-1">
                                {creator.category === "GAMING" &&
                                  creator.subTheme ? (
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${section.badgeClass}`}
                                  >
                                    {creator.subTheme.replace("_", " ")}
                                  </span>
                                ) : (
                                  <span
                                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${section.badgeClass}`}
                                  >
                                    {creator.category === "COACHING"
                                      ? "Chuyên gia / Mentor"
                                      : "Commission Artist"}
                                  </span>
                                )}
                                <h4 className="mt-1.5 truncate text-base font-bold text-white">
                                  {creator.displayName}
                                </h4>
                                <p className="font-mono text-xs text-violet-300/70">
                                  /u/{creator.slug}
                                </p>
                              </div>
                            </div>

                            <p className="mt-3 line-clamp-2 text-sm text-violet-200/80">
                              {creator.tagline}
                            </p>
                          </div>

                          <div className="mt-5 space-y-3 border-t border-violet-400/15 pt-4">
                            <div className="flex items-center justify-between text-xs text-violet-200/80">
                              <span>{serviceCount} gói dịch vụ</span>
                              {creator.category === "ARTIST" ? (
                                <span className="font-medium text-fuchsia-300">
                                  Còn {creator.metadata.availableSlots ?? 0}/
                                  {creator.metadata.totalSlots ?? 5} slot nhận đơn
                                </span>
                              ) : (
                                <span className="text-violet-200">
                                  Hỗ trợ đặt lịch 1-1
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <Link
                                href={`/u/${creator.slug}`}
                                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#191133] transition hover:bg-violet-100"
                              >
                                <span>Xem trang Bio</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                              <Link
                                href={`/u/${creator.slug}?ref=tiktok`}
                                className="inline-flex items-center gap-1 rounded-xl border border-violet-400/30 bg-violet-500/15 px-3 py-2 text-xs font-medium text-violet-200 transition hover:border-violet-300 hover:bg-violet-500/25 hover:text-white"
                                title="Mở thử trang Bio như khi khách bấm từ TikTok"
                              >
                                <Share2 className="h-3 w-3" />
                                <span>Thử nguồn TikTok</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}