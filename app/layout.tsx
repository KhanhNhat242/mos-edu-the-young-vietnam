import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import { Suspense } from "react";
import { HashScroll } from "@/components/layout/hash-scroll";
import { Providers } from "@/components/layout/providers";
import { site } from "@/lib/site";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: `${site.name} | Đào tạo và luyện thi MOS`, template: `%s | ${site.name}` },
  description: "Lớp ôn MOS trực tuyến miễn phí có giáo viên, phần mềm luyện thi chấm vi điểm và đăng ký thi MOS tại IIG Hà Nội, Đà Nẵng, Hồ Chí Minh.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={beVietnam.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-svh flex-col antialiased">
        <Suspense fallback={null}>
          <Providers>{children}</Providers>
          <HashScroll />
        </Suspense>
      </body>
    </html>
  );
}
