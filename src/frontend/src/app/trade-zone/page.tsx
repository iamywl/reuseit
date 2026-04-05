"use client";

import { MapPin, Shield, Clock, Users } from "lucide-react";

interface TradeZone {
  id: string;
  name: string;
  location: string;
  hasCCTV: boolean;
  hours: string;
  congestion: "여유" | "보통" | "혼잡";
}

interface University {
  name: string;
  zones: TradeZone[];
}

const universities: University[] = [
  {
    name: "서울대학교",
    zones: [
      { id: "1", name: "학생회관 1층 로비", location: "학생회관 정문 입구", hasCCTV: true, hours: "08:00 - 22:00", congestion: "보통" },
      { id: "2", name: "중앙도서관 앞", location: "중앙도서관 정문 계단", hasCCTV: true, hours: "09:00 - 21:00", congestion: "여유" },
      { id: "3", name: "생협 마트 입구", location: "생활협동조합 건물 1층", hasCCTV: true, hours: "08:00 - 20:00", congestion: "혼잡" },
    ],
  },
  {
    name: "연세대학교",
    zones: [
      { id: "4", name: "학생회관", location: "학생회관 1층 카페 앞", hasCCTV: true, hours: "09:00 - 21:00", congestion: "보통" },
      { id: "5", name: "백양누리 1층", location: "백양누리 중앙홀", hasCCTV: true, hours: "08:00 - 22:00", congestion: "여유" },
    ],
  },
  {
    name: "고려대학교",
    zones: [
      { id: "6", name: "중앙광장", location: "중앙광장 벤치 앞", hasCCTV: true, hours: "상시", congestion: "보통" },
      { id: "7", name: "하나스퀘어", location: "하나스퀘어 1층 로비", hasCCTV: true, hours: "09:00 - 21:00", congestion: "여유" },
    ],
  },
];

const congestionColor = {
  "여유": "bg-green-100 text-green-700",
  "보통": "bg-yellow-100 text-yellow-700",
  "혼잡": "bg-red-100 text-red-700",
};

export default function TradeZonePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">캠퍼스 안전 거래존</h1>
      <p className="text-gray-500 text-sm mb-8">CCTV가 설치된 안전한 장소에서 거래하세요</p>

      {/* 지도 플레이스홀더 */}
      <div className="bg-gray-100 rounded-xl h-56 flex items-center justify-center mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
        <div className="absolute top-8 left-12">
          <MapPin size={24} className="text-primary" fill="currentColor" />
        </div>
        <div className="absolute top-16 right-20">
          <MapPin size={24} className="text-secondary" fill="currentColor" />
        </div>
        <div className="absolute bottom-12 left-1/3">
          <MapPin size={24} className="text-accent" fill="currentColor" />
        </div>
        <div className="absolute bottom-20 right-1/4">
          <MapPin size={24} className="text-primary" fill="currentColor" />
        </div>
        <div className="relative text-center">
          <MapPin size={32} className="text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-500 font-medium">캠퍼스 거래존 지도</p>
          <p className="text-xs text-gray-400 mt-1">지도를 탭하여 확대</p>
        </div>
      </div>

      {/* 거래존 목록 */}
      <div className="space-y-8">
        {universities.map((uni) => (
          <div key={uni.name}>
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              {uni.name}
            </h2>
            <div className="space-y-3">
              {uni.zones.map((zone) => (
                <div
                  key={zone.id}
                  className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-gray-900">{zone.name}</h3>
                      <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                        <MapPin size={14} className="text-gray-400" />
                        {zone.location}
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${congestionColor[zone.congestion]}`}>
                      {zone.congestion}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    {zone.hasCCTV && (
                      <span className="flex items-center gap-1">
                        <Shield size={14} className="text-green-500" />
                        CCTV 설치
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Clock size={14} className="text-gray-400" />
                      {zone.hours}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={14} className="text-gray-400" />
                      거래 가능
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
