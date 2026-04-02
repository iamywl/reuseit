import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "ReuseIt - 캠퍼스 중고거래",
  description:
    "대학생 전용 캠퍼스 중고거래 플랫폼. 전공서적, 전자기기, 기숙사용품을 안전하게 거래하세요.",
  keywords: ["중고거래", "대학생", "캠퍼스", "전공서적", "에스크로"],
  openGraph: {
    title: "ReuseIt - 캠퍼스 중고거래",
    description: "대학생 전용 캠퍼스 중고거래 플랫폼",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="flex flex-col min-h-screen">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
