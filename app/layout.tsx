import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WebCraft — Build a brand that moves",
  description:
    "WebCraft thiết kế website theo yêu cầu cho thương hiệu, cửa hàng và những ý tưởng xứng đáng được nhìn thấy.",
  applicationName: "WebCraft",
  openGraph: {
    title: "WebCraft — Build a brand that moves",
    description: "Website có cá tính. Trải nghiệm có mục tiêu. Thương hiệu có chỗ để lớn.",
    type: "website",
    locale: "vi_VN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f3ee",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
