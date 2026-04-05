"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Settings,
  ShoppingBag,
  Package,
  Heart,
  Star,
  ChevronRight,
  Clock,
  MessageCircle,
} from "lucide-react";
import MannerTemp from "@/components/MannerTemp";

const mockUser = {
  id: "me",
  nickname: "홍길동",
  email: "hong@korea.ac.kr",
  university: "고려대학교",
  department: "컴퓨터학과",
  entranceYear: 2021,
  mannerTemp: 42.5,
  profileImage: null,
};

const tabs = [
  { id: "sales", label: "판매내역", icon: Package },
  { id: "purchases", label: "구매내역", icon: ShoppingBag },
  { id: "wishes", label: "관심목록", icon: Heart },
  { id: "reviews", label: "거래후기", icon: Star },
];

const mockSales = [
  { id: "1", title: "데이터베이스 시스템 개론 7판", price: 15000, status: "판매중", date: "2026-03-28", image: null },
  { id: "2", title: "맥북 에어 M2 실버 256GB", price: 980000, status: "판매완료", date: "2026-03-15", image: null },
  { id: "3", title: "이케아 미카엘 책상", price: 35000, status: "예약중", date: "2026-03-10", image: null },
];

const mockPurchases = [
  { id: "4", title: "유기화학 McMurry 9판", price: 20000, status: "거래완료", date: "2026-03-20", seller: "정하린", image: null },
  { id: "5", title: "미니 냉장고 46L", price: 50000, status: "거래완료", date: "2026-02-28", seller: "최유진", image: null },
];

const mockWishes = [
  { id: "6", title: "아이패드 프로 12.9 6세대", price: 850000, seller: "윤서준", university: "고려대학교", image: null },
  { id: "7", title: "삼성 모니터 27인치 QHD", price: 150000, seller: "김수아", university: "서울대학교", image: null },
  { id: "8", title: "나이키 에어맥스 270", price: 45000, seller: "한지우", university: "서울대학교", image: null },
];

const mockReviews = [
  { id: "1", reviewer: "김민수", rating: 5, content: "시간 약속도 잘 지키시고, 물건 상태도 설명 그대로였어요. 감사합니다!", date: "2026-03-16" },
  { id: "2", reviewer: "이서연", rating: 4, content: "친절하게 거래해주셨어요! 좋은 물건 감사합니다.", date: "2026-03-01" },
  { id: "3", reviewer: "박지훈", rating: 5, content: "깔끔한 거래 감사합니다. 또 거래하고 싶네요!", date: "2026-02-20" },
];

const statusBadge: Record<string, string> = {
  판매중: "bg-secondary/10 text-secondary",
  예약중: "bg-accent/10 text-accent",
  판매완료: "bg-gray-100 text-gray-500",
  거래완료: "bg-primary/10 text-primary",
};

export default function MyPage() {
  const [activeTab, setActiveTab] = useState("sales");

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Profile Card */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-8">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold flex-shrink-0">
            {mockUser.nickname.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-900 mb-1">
                  {mockUser.nickname}
                </h1>
                <p className="text-sm text-gray-500 mb-1">
                  {mockUser.email}
                </p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-primary font-medium">
                    🎓 {mockUser.university}
                  </span>
                  <span className="text-xs text-gray-500">
                    {mockUser.department} | {mockUser.entranceYear}학번
                  </span>
                </div>
              </div>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                <Settings size={20} className="text-gray-400" />
              </button>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">매너온도</span>
                <MannerTemp temperature={mockUser.mannerTemp} size="md" />
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">15</p>
                <p className="text-xs text-gray-500">거래후기</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900">23</p>
                <p className="text-xs text-gray-500">판매완료</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="space-y-3">
        {activeTab === "sales" &&
          mockSales.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-all"
            >
              <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300 flex-shrink-0">
                <span className="text-3xl">📦</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusBadge[item.status]}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate mb-1">
                  {item.title}
                </p>
                <p className="text-sm font-bold text-gray-900">
                  {item.price.toLocaleString("ko-KR")}원
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> {item.date}
                </p>
              </div>
            </Link>
          ))}

        {activeTab === "purchases" &&
          mockPurchases.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-all"
            >
              <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300 flex-shrink-0">
                <span className="text-3xl">📦</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusBadge[item.status]}`}>
                    {item.status}
                  </span>
                  <span className="text-xs text-gray-400">
                    판매자: {item.seller}
                  </span>
                </div>
                <p className="text-sm font-medium text-gray-900 truncate mb-1">
                  {item.title}
                </p>
                <p className="text-sm font-bold text-gray-900">
                  {item.price.toLocaleString("ko-KR")}원
                </p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock size={12} /> {item.date}
                </p>
                <button className="mt-2 text-xs text-primary font-medium flex items-center gap-1">
                  <MessageCircle size={12} /> 후기 작성
                </button>
              </div>
            </Link>
          ))}

        {activeTab === "wishes" &&
          mockWishes.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.id}`}
              className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4 hover:shadow-sm transition-all"
            >
              <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center text-gray-300 flex-shrink-0">
                <span className="text-3xl">📦</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate mb-1">
                  {item.title}
                </p>
                <p className="text-sm font-bold text-gray-900 mb-1">
                  {item.price.toLocaleString("ko-KR")}원
                </p>
                <p className="text-xs text-gray-400">
                  {item.seller} | {item.university}
                </p>
              </div>
              <button className="p-2 text-danger">
                <Heart size={20} fill="currentColor" />
              </button>
            </Link>
          ))}

        {activeTab === "reviews" &&
          mockReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl border border-gray-100 p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {review.reviewer.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {review.reviewer}
                    </p>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={
                            i < review.rating
                              ? "text-accent fill-accent"
                              : "text-gray-200"
                          }
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {review.content}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}
