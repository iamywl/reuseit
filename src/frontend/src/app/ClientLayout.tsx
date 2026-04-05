"use client";

import Header from "@/components/Header";
import Link from "next/link";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <footer className="bg-white border-t border-gray-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1">
              <h3 className="text-xl font-extrabold text-secondary mb-3">
                리유즈잇
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                대학교 캠퍼스 내 학생들을 위한
                <br />
                안전하고 편리한 중고거래 플랫폼
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">
                서비스
              </h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="/products"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    상품 둘러보기
                  </Link>
                </li>
                <li>
                  <Link
                    href="/community"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    커뮤니티
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/new"
                    className="text-sm text-gray-500 hover:text-gray-700"
                  >
                    판매하기
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">
                지원
              </h4>
              <ul className="space-y-2">
                <li>
                  <span className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                    자주 묻는 질문
                  </span>
                </li>
                <li>
                  <span className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                    이용약관
                  </span>
                </li>
                <li>
                  <span className="text-sm text-gray-500 hover:text-gray-700 cursor-pointer">
                    개인정보처리방침
                  </span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3 text-sm">
                문의
              </h4>
              <ul className="space-y-2">
                <li className="text-sm text-gray-500">
                  support@reuseit.kr
                </li>
                <li className="text-sm text-gray-500">
                  평일 09:00 - 18:00
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-100 mt-8 pt-6 text-center">
            <p className="text-xs text-gray-400">
              &copy; 2026 리유즈잇(ReUseIt). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
