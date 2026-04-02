"use client";

import { useState, useEffect, useCallback } from "react";
import ProductCard from "@/components/ProductCard";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { getProducts, type Product } from "@/lib/api";

type Category = "all" | "books" | "electronics" | "dorm" | "clothing" | "etc";
type SortBy = "latest" | "price-asc" | "price-desc";

const categoryLabels: Record<Category, string> = {
  all: "전체",
  books: "전공서적",
  electronics: "전자기기",
  dorm: "기숙사용품",
  clothing: "의류",
  etc: "기타",
};

const conditionMap: Record<string, string> = {
  new: "새상품",
  "like-new": "거의새것",
  used: "사용감있음",
};

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState<SortBy>("latest");
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const res = await getProducts({
        category: category !== "all" ? category : undefined,
        search: search || undefined,
        sortBy,
      });
      setProducts(res.data);
      setTotal(res.meta.total);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "상품 목록을 불러오지 못했습니다.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [category, search, sortBy]);

  useEffect(() => {
    const debounce = setTimeout(fetchProducts, 300);
    return () => clearTimeout(debounce);
  }, [fetchProducts]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">상품 목록</h1>

      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="상품명으로 검색..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <SlidersHorizontal className="w-5 h-5" />
          필터
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-gray-50 rounded-xl p-6 mb-6 space-y-4">
          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              카테고리
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.entries(categoryLabels) as [Category, string][]).map(
                ([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setCategory(key)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      category === key
                        ? "bg-primary-500 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-primary-300"
                    }`}
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Sort */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              정렬
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="px-4 py-2 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="latest">최신순</option>
              <option value="price-asc">가격 낮은순</option>
              <option value="price-desc">가격 높은순</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Count */}
      <p className="text-sm text-gray-500 mb-4">총 {total}개의 상품</p>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
          <button
            onClick={fetchProducts}
            className="mt-2 text-sm text-primary-600 hover:underline font-medium"
          >
            다시 시도
          </button>
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="bg-white rounded-xl overflow-hidden border border-gray-200 animate-pulse">
              <div className="aspect-square bg-gray-200" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-5 bg-gray-200 rounded w-1/2" />
                <div className="flex justify-between">
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              title={product.title}
              price={product.price}
              condition={
                (conditionMap[product.condition] || "사용감있음") as
                  | "새상품"
                  | "거의새것"
                  | "사용감있음"
              }
              university={product.seller?.university || ""}
              imageUrl={product.images?.[0] || ""}
              createdAt={new Date(product.createdAt)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">검색 결과가 없습니다.</p>
        </div>
      )}
    </div>
  );
}
