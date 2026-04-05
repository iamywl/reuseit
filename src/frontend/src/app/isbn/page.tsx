"use client";

import { BookOpen, User, Building, Tag, Sparkles, GraduationCap, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function IsbnPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">교재 검색 결과</h1>
      <p className="text-sm text-gray-500 mb-6">스캔된 ISBN: 978-89-6848-XXX-X</p>

      {/* 교재 정보 카드 */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden mb-6">
        <div className="flex gap-5 p-6">
          {/* 표지 이미지 */}
          <div className="w-28 h-40 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex flex-col items-center justify-center flex-shrink-0">
            <BookOpen size={32} className="text-blue-400 mb-2" />
            <span className="text-[10px] text-blue-400">교재 표지</span>
          </div>

          {/* 정보 */}
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-900 leading-snug">
              데이터베이스 시스템 개론 7판
            </h2>
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <User size={14} className="text-gray-400" />
                <span>저자: 김연희</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Building size={14} className="text-gray-400" />
                <span>출판사: 한빛아카데미</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Tag size={14} className="text-gray-400" />
                <span>정가: <span className="line-through text-gray-400">33,000원</span></span>
              </div>
            </div>
          </div>
        </div>

        {/* AI 추천가 */}
        <div className="mx-6 mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-100">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-purple-500" />
            <span className="text-sm font-semibold text-purple-700">AI 추천 판매가</span>
          </div>
          <p className="text-2xl font-extrabold text-purple-600">15,000원 ~ 20,000원</p>
          <p className="text-xs text-purple-500 mt-1">
            상태, 수요, 시세를 분석하여 산출된 적정 가격입니다
          </p>
        </div>
      </div>

      {/* 사용 과목 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <GraduationCap size={18} className="text-gray-500" />
          <h3 className="font-semibold text-gray-900">이 교재를 사용하는 과목</h3>
        </div>
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <BookOpen size={18} className="text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">데이터베이스</p>
            <p className="text-xs text-gray-500">컴퓨터공학과 3학년</p>
          </div>
        </div>
      </div>

      {/* 현재 판매 중인 매물 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-gray-500" />
            <h3 className="font-semibold text-gray-900">현재 판매 중인 매물</h3>
          </div>
          <span className="px-2.5 py-0.5 bg-primary/10 text-primary text-xs font-bold rounded-full">
            3건
          </span>
        </div>
        <div className="space-y-2.5">
          {[
            { seller: "김민수", univ: "고려대", price: 15000, condition: "거의새것" },
            { seller: "이서연", univ: "서울대", price: 18000, condition: "사용감적음" },
            { seller: "박지훈", univ: "연세대", price: 12000, condition: "사용감있음" },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary text-xs font-bold">
                  {item.seller.charAt(0)}
                </div>
                <div>
                  <p className="text-sm text-gray-900">
                    {item.seller} <span className="text-gray-400">| {item.univ}</span>
                  </p>
                  <span className="text-xs text-gray-500">{item.condition}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary text-sm">{item.price.toLocaleString()}원</span>
                <ArrowRight size={14} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 판매글 작성 버튼 */}
      <Link
        href="/products/new"
        className="flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
      >
        이 교재로 판매글 작성
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
