"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Users, Zap } from "lucide-react";
import CategoryBar from "@/components/CategoryBar";
import ProductCard from "@/components/ProductCard";
import type { Product, User } from "@/types";

const mockSeller: User = {
  id: "1",
  email: "seller@korea.ac.kr",
  nickname: "김민수",
  university: "고려대학교",
  department: "컴퓨터학과",
  entranceYear: 2021,
  mannerTemp: 42.5,
  createdAt: "2025-01-15T00:00:00Z",
  updatedAt: "2025-01-15T00:00:00Z",
};

const mockProducts: Product[] = [
  {
    id: "1",
    title: "데이터베이스 시스템 개론 7판 (깨끗한 상태)",
    description: "",
    price: 15000,
    images: [],
    category: { id: "1", name: "전공서적" },
    condition: "거의새것",
    tradeType: "직거래",
    status: "판매중",
    seller: mockSeller,
    university: "고려대학교",
    wishCount: 12,
    viewCount: 89,
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "맥북 에어 M2 2022 실버 256GB",
    description: "",
    price: 980000,
    images: [],
    category: { id: "2", name: "전자기기" },
    condition: "사용감적음",
    tradeType: "직거래",
    status: "판매중",
    seller: { ...mockSeller, id: "2", nickname: "이서연", university: "서울대학교", mannerTemp: 38.2 },
    university: "서울대학교",
    wishCount: 45,
    viewCount: 312,
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "이케아 미카엘 책상 (흰색) 직거래",
    description: "",
    price: 35000,
    images: [],
    category: { id: "3", name: "가구" },
    condition: "사용감있음",
    tradeType: "직거래",
    status: "예약중",
    seller: { ...mockSeller, id: "3", nickname: "박지훈", university: "연세대학교", mannerTemp: 45.1 },
    university: "연세대학교",
    wishCount: 8,
    viewCount: 56,
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "기숙사 미니 냉장고 46L 삼성",
    description: "",
    price: 50000,
    images: [],
    category: { id: "4", name: "기숙사용품" },
    condition: "거의새것",
    tradeType: "둘다",
    status: "판매중",
    seller: { ...mockSeller, id: "4", nickname: "최유진", university: "성균관대학교", mannerTemp: 36.5 },
    university: "성균관대학교",
    wishCount: 23,
    viewCount: 178,
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "유기화학 McMurry 9판 + 솔루션",
    description: "",
    price: 20000,
    images: [],
    category: { id: "1", name: "전공서적" },
    condition: "사용감적음",
    tradeType: "택배",
    status: "판매중",
    seller: { ...mockSeller, id: "5", nickname: "정하린", university: "한양대학교", mannerTemp: 40.0 },
    university: "한양대학교",
    wishCount: 6,
    viewCount: 42,
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    title: "아이패드 프로 12.9 6세대 + 애플펜슬 2세대",
    description: "",
    price: 850000,
    images: [],
    category: { id: "2", name: "전자기기" },
    condition: "거의새것",
    tradeType: "직거래",
    status: "판매중",
    seller: { ...mockSeller, id: "6", nickname: "윤서준", university: "고려대학교", mannerTemp: 48.3 },
    university: "고려대학교",
    wishCount: 67,
    viewCount: 520,
    createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "7",
    title: "나이키 에어맥스 270 블랙 275mm",
    description: "",
    price: 45000,
    images: [],
    category: { id: "5", name: "의류" },
    condition: "사용감적음",
    tradeType: "택배",
    status: "판매중",
    seller: { ...mockSeller, id: "7", nickname: "한지우", university: "서울대학교", mannerTemp: 37.8 },
    university: "서울대학교",
    wishCount: 15,
    viewCount: 98,
    createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "8",
    title: "야마하 어쿠스틱 기타 FG800 + 케이스",
    description: "",
    price: 120000,
    images: [],
    category: { id: "7", name: "악기" },
    condition: "사용감있음",
    tradeType: "직거래",
    status: "판매완료",
    seller: { ...mockSeller, id: "8", nickname: "송태양", university: "경희대학교", mannerTemp: 41.2 },
    university: "경희대학교",
    wishCount: 31,
    viewCount: 245,
    createdAt: new Date(Date.now() - 3600000 * 96).toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-blue-500 to-secondary overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 md:py-28 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              캠퍼스 중고거래의
              <br />
              <span className="text-accent">새로운 기준</span>
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
              같은 학교 학생들과 안전하게 거래하세요.
              <br />
              전공서적부터 기숙사용품까지, 필요한 모든 것이 여기에.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-primary font-bold rounded-xl hover:bg-gray-50 transition-colors shadow-lg shadow-black/10"
              >
                둘러보기
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/15 text-white font-bold rounded-xl hover:bg-white/25 transition-colors border border-white/30"
              >
                시작하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <Users className="text-primary" size={28} />
              <div>
                <p className="text-2xl font-extrabold text-gray-900">15,000+</p>
                <p className="text-sm text-gray-500">가입 학생</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <ShieldCheck className="text-secondary" size={28} />
              <div>
                <p className="text-2xl font-extrabold text-gray-900">50+</p>
                <p className="text-sm text-gray-500">참여 대학교</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Zap className="text-accent" size={28} />
              <div>
                <p className="text-2xl font-extrabold text-gray-900">98%</p>
                <p className="text-sm text-gray-500">거래 만족도</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">카테고리</h2>
          <Link
            href="/products"
            className="text-sm text-gray-500 hover:text-primary flex items-center gap-1"
          >
            전체보기 <ArrowRight size={14} />
          </Link>
        </div>
        <CategoryBar />
      </section>

      {/* Latest Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">최근 등록 상품</h2>
          <Link
            href="/products"
            className="text-sm text-gray-500 hover:text-primary flex items-center gap-1"
          >
            더보기 <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mockProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
