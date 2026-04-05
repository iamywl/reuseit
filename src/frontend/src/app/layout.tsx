import type { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata: Metadata = {
  title: "리유즈잇 - 캠퍼스 중고거래 플랫폼",
  description:
    "대학교 캠퍼스 내 학생들을 위한 안전하고 편리한 중고거래 플랫폼",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
      </head>
      <body className="font-pretendard">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
