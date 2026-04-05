"use client";

import { useState } from "react";
import { Leaf, TreePine, Car, Recycle, Download, Share2, Award } from "lucide-react";

const monthlyData = [
  { month: "11월", amount: 1.2 },
  { month: "12월", amount: 2.1 },
  { month: "1월", amount: 1.8 },
  { month: "2월", amount: 2.5 },
  { month: "3월", amount: 3.2 },
  { month: "4월", amount: 1.7 },
];

const maxAmount = Math.max(...monthlyData.map((d) => d.amount));

export default function EcoPage() {
  const [shared, setShared] = useState(false);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-2 mb-2">
        <Leaf size={24} className="text-green-500" />
        <h1 className="text-2xl font-bold text-gray-900">나의 환경 기여 리포트</h1>
      </div>
      <p className="text-sm text-gray-500 mb-8">거래를 통해 지구를 지키는 당신, 대단해요!</p>

      {/* 원형 차트 - CO2 절감량 */}
      <div className="bg-white rounded-2xl border border-gray-100 p-8 mb-6 text-center">
        <div className="relative w-44 h-44 mx-auto mb-6">
          {/* 원형 배경 */}
          <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#E5E7EB" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#10B981"
              strokeWidth="12"
              strokeDasharray={`${2 * Math.PI * 52 * 0.65} ${2 * Math.PI * 52 * 0.35}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-sm text-gray-500">총 CO2 절감량</p>
            <p className="text-3xl font-extrabold text-gray-900">12.5<span className="text-lg">kg</span></p>
          </div>
        </div>

        {/* 아이콘 통계 */}
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-green-50 rounded-xl">
            <TreePine size={28} className="text-green-500 mx-auto mb-2" />
            <p className="text-lg font-extrabold text-gray-900">1.4그루</p>
            <p className="text-xs text-gray-500 mt-0.5">나무 심은 효과</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-xl">
            <Car size={28} className="text-blue-500 mx-auto mb-2" />
            <p className="text-lg font-extrabold text-gray-900">50km</p>
            <p className="text-xs text-gray-500 mt-0.5">자동차 주행 절감</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-xl">
            <Recycle size={28} className="text-purple-500 mx-auto mb-2" />
            <p className="text-lg font-extrabold text-gray-900">7건</p>
            <p className="text-xs text-gray-500 mt-0.5">거래 재사용</p>
          </div>
        </div>
      </div>

      {/* 월별 절감량 바 차트 */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-5">월별 CO2 절감량 (최근 6개월)</h3>
        <div className="flex items-end gap-3 h-40">
          {monthlyData.map((data) => (
            <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
              <span className="text-xs font-semibold text-gray-700">{data.amount}kg</span>
              <div className="w-full relative" style={{ height: "100px" }}>
                <div
                  className="absolute bottom-0 w-full bg-gradient-to-t from-green-500 to-green-300 rounded-t-lg transition-all"
                  style={{ height: `${(data.amount / maxAmount) * 100}%` }}
                />
              </div>
              <span className="text-xs text-gray-500">{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 그린 뱃지 */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
            <Award size={24} className="text-green-500" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">에코 루키</h3>
            <p className="text-xs text-gray-500">1단계 (다음 단계까지 7.5kg)</p>
          </div>
        </div>
        {/* 프로그레스 바 */}
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: "62.5%" }} />
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-400">
          <span>0kg</span>
          <span>20kg</span>
        </div>
        <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-300 rounded-full" />
            1단계: 에코 루키 (0-20kg)
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            2단계: 그린 서포터 (20-50kg)
          </span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-700 rounded-full" />
            3단계: 에코 히어로 (50kg+)
          </span>
        </div>
      </div>

      {/* 버튼 */}
      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
          <Download size={18} />
          인증서 다운로드
        </button>
        <button
          onClick={() => setShared(true)}
          className={`flex items-center justify-center gap-2 py-3.5 font-semibold rounded-xl transition-colors ${
            shared
              ? "bg-green-100 text-green-700 border border-green-200"
              : "bg-secondary text-white hover:bg-green-600"
          }`}
        >
          <Share2 size={18} />
          {shared ? "공유 완료!" : "SNS 공유"}
        </button>
      </div>
    </div>
  );
}
