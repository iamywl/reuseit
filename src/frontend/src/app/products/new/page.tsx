"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Sparkles, BookOpen, Loader2 } from "lucide-react";
import { createProduct } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

type Category = "books" | "electronics" | "dorm" | "clothing" | "etc";
type Condition = "new" | "like-new" | "used";

export default function NewProductPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>("books");
  const [condition, setCondition] = useState<Condition>("like-new");
  const [isbn, setIsbn] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [isAutoFilling, setIsAutoFilling] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newImages: string[] = [];
    for (
      let i = 0;
      i < files.length && images.length + newImages.length < 5;
      i++
    ) {
      newImages.push(URL.createObjectURL(files[i]));
    }
    setImages([...images, ...newImages]);
  };

  const handleAutoFill = async () => {
    setIsAutoFilling(true);
    // Simulated AI auto-fill (mock endpoint)
    setTimeout(() => {
      setTitle("경제학원론 제12판 - 맨큐");
      setDescription(
        "맨큐의 경제학원론 12판입니다. 한 학기 사용했고, 밑줄 약간 있습니다. 전체적으로 깨끗한 상태입니다.",
      );
      setPrice("15000");
      setCategory("books");
      setCondition("like-new");
      setIsAutoFilling(false);
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!user) {
      router.push("/auth/login");
      return;
    }

    if (!title || !description || !price) {
      setError("필수 항목을 모두 입력해주세요.");
      return;
    }

    setIsSubmitting(true);
    try {
      const product = await createProduct({
        title,
        description,
        price: Number(price),
        category,
        condition,
        images: images.length > 0 ? images : undefined,
        isbn: isbn || undefined,
      });
      router.push(`/products/${product.id}`);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "상품 등록에 실패했습니다.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">상품 등록</h1>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            상품 사진 (최대 5장)
          </label>
          <div className="flex gap-3 flex-wrap">
            {images.map((img, idx) => (
              <div
                key={idx}
                className="w-24 h-24 rounded-lg overflow-hidden border border-gray-300 relative"
              >
                <img
                  src={img}
                  alt={`상품 이미지 ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, i) => i !== idx))}
                  className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center"
                >
                  x
                </button>
              </div>
            ))}
            {images.length < 5 && (
              <label className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:border-primary-400 hover:bg-green-50 transition-colors">
                <Camera className="w-6 h-6 text-gray-400" />
                <span className="text-xs text-gray-400 mt-1">추가</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        {/* AI Auto-Fill */}
        <button
          type="button"
          onClick={handleAutoFill}
          disabled={isAutoFilling}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-50"
        >
          <Sparkles className="w-5 h-5" />
          {isAutoFilling ? "AI가 분석 중..." : "AI 자동 입력"}
        </button>

        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            상품명
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="상품명을 입력하세요"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            상품 설명
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="상품의 상태, 사용 기간 등을 자세히 설명해주세요"
            rows={5}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            가격
          </label>
          <div className="relative">
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0"
              required
              min={0}
              className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
              원
            </span>
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            카테고리
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            <option value="books">전공서적</option>
            <option value="electronics">전자기기</option>
            <option value="dorm">기숙사용품</option>
            <option value="clothing">의류</option>
            <option value="etc">기타</option>
          </select>
        </div>

        {/* Condition */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            상품 상태
          </label>
          <div className="flex gap-3">
            {[
              { value: "new", label: "새상품" },
              { value: "like-new", label: "거의 새것" },
              { value: "used", label: "사용감 있음" },
            ].map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setCondition(opt.value as Condition)}
                className={`flex-1 py-3 rounded-lg font-medium text-sm transition-colors ${
                  condition === opt.value
                    ? "bg-primary-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* ISBN (books only) */}
        {category === "books" && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              <BookOpen className="w-4 h-4 inline mr-1" />
              ISBN (선택사항)
            </label>
            <input
              type="text"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              placeholder="ISBN 번호를 입력하면 자동으로 책 정보를 불러옵니다"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-primary-500 text-white rounded-lg font-bold text-lg hover:bg-primary-600 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              등록 중...
            </>
          ) : (
            "상품 등록하기"
          )}
        </button>
      </form>
    </div>
  );
}
