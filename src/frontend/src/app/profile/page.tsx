"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ThermometerSun,
  Package,
  Star,
  ShoppingBag,
  Settings,
  GraduationCap,
  Building2,
  Calendar,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { getProducts, type Product } from "@/lib/api";

type Tab = "selling" | "purchase";

const statusColors: Record<string, string> = {
  available: "bg-blue-100 text-blue-700",
  sold: "bg-gray-100 text-gray-600",
  reserved: "bg-amber-100 text-amber-700",
};

const statusLabels: Record<string, string> = {
  available: "판매중",
  sold: "거래완료",
  reserved: "예약중",
};

export default function ProfilePage() {
  const { user, isLoading: authLoading } = useAuth();
  const [tab, setTab] = useState<Tab>("selling");
  const [myProducts, setMyProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setIsLoading(true);
    getProducts({ limit: 50 })
      .then((res) => {
        const mine = res.data.filter((p) => p.sellerId === user.id);
        setMyProducts(mine);
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">
          로그인 후 이용할 수 있습니다.
        </p>
        <Link
          href="/auth/login"
          className="text-primary-600 hover:underline font-medium"
        >
          로그인하기
        </Link>
      </div>
    );
  }

  const mannerTemp = Number(user.mannerScore) || 36.5;
  const tempColor =
    mannerTemp >= 40
      ? "text-red-500"
      : mannerTemp >= 37
        ? "text-orange-500"
        : "text-blue-500";
  const tempBarWidth = Math.min(((mannerTemp - 30) / 15) * 100, 100);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-2xl">
                {user.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  {user.name}
                </h1>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <GraduationCap className="w-4 h-4" />
                  <span>{user.university}</span>
                </div>
                {user.department && (
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                    <Building2 className="w-4 h-4" />
                    <span>{user.department}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Calendar className="w-4 h-4" />
                  <span>
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString("ko-KR")
                      : ""}{" "}
                    가입
                  </span>
                </div>
              </div>
            </div>
            <Link
              href="#"
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <Settings className="w-4 h-4" />
              프로필 수정
            </Link>
          </div>

          {/* Manner Temperature */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <ThermometerSun className={`w-6 h-6 ${tempColor}`} />
              <span className="font-semibold text-gray-800">매너온도</span>
              <span className={`text-2xl font-bold ${tempColor} ml-auto`}>
                {mannerTemp}°C
              </span>
            </div>
            <div className="w-full h-3 bg-white rounded-full overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-blue-400 via-green-400 to-red-400 rounded-full transition-all"
                style={{ width: `${tempBarWidth}%` }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-400">
              <span>30°C</span>
              <span>첫 온도 36.5°C</span>
              <span>45°C</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <Package className="w-6 h-6 text-primary-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {myProducts.length}
              </div>
              <div className="text-sm text-gray-500">등록 상품</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <Star className="w-6 h-6 text-amber-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {mannerTemp}
              </div>
              <div className="text-sm text-gray-500">매너 점수</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-xl">
              <ShoppingBag className="w-6 h-6 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">
                {myProducts.filter((p) => p.status === "sold").length}
              </div>
              <div className="text-sm text-gray-500">판매 완료</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setTab("selling")}
              className={`flex-1 py-4 text-center font-semibold transition-colors ${
                tab === "selling"
                  ? "text-primary-600 border-b-2 border-primary-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              내 상품
            </button>
            <button
              onClick={() => setTab("purchase")}
              className={`flex-1 py-4 text-center font-semibold transition-colors ${
                tab === "purchase"
                  ? "text-primary-600 border-b-2 border-primary-500"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              구매내역
            </button>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-10">
              <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {(tab === "selling" ? myProducts : []).map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-gray-300 text-xs shrink-0 overflow-hidden">
                    {item.images?.[0] ? (
                      <img
                        src={item.images[0]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      "이미지"
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 truncate">
                      {item.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      {new Date(item.createdAt).toLocaleDateString("ko-KR")}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-gray-900">
                      {item.price.toLocaleString()}원
                    </div>
                    <span
                      className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                        statusColors[item.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {statusLabels[item.status] || item.status}
                    </span>
                  </div>
                </Link>
              ))}
              {((tab === "selling" && myProducts.length === 0) ||
                tab === "purchase") && (
                <div className="text-center py-10 text-gray-400">
                  {tab === "selling"
                    ? "등록된 상품이 없습니다."
                    : "구매내역은 거래내역 페이지에서 확인하세요."}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
