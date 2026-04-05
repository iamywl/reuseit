"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  MessageCircle,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Share2,
  Flag,
  Eye,
  Clock,
  MapPin,
  Star,
} from "lucide-react";
import MannerTemp from "@/components/MannerTemp";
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

const mockProduct: Product = {
  id: "1",
  title: "데이터베이스 시스템 개론 7판 (밑줄 없는 깨끗한 상태)",
  description: `안녕하세요! 데이터베이스 시스템 개론 7판 판매합니다.

한 학기 사용했지만 밑줄이나 필기 전혀 없이 깨끗하게 사용했습니다.
표지에 아주 미세한 사용감만 있습니다.

정가 35,000원인데 15,000원에 판매합니다.
고려대 정문 앞에서 직거래 가능합니다.

문의사항은 채팅으로 연락주세요!`,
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
};

const similarProducts: Product[] = Array.from({ length: 4 }, (_, i) => ({
  ...mockProduct,
  id: String(i + 10),
  title: ["운영체제론 10판", "자료구조 교재", "알고리즘 입문", "컴퓨터 네트워크 7판"][i],
  price: [18000, 12000, 22000, 16000][i],
  wishCount: Math.floor(Math.random() * 30),
  createdAt: new Date(Date.now() - 3600000 * (i + 5) * 6).toISOString(),
}));

const conditionColors: Record<string, string> = {
  새상품: "bg-secondary text-white",
  거의새것: "bg-blue-100 text-blue-700",
  사용감적음: "bg-green-100 text-green-700",
  사용감있음: "bg-yellow-100 text-yellow-700",
  사용감많음: "bg-orange-100 text-orange-700",
};

export default function ProductDetailPage() {
  const [currentImage, setCurrentImage] = useState(0);
  const [isWished, setIsWished] = useState(false);

  const placeholderImages = [1, 2, 3, 4];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
            <div className="absolute inset-0 flex items-center justify-center text-gray-300">
              <span className="text-8xl">📦</span>
            </div>

            {placeholderImages.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setCurrentImage((prev) =>
                      prev === 0 ? placeholderImages.length - 1 : prev - 1
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() =>
                    setCurrentImage((prev) =>
                      prev === placeholderImages.length - 1 ? 0 : prev + 1
                    )
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Image indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {placeholderImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentImage === i ? "bg-white w-6" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="flex gap-2 overflow-x-auto">
            {placeholderImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentImage(i)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 bg-gray-100 flex items-center justify-center transition-all ${
                  currentImage === i ? "border-primary" : "border-transparent"
                }`}
              >
                <span className="text-2xl text-gray-300">📦</span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-primary">
              {mockProduct.category.name}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-medium ${conditionColors[mockProduct.condition]}`}
            >
              {mockProduct.condition}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-snug">
            {mockProduct.title}
          </h1>

          <p className="text-3xl font-extrabold text-gray-900 mb-6">
            {mockProduct.price.toLocaleString("ko-KR")}원
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-100">
            <span className="flex items-center gap-1">
              <Eye size={14} /> 조회 {mockProduct.viewCount}
            </span>
            <span className="flex items-center gap-1">
              <Heart size={14} /> 관심 {mockProduct.wishCount}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> 2시간 전
            </span>
          </div>

          <div className="space-y-3 mb-6 pb-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">거래 방식</span>
              <span className="text-sm font-medium text-gray-900 flex items-center gap-1">
                <MapPin size={14} className="text-primary" />
                {mockProduct.tradeType}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">상품 상태</span>
              <span className="text-sm font-medium text-gray-900">{mockProduct.condition}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">대학교</span>
              <span className="text-sm font-medium text-gray-900">
                🎓 {mockProduct.university}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-base font-semibold text-gray-900 mb-3">상품 설명</h2>
            <p className="text-sm text-gray-600 whitespace-pre-line leading-relaxed">
              {mockProduct.description}
            </p>
          </div>

          {/* Seller Card */}
          <div className="bg-gray-50 rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                {mockSeller.nickname.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">
                    {mockSeller.nickname}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-primary">
                    🎓 {mockSeller.university}
                  </span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <MannerTemp temperature={mockSeller.mannerTemp} size="sm" />
                  <span className="text-xs text-gray-500 flex items-center gap-0.5">
                    <Star size={12} className="text-accent fill-accent" />
                    거래후기 15개
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setIsWished(!isWished)}
              className={`flex items-center justify-center w-14 h-14 rounded-xl border-2 transition-all ${
                isWished
                  ? "border-danger bg-red-50 text-danger"
                  : "border-gray-200 text-gray-400 hover:border-gray-300"
              }`}
            >
              <Heart size={22} fill={isWished ? "currentColor" : "none"} />
            </button>
            <Link
              href="/chat"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white border-2 border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-colors"
            >
              <MessageCircle size={20} />
              채팅하기
            </Link>
            <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-colors">
              <ShoppingBag size={20} />
              구매하기
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
              <Share2 size={14} /> 공유
            </button>
            <button className="text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1">
              <Flag size={14} /> 신고
            </button>
          </div>
        </div>
      </div>

      {/* Similar Products */}
      <section className="mt-16">
        <h2 className="text-xl font-bold text-gray-900 mb-6">비슷한 상품</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {similarProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
