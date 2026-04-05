"use client";

import { ArrowLeft, Star, DollarSign, Package } from "lucide-react";
import Link from "next/link";

interface SoldItem {
  id: string;
  title: string;
  image: string;
  price: number;
  buyer: string;
  tradeDate: string;
  hasReview: boolean;
}

const soldItems: SoldItem[] = [
  {
    id: "1",
    title: "데이터베이스 시스템 개론 7판",
    image: "",
    price: 15000,
    buyer: "이서연",
    tradeDate: "2026-03-28",
    hasReview: true,
  },
  {
    id: "2",
    title: "운영체제 공룡책 10판",
    image: "",
    price: 18000,
    buyer: "박지훈",
    tradeDate: "2026-03-25",
    hasReview: true,
  },
  {
    id: "3",
    title: "이케아 미카엘 책상 (흰색)",
    image: "",
    price: 35000,
    buyer: "최유진",
    tradeDate: "2026-03-20",
    hasReview: false,
  },
  {
    id: "4",
    title: "기숙사 미니 냉장고 46L",
    image: "",
    price: 50000,
    buyer: "정하린",
    tradeDate: "2026-03-15",
    hasReview: true,
  },
  {
    id: "5",
    title: "TI-84 공학용 계산기",
    image: "",
    price: 116500,
    buyer: "한지우",
    tradeDate: "2026-03-10",
    hasReview: false,
  },
];

const totalRevenue = soldItems.reduce((sum, item) => sum + item.price, 0);

export default function SoldPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <Link href="/mypage" className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} />
        <span className="text-sm">마이페이지</span>
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">판매 완료 내역</h1>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
          <Package size={24} className="text-primary mx-auto mb-2" />
          <p className="text-2xl font-extrabold text-gray-900">{soldItems.length}건</p>
          <p className="text-sm text-gray-500 mt-1">총 판매</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-5 text-center">
          <DollarSign size={24} className="text-secondary mx-auto mb-2" />
          <p className="text-2xl font-extrabold text-gray-900">{totalRevenue.toLocaleString()}원</p>
          <p className="text-sm text-gray-500 mt-1">총 수입</p>
        </div>
      </div>

      {/* 거래 목록 */}
      <div className="space-y-3">
        {soldItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-xs flex-shrink-0">
                이미지
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{item.title}</h3>
                <p className="text-primary font-bold text-sm mt-1">{item.price.toLocaleString()}원</p>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                  <span>구매자: {item.buyer}</span>
                  <span>{item.tradeDate}</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                {item.hasReview ? (
                  <span className="flex items-center gap-1 px-3 py-1.5 bg-green-50 text-green-600 text-xs font-medium rounded-full">
                    <Star size={12} fill="currentColor" />
                    후기 완료
                  </span>
                ) : (
                  <Link
                    href={`/products/${item.id}/review`}
                    className="px-3 py-1.5 bg-primary/10 text-primary text-xs font-medium rounded-full hover:bg-primary/20 transition-colors"
                  >
                    후기 작성
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
