"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import type { Product, User } from "@/types";

const mockSeller: User = {
  id: "1", email: "s@k.ac.kr", nickname: "김민수", university: "고려대학교",
  department: "컴퓨터학과", entranceYear: 2021, mannerTemp: 42.5,
  createdAt: "2025-01-15T00:00:00Z", updatedAt: "2025-01-15T00:00:00Z",
};

const mockResults: Product[] = Array.from({ length: 6 }, (_, i) => ({
  id: String(i + 1),
  title: ["데이터베이스 개론 7판", "운영체제론 10판", "자료구조 C언어", "컴퓨터 네트워크", "알고리즘 입문", "이산수학"][i],
  description: "", price: [15000, 18000, 12000, 16000, 22000, 14000][i],
  images: [], category: { id: "1", name: "전공서적" },
  condition: (["거의새것", "사용감적음", "새상품", "사용감있음", "거의새것", "사용감적음"] as const)[i],
  tradeType: "직거래" as const, status: "판매중" as const,
  seller: { ...mockSeller, id: String(i), nickname: ["김민수", "이서연", "박지훈", "최유진", "정하린", "윤서준"][i] },
  university: ["고려대학교", "서울대학교", "연세대학교", "성균관대학교", "한양대학교", "경희대학교"][i],
  wishCount: Math.floor(Math.random() * 30), viewCount: Math.floor(Math.random() * 200),
  createdAt: new Date(Date.now() - 3600000 * (i + 1) * 5).toISOString(),
  updatedAt: new Date().toISOString(),
}));

const categories = ["전체", "전공서적", "전자기기", "가구", "기숙사용품", "의류", "기타"];
const sortOptions = [
  { label: "최신순", value: "latest" },
  { label: "가격 낮은순", value: "price_asc" },
  { label: "가격 높은순", value: "price_desc" },
  { label: "인기순", value: "popular" },
];

function SearchContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [sortBy, setSortBy] = useState("latest");
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [showFilter, setShowFilter] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {query ? (
            <>
              <span className="text-primary">&quot;{query}&quot;</span> 검색 결과
            </>
          ) : (
            "검색"
          )}
        </h1>
        <p className="text-sm text-gray-500">
          총 <span className="font-semibold text-gray-900">{mockResults.length}</span>개의 검색 결과
        </p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilter ? "fixed inset-0 z-50 bg-white p-6 overflow-y-auto" : "hidden"} lg:block lg:relative lg:w-64 flex-shrink-0`}>
          {showFilter && (
            <div className="flex items-center justify-between mb-6 lg:hidden">
              <h2 className="text-lg font-bold">필터</h2>
              <button onClick={() => setShowFilter(false)} className="text-gray-500">닫기</button>
            </div>
          )}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">카테고리</h3>
              <div className="space-y-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      selectedCategory === cat ? "bg-primary/10 text-primary font-semibold" : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">가격 범위</h3>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="최소" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary outline-none" />
                <span className="text-gray-400">~</span>
                <input type="number" placeholder="최대" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:border-primary outline-none" />
              </div>
              <button className="mt-2 w-full py-2 text-xs font-medium text-primary bg-primary/5 rounded-lg hover:bg-primary/10">적용</button>
            </div>
          </div>
          {showFilter && (
            <button onClick={() => setShowFilter(false)} className="mt-6 w-full py-3 bg-primary text-white font-bold rounded-xl lg:hidden">
              필터 적용
            </button>
          )}
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
            <button onClick={() => setShowFilter(!showFilter)} className="lg:hidden flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-600">
              <SlidersHorizontal size={14} /> 필터
            </button>
            <div className="flex items-center gap-2">
              {sortOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSortBy(opt.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    sortBy === opt.value ? "bg-gray-900 text-white" : "text-gray-500 hover:bg-gray-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {mockResults.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {mockResults.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <SearchIcon size={48} className="mx-auto text-gray-200 mb-4" />
              <p className="text-gray-500 font-medium">검색 결과가 없습니다</p>
              <p className="text-sm text-gray-400 mt-1">다른 키워드로 검색해보세요</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
      <SearchContent />
    </Suspense>
  );
}
