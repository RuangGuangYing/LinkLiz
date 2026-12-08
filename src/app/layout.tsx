import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { BioStoreProvider } from "@/context/BioStoreContext";
import { DemoSwitcher } from "@/components/demo/DemoSwitcher";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LinkLiz — Creator & Service Bio-OS",
  description:
    "Nền tảng Bio-Portfolio & Tự động hóa Dịch vụ Cá nhân tích hợp VietQR và Mini-CRM.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        <BioStoreProvider>
          {children}
          <Suspense fallback={null}>
            <DemoSwitcher />
          </Suspense>
        </BioStoreProvider>
      </body>
    </html>
  );
}
