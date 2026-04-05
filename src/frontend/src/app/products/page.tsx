"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown, Grid3X3, LayoutList } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Product, User } from "@/types";

const mockSeller: User = {
  id: "1", email: "s@k.ac.kr", nickname: "김민수", university: "고려대학교",
  department: "컴퓨터학과", entranceYear: 2021, mannerTemp: 42.5,
  createdAt: "2025-01-15T00:00:00Z", updatedAt: "2025-01-15T00:00:00Z",
};

const sellers: User[] = [
  mockSeller,
  { ...mockSeller, id: "2", nickname: "이서연", university: "서울대학교", mannerTemp: 38.2 },
  { ...mockSeller, id: "3", nickname: "박지훈", university: "연세대학교", mannerTemp: 45.1 },
  { ...mockSeller, id: "4", nickname: "최유진", university: "성균관대학교", mannerTemp: 36.5 },
];

const mockProducts: Product[] = Array.from({ length: 12 }, (_, i) => ({
  id: String(i + 1),
  title: [
    "데이터베이스 시스템 개론 7판",
    "맥북 에어 M2 2022",
    "이케아 책상 (흰색)",
    "미니 냉장고 46L",
    "유기화학 McMurry 9판",
    "아이패드 프로 12.9",
    "나이키 에어맥스 270",
    "야마하 기타 FG800",
    "운영체제론 교재",
    "삼성 모니터 27인치",
    "전자레인지 (기숙사용)",
    "자전거 (하이브리드)",
  ][i],
  description: "",
  price: [15000, 980000, 35000, 50000, 20000, 850000, 45000, 120000, 12000, 150000, 30000, 80000][i],
  images: [],
  category: { id: String((i % 4) + 1), name: ["전공서적", "전자기기", "가구", "기숙사용품"][i % 4] },
  condition: (["새상품", "거의새것", "사용감적음", "사용감있음", "사용감많음"] as const)[i % 5],
  tradeType: "직거래",
  status: (["판매중", "판매중", "예약중", "판매중"] as const)[i % 4],
  seller: sellers[i % 4],
  university: sellers[i % 4].university,
  wishCount: Math.floor(Math.random() * 50),
  viewCount: Math.floor(Math.random() * 300),
  createdAt: new Date(Date.now() - 3600000 * (i + 1) * 3).toISOString(),
  updatedAt: new Date().toISOString(),
}));

const categories = ["전체", "전공서적", "전자기기", "가구", "기숙사용품", "의류", "운동용품", "악기", "자전거", "기타"];
const conditions = ["전체", "새상품", "거의새것", "사용감적음", "사용감있음", "사용감많음"];
const universities = ["전체", "고려대학교", "서울대학교", "연세대학교", "성균관대학교", "한양대학교"];
const sortOptions = [
  { label: "최신순", value: "latest" },
  { label: "가격 낮은순", value: "price_asc" },
  { label: "가격 높은순", value: "price_desc" },
  { label: "인기순", value: "popular" },
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [selectedCondition, setSelectedCondition] = useState("전체");
  const [selectedUniversity, setSelectedUniversity] = useState("전체");
  const [sortBy, setSortBy] = useState("latest");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">상품 목록</h1>
        <button
          onClick={() => setShowMobileFilter(!showMobileFilter)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
        >
          <SlidersHorizontal size={16} />
          필터
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showMobileFilter ? "fixed inset-0 z-50 bg-white p-6 overflow-y-auto" : "hidden"} lg:block lg:relative lg:w-64 flex-shrink-0`}>
          {showMobileFilter && (
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-lg font-bold">필터</h2>
              <button onClick={() => setShowMobileFilter(false)} className="text-gray-500">
                닫기
              </button>
            </div>
          )}

          <div className="space-y-6">
            {/* Category Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">카테고리</h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === cat
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">가격 범위</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="최소"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none"
                />
                <span className="text-gray-400">~</span>
                <input
                  type="number"
                  placeholder="최대"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary/20 outline-none"
                />
              </div>
              <button className="mt-2 w-full py-2 text-xs font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10 transition-colors">
                적용
              </button>
            </div>

            {/* Condition Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">상품 상태</h3>
              <div className="space-y-1">
                {conditions.map((cond) => (
                  <button
                    key={cond}
                    onClick={() => setSelectedCondition(cond)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCondition === cond
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            {/* University Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">대학교</h3>
              <div className="space-y-1">
                {universities.map((uni) => (
                  <button
                    key={uni}
                    onClick={() => setSelectedUniversity(uni)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedUniversity === uni
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {uni}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {showMobileFilter && (
            <button
              onClick={() => setShowMobileFilter(false)}
              className="mt-6 w-full py-3 bg-primary text-white font-bold rounded-xl lg:hidden"
            >
              필터 적용
            </button>
          )}
        </aside>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Sort Bar */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
            <p className="text-sm text-gray-500">
              총 <span className="font-semibold text-gray-900">{mockProducts.length}</span>개의 상품
            </p>
            <div className="flex items-center gap-2">
              {sortOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    sortBy === opt.value
                      ? "bg-gray-900 text-white"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-10 gap-1">
            {[1, 2, 3, 4, 5].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === page
                    ? "bg-primary text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
