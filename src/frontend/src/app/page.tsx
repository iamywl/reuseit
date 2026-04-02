"use client";

import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { BookOpen, Smartphone, Home, Shirt, Package } from "lucide-react";

const categories = [
  { name: "전공서적", icon: BookOpen, color: "bg-blue-100 text-blue-600", href: "/products?category=books" },
  { name: "전자기기", icon: Smartphone, color: "bg-purple-100 text-purple-600", href: "/products?category=electronics" },
  { name: "기숙사용품", icon: Home, color: "bg-amber-100 text-amber-600", href: "/products?category=dorm" },
  { name: "의류", icon: Shirt, color: "bg-pink-100 text-pink-600", href: "/products?category=clothing" },
  { name: "기타", icon: Package, color: "bg-gray-100 text-gray-600", href: "/products?category=etc" },
];

const recentProducts = [
  {
    id: "1",
    title: "경제학원론 12판",
    price: 15000,
    condition: "거의새것" as const,
    university: "서울대학교",
    imageUrl: "",
    createdAt: new Date(Date.now() - 3600000),
  },
  {
    id: "2",
    title: "아이패드 에어 5세대 256GB",
    price: 520000,
    condition: "사용감있음" as const,
    university: "연세대학교",
    imageUrl: "",
    createdAt: new Date(Date.now() - 7200000),
  },
  {
    id: "3",
    title: "미니 냉장고 46L",
    price: 45000,
    condition: "거의새것" as const,
    university: "고려대학교",
    imageUrl: "",
    createdAt: new Date(Date.now() - 10800000),
  },
  {
    id: "4",
    title: "자료구조 (C언어)",
    price: 12000,
    condition: "새상품" as const,
    university: "카이스트",
    imageUrl: "",
    createdAt: new Date(Date.now() - 14400000),
  },
  {
    id: "5",
    title: "나이키 에어포스 1 270mm",
    price: 35000,
    condition: "사용감있음" as const,
    university: "성균관대학교",
    imageUrl: "",
    createdAt: new Date(Date.now() - 18000000),
  },
  {
    id: "6",
    title: "로지텍 MX Master 3S",
    price: 65000,
    condition: "거의새것" as const,
    university: "한양대학교",
    imageUrl: "",
    createdAt: new Date(Date.now() - 21600000),
  },
];

const stats = [
  { label: "대학생 이용자", value: "328만", description: "전국 대학생이 함께합니다" },
  { label: "안전거래", value: "100%", description: "에스크로 결제로 안전하게" },
  { label: "에스크로 결제", value: "24시간", description: "안심 보호 결제 시스템" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            대학생 전용{" "}
            <span className="text-primary-500">중고거래</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            같은 캠퍼스 학우들과 전공서적, 전자기기, 기숙사용품을
            <br />
            안전하고 편리하게 거래하세요.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/products"
              className="btn-primary text-lg px-8 py-3 inline-block rounded-lg"
            >
              상품 둘러보기
            </Link>
            <Link
              href="/products/new"
              className="btn-outline text-lg px-8 py-3 inline-block rounded-lg"
            >
              판매하기
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">카테고리</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="flex flex-col items-center gap-3 p-6 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all"
              >
                <div className={`p-4 rounded-full ${cat.color}`}>
                  <cat.icon className="w-8 h-8" />
                </div>
                <span className="font-semibold text-gray-700">{cat.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold">최근 등록 상품</h2>
            <Link
              href="/products"
              className="text-primary-600 font-semibold hover:underline"
            >
              전체보기 &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="text-center p-8 rounded-2xl bg-gradient-to-b from-green-50 to-white border border-green-100"
              >
                <div className="text-4xl font-bold text-primary-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-semibold text-gray-800 mb-1">
                  {stat.label}
                </div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
