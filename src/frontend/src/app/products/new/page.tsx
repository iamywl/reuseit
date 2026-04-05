"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import ImageUpload from "@/components/ImageUpload";

const productSchema = z.object({
  title: z
    .string()
    .min(2, "제목은 2자 이상이어야 합니다")
    .max(50, "제목은 50자 이하이어야 합니다"),
  category: z.string().min(1, "카테고리를 선택해주세요"),
  price: z
    .string()
    .min(1, "가격을 입력해주세요")
    .refine((v) => !isNaN(Number(v)) && Number(v) >= 0, "올바른 가격을 입력해주세요"),
  condition: z.string().min(1, "상품 상태를 선택해주세요"),
  description: z
    .string()
    .min(10, "설명은 10자 이상이어야 합니다")
    .max(2000, "설명은 2000자 이하이어야 합니다"),
  tradeType: z.string().min(1, "거래 방식을 선택해주세요"),
});

type ProductForm = z.infer<typeof productSchema>;

const categories = [
  { value: "textbooks", label: "전공서적" },
  { value: "electronics", label: "전자기기" },
  { value: "furniture", label: "가구" },
  { value: "dorm", label: "기숙사용품" },
  { value: "fashion", label: "의류" },
  { value: "sports", label: "운동용품" },
  { value: "music", label: "악기" },
  { value: "art", label: "미술용품" },
  { value: "bicycle", label: "자전거" },
  { value: "kitchen", label: "주방용품" },
  { value: "tickets", label: "티켓/쿠폰" },
  { value: "etc", label: "기타" },
];

const conditions = [
  { value: "새상품", label: "새상품", desc: "미사용, 미개봉 제품" },
  { value: "거의새것", label: "거의새것", desc: "사용감이 거의 없는 제품" },
  { value: "사용감적음", label: "사용감적음", desc: "약간의 사용감이 있는 제품" },
  { value: "사용감있음", label: "사용감있음", desc: "눈에 띄는 사용감이 있는 제품" },
  { value: "사용감많음", label: "사용감많음", desc: "사용감이 많은 제품" },
];

const tradeTypes = [
  { value: "직거래", label: "직거래", desc: "직접 만나서 거래" },
  { value: "택배", label: "택배", desc: "택배로 발송" },
  { value: "둘다", label: "둘 다", desc: "직거래 또는 택배" },
];

export default function NewProductPage() {
  const router = useRouter();
  const [images, setImages] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ProductForm>({
    resolver: zodResolver(productSchema),
  });

  const description = watch("description", "");
  const selectedCondition = watch("condition", "");
  const selectedTradeType = watch("tradeType", "");

  const onSubmit = async (data: ProductForm) => {
    setIsLoading(true);
    try {
      // In production, upload images and create product via API
      console.log("Product data:", data, "Images:", images);
      router.push("/products");
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Link
          href="/products"
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">상품 등록</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Image Upload */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <ImageUpload maxImages={10} onImagesChange={setImages} />
        </div>

        {/* Title & Category */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              제목
            </label>
            <input
              type="text"
              placeholder="상품 제목을 입력해주세요"
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.title ? "border-danger" : "border-gray-200"
              } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
              {...register("title")}
            />
            {errors.title && (
              <p className="mt-1.5 text-xs text-danger">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              카테고리
            </label>
            <select
              className={`w-full px-4 py-3 rounded-xl border ${
                errors.category ? "border-danger" : "border-gray-200"
              } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm appearance-none bg-white`}
              {...register("category")}
            >
              <option value="">카테고리를 선택해주세요</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1.5 text-xs text-danger">{errors.category.message}</p>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            가격
          </label>
          <div className="relative">
            <input
              type="number"
              placeholder="0"
              className={`w-full px-4 py-3 pr-12 rounded-xl border ${
                errors.price ? "border-danger" : "border-gray-200"
              } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
              {...register("price")}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-500 font-medium">
              원
            </span>
          </div>
          {errors.price && (
            <p className="mt-1.5 text-xs text-danger">{errors.price.message}</p>
          )}
        </div>

        {/* Condition */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            상품 상태
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {conditions.map((cond) => (
              <label
                key={cond.value}
                className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedCondition === cond.value
                    ? "border-primary bg-primary/5"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  value={cond.value}
                  className="sr-only"
                  {...register("condition")}
                />
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    selectedCondition === cond.value
                      ? "border-primary"
                      : "border-gray-300"
                  }`}
                >
                  {selectedCondition === cond.value && (
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{cond.label}</p>
                  <p className="text-xs text-gray-500">{cond.desc}</p>
                </div>
              </label>
            ))}
          </div>
          {errors.condition && (
            <p className="mt-1.5 text-xs text-danger">{errors.condition.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-semibold text-gray-700">
              상품 설명
            </label>
            <span className="text-xs text-gray-400">{description.length}/2000</span>
          </div>
          <textarea
            placeholder="상품에 대한 설명을 입력해주세요&#10;&#10;- 구매 시기, 사용 기간&#10;- 하자 여부&#10;- 거래 희망 장소 등"
            rows={8}
            className={`w-full px-4 py-3 rounded-xl border ${
              errors.description ? "border-danger" : "border-gray-200"
            } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm resize-none`}
            {...register("description")}
          />
          {errors.description && (
            <p className="mt-1.5 text-xs text-danger">{errors.description.message}</p>
          )}
        </div>

        {/* Trade Type */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            거래 방식
          </label>
          <div className="flex gap-2">
            {tradeTypes.map((tt) => (
              <label
                key={tt.value}
                className={`flex-1 flex flex-col items-center gap-1.5 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  selectedTradeType === tt.value
                    ? "border-primary bg-primary/5"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  value={tt.value}
                  className="sr-only"
                  {...register("tradeType")}
                />
                <span className="text-sm font-semibold text-gray-900">{tt.label}</span>
                <span className="text-[11px] text-gray-500">{tt.desc}</span>
              </label>
            ))}
          </div>
          {errors.tradeType && (
            <p className="mt-1.5 text-xs text-danger">{errors.tradeType.message}</p>
          )}
        </div>

        {/* University (Auto-filled) */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            대학교
          </label>
          <div className="px-4 py-3 bg-gray-50 rounded-xl text-sm text-gray-600">
            🎓 프로필에서 자동으로 설정됩니다
          </div>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <Link
            href="/products"
            className="px-8 py-3.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            취소
          </Link>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? "등록 중..." : "상품 등록하기"}
          </button>
        </div>
      </form>
    </div>
  );
}
