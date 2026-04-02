"use client";

import { useState, useMemo } from "react";
import {
  MapPin,
  Clock,
  Users,
  ShieldCheck,
  CalendarCheck,
  Navigation,
} from "lucide-react";

type CongestionLevel = "여유" | "보통" | "혼잡";

interface TradeZone {
  id: string;
  name: string;
  location: string;
  hours: string;
  congestion: CongestionLevel;
  description: string;
  facilities: string[];
  lat: number;
  lng: number;
}

const congestionConfig: Record<
  CongestionLevel,
  { color: string; dotColor: string }
> = {
  여유: { color: "text-green-600", dotColor: "bg-green-500" },
  보통: { color: "text-amber-600", dotColor: "bg-amber-500" },
  혼잡: { color: "text-red-600", dotColor: "bg-red-500" },
};

const mockZones: TradeZone[] = [
  {
    id: "z1",
    name: "중앙도서관 앞 벤치",
    location: "관악캠퍼스 62동 앞",
    hours: "09:00 - 21:00",
    congestion: "보통",
    description:
      "중앙도서관 정문 앞 벤치 구역입니다. CCTV가 설치되어 있어 안전합니다.",
    facilities: ["CCTV", "벤치", "Wi-Fi"],
    lat: 37.459,
    lng: 126.952,
  },
  {
    id: "z2",
    name: "학생회관 1층 로비",
    location: "관악캠퍼스 63동 1층",
    hours: "08:00 - 22:00",
    congestion: "여유",
    description:
      "학생회관 1층 중앙 로비입니다. 실내 공간으로 날씨에 관계없이 이용 가능합니다.",
    facilities: ["CCTV", "실내", "Wi-Fi", "자판기"],
    lat: 37.46,
    lng: 126.951,
  },
  {
    id: "z3",
    name: "정문 GS25 앞",
    location: "관악캠퍼스 정문 편의점 앞",
    hours: "24시간",
    congestion: "혼잡",
    description:
      "캠퍼스 정문 편의점 앞 공간입니다. 교통이 편리하지만 피크 시간대에 혼잡합니다.",
    facilities: ["CCTV", "편의점", "주차"],
    lat: 37.462,
    lng: 126.955,
  },
  {
    id: "z4",
    name: "공학관 카페라운지",
    location: "관악캠퍼스 301동 1층",
    hours: "09:00 - 20:00",
    congestion: "여유",
    description:
      "공학관 1층 카페 옆 라운지 공간입니다. 조용하고 편안한 환경에서 거래할 수 있습니다.",
    facilities: ["CCTV", "실내", "카페"],
    lat: 37.458,
    lng: 126.949,
  },
  {
    id: "z5",
    name: "기숙사 관리동 앞",
    location: "관악캠퍼스 BK국제관 앞",
    hours: "07:00 - 23:00",
    congestion: "보통",
    description:
      "기숙사 관리동 앞 넓은 공간입니다. 기숙사 거주 학생들에게 편리합니다.",
    facilities: ["CCTV", "벤치", "주차"],
    lat: 37.457,
    lng: 126.953,
  },
];

// Simple distance calculation using Haversine
function calcDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371000; // meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Center coordinates for the campus (for the map visualization)
const CENTER = { lat: 37.4595, lng: 126.952 };
const MAP_SIZE = 400;
const SCALE = 200000; // pixels per degree

function toPixel(lat: number, lng: number) {
  return {
    x: MAP_SIZE / 2 + (lng - CENTER.lng) * SCALE,
    y: MAP_SIZE / 2 - (lat - CENTER.lat) * SCALE,
  };
}

export default function TradeZonePage() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  const handleGetLocation = () => {
    if (!navigator.geolocation) return;
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setIsLocating(false);
      },
      () => {
        // Fallback to campus center
        setUserLocation(CENTER);
        setIsLocating(false);
      },
    );
  };

  const zonesWithDistance = useMemo(() => {
    if (!userLocation) return mockZones.map((z) => ({ ...z, distance: null }));
    return mockZones
      .map((z) => ({
        ...z,
        distance: calcDistance(
          userLocation.lat,
          userLocation.lng,
          z.lat,
          z.lng,
        ),
      }))
      .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
  }, [userLocation]);

  const selectedData = zonesWithDistance.find((z) => z.id === selectedZone);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">캠퍼스 안전거래존</h1>
        <p className="text-gray-500">
          CCTV가 설치된 안전한 장소에서 거래하세요
        </p>
      </div>

      {/* Distance Feature */}
      <div className="mb-6">
        <button
          onClick={handleGetLocation}
          disabled={isLocating}
          className="flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 border border-primary-200 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors disabled:opacity-50"
        >
          <Navigation className="w-4 h-4" />
          {isLocating
            ? "위치 확인 중..."
            : userLocation
              ? "내 위치 새로고침"
              : "내 위치에서 가까운 순으로 보기"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* SVG Map Visualization */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-primary-500" />
              <h2 className="text-lg font-bold">캠퍼스 지도</h2>
            </div>
            <div className="bg-green-50 rounded-xl p-4 flex justify-center">
              <svg
                viewBox={`0 0 ${MAP_SIZE} ${MAP_SIZE}`}
                className="w-full max-w-[400px] h-auto"
              >
                {/* Background */}
                <rect
                  width={MAP_SIZE}
                  height={MAP_SIZE}
                  fill="#f0fdf4"
                  rx="12"
                />

                {/* Campus boundary */}
                <ellipse
                  cx={MAP_SIZE / 2}
                  cy={MAP_SIZE / 2}
                  rx={180}
                  ry={160}
                  fill="none"
                  stroke="#86efac"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
                <text
                  x={MAP_SIZE / 2}
                  y={30}
                  textAnchor="middle"
                  className="text-[10px]"
                  fill="#9ca3af"
                >
                  관악캠퍼스
                </text>

                {/* Zone markers */}
                {zonesWithDistance.map((zone) => {
                  const pos = toPixel(zone.lat, zone.lng);
                  const isSelected = selectedZone === zone.id;
                  const dotColor =
                    zone.congestion === "여유"
                      ? "#22c55e"
                      : zone.congestion === "보통"
                        ? "#f59e0b"
                        : "#ef4444";
                  return (
                    <g
                      key={zone.id}
                      onClick={() => setSelectedZone(zone.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          cx={pos.x}
                          cy={pos.y}
                          r={24}
                          fill="none"
                          stroke="#22c55e"
                          strokeWidth="2"
                        />
                      )}
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={isSelected ? 14 : 10}
                        fill="white"
                        stroke={dotColor}
                        strokeWidth="3"
                      />
                      <circle cx={pos.x} cy={pos.y} r={4} fill={dotColor} />
                      <text
                        x={pos.x}
                        y={pos.y + 24}
                        textAnchor="middle"
                        className="text-[9px] font-medium"
                        fill="#374151"
                      >
                        {zone.name.length > 8
                          ? zone.name.slice(0, 8) + "..."
                          : zone.name}
                      </text>
                    </g>
                  );
                })}

                {/* User location */}
                {userLocation && (
                  <g>
                    <circle
                      cx={toPixel(userLocation.lat, userLocation.lng).x}
                      cy={toPixel(userLocation.lat, userLocation.lng).y}
                      r={18}
                      fill="#3b82f6"
                      opacity={0.15}
                    />
                    <circle
                      cx={toPixel(userLocation.lat, userLocation.lng).x}
                      cy={toPixel(userLocation.lat, userLocation.lng).y}
                      r={6}
                      fill="#3b82f6"
                      stroke="white"
                      strokeWidth="2"
                    />
                  </g>
                )}
              </svg>
            </div>
            {/* Legend */}
            <div className="flex items-center gap-6 mt-4 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>여유</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span>보통</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span>혼잡</span>
              </div>
              {userLocation && (
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span>내 위치</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Zone List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold">거래존 목록</h2>
          {zonesWithDistance.map((zone) => (
            <button
              key={zone.id}
              onClick={() => setSelectedZone(zone.id)}
              className={`w-full text-left bg-white border rounded-xl p-5 transition-all hover:shadow-md ${
                selectedZone === zone.id
                  ? "border-primary-500 shadow-md"
                  : "border-gray-200"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900">{zone.name}</h3>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      congestionConfig[zone.congestion].dotColor
                    } animate-pulse`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      congestionConfig[zone.congestion].color
                    }`}
                  >
                    {zone.congestion}
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{zone.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{zone.hours}</span>
                </div>
                {zone.distance !== null && (
                  <div className="flex items-center gap-2 text-primary-600 font-medium">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>
                      {zone.distance < 1000
                        ? `${Math.round(zone.distance)}m`
                        : `${(zone.distance / 1000).toFixed(1)}km`}
                    </span>
                  </div>
                )}
              </div>

              <p className="text-sm text-gray-600 mb-3">{zone.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {zone.facilities.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Zone Detail */}
      {selectedData && (
        <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-primary-500" />
              <h3 className="text-xl font-bold text-gray-900">
                {selectedData.name}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              {selectedData.distance !== null && (
                <span className="text-sm text-primary-600 font-medium">
                  {selectedData.distance < 1000
                    ? `${Math.round(selectedData.distance)}m`
                    : `${(selectedData.distance / 1000).toFixed(1)}km`}
                </span>
              )}
              <div className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">
                  현재{" "}
                  <span
                    className={`font-semibold ${
                      congestionConfig[selectedData.congestion].color
                    }`}
                  >
                    {selectedData.congestion}
                  </span>
                </span>
              </div>
            </div>
          </div>
          <p className="text-gray-600 mb-6">{selectedData.description}</p>
          <button className="flex items-center gap-2 btn-primary px-6 py-3 rounded-lg text-lg">
            <CalendarCheck className="w-5 h-5" />
            거래 약속 잡기
          </button>
        </div>
      )}
    </div>
  );
}
