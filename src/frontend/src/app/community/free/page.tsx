"use client";

import { Clock, Gift, MapPin, Flame } from "lucide-react";
import Link from "next/link";

interface FreeItem {
  id: string;
  title: string;
  university: string;
  reason: string;
  time: string;
  closed: boolean;
}

const freeItems: FreeItem[] = [
  {
    id: "1",
    title: "운영체제 공룡책 10판",
    university: "고려대학교",
    reason: "졸업 전 정리합니다",
    time: "10분 전",
    closed: false,
  },
  {
    id: "2",
    title: "전자회로 실험 키트 (미개봉)",
    university: "서울대학교",
    reason: "전과해서 필요 없어요",
    time: "30분 전",
    closed: false,
  },
  {
    id: "3",
    title: "기숙사 행거 (3단)",
    university: "연세대학교",
    reason: "자취방 이사합니다",
    time: "1시간 전",
    closed: false,
  },
  {
    id: "4",
    title: "TOEIC 기출문제집 세트 (3권)",
    university: "성균관대학교",
    reason: "점수 달성해서 나눔",
    time: "2시간 전",
    closed: false,
  },
  {
    id: "5",
    title: "미니 선풍기 (USB)",
    university: "한양대학교",
    reason: "새 거 사서 나눔해요",
    time: "3시간 전",
    closed: true,
  },
  {
    id: "6",
    title: "경제학원론 맨큐 8판",
    university: "고려대학교",
    reason: "수강 완료해서 나눔",
    time: "5시간 전",
    closed: true,
  },
];

const popularItems: FreeItem[] = [
  {
    id: "p1",
    title: "아이패드 프로 케이스 (마그네틱)",
    university: "서울대학교",
    reason: "기기 변경으로 나눔",
    time: "어제",
    closed: true,
  },
  {
    id: "p2",
    title: "CPA 1차 교재 세트 (5권)",
    university: "연세대학교",
    reason: "합격 기념 나눔",
    time: "어제",
    closed: true,
  },
];

export default function FreePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">무료나눔</h1>
        <Link
          href="/products/new"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-green-600 transition-colors"
        >
          <Gift size={16} />
          나눔하기
        </Link>
      </div>

      {/* 나눔 그리드 */}
      <div className="grid grid-cols-2 gap-4 mb-10">
        {freeItems.map((item) => (
          <Link
            key={item.id}
            href={`/products/${item.id}`}
            className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
          >
            <div className="relative h-36 bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 text-sm">이미지</span>
              <span className="absolute top-2 left-2 px-2.5 py-1 bg-secondary text-white text-xs font-bold rounded-full">
                무료
              </span>
              {item.closed && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="px-3 py-1.5 bg-white text-gray-900 text-xs font-bold rounded-full">
                    선착순 마감
                  </span>
                </div>
              )}
            </div>
            <div className="p-3.5">
              <h3 className="font-semibold text-gray-900 text-sm truncate">{item.title}</h3>
              <div className="flex items-center gap-1 mt-1.5">
                <MapPin size={12} className="text-gray-400" />
                <span className="text-xs text-gray-500">{item.university}</span>
              </div>
              <p className="text-xs text-gray-400 mt-1.5 truncate">{item.reason}</p>
              <div className="flex items-center gap-1 mt-2">
                <Clock size={12} className="text-gray-400" />
                <span className="text-xs text-gray-400">{item.time}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* 인기 나눔 */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Flame size={20} className="text-orange-500" />
          <h2 className="text-lg font-bold text-gray-900">인기 나눔</h2>
        </div>
        <div className="space-y-3">
          {popularItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4"
            >
              <div className="relative w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-gray-400 text-[10px]">이미지</span>
                {item.closed && (
                  <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full">
                    마감
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 text-sm truncate">{item.title}</h3>
                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                  <span>{item.university}</span>
                  <span>{item.time}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">{item.reason}</p>
              </div>
              <span className="px-2.5 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full flex-shrink-0">
                무료
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
