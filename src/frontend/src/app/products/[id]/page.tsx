"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Eye,
  Share2,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Clock,
  Tag,
  ThermometerSun,
  Loader2,
} from "lucide-react";
import { getProduct, type Product } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const conditionLabels: Record<string, string> = {
  new: "새상품",
  "like-new": "거의새것",
  used: "사용감있음",
};

const conditionColors: Record<string, string> = {
  새상품: "bg-blue-100 text-blue-700",
  거의새것: "bg-green-100 text-green-700",
  사용감있음: "bg-amber-100 text-amber-700",
};

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const data = await getProduct(params.id as string);
        setProduct(data);
      } catch (err: unknown) {
        setError(
          err instanceof Error ? err.message : "상품을 불러올 수 없습니다.",
        );
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">
          {error || "상품을 찾을 수 없습니다."}
        </p>
        <Link
          href="/products"
          className="text-primary-600 hover:underline font-medium"
        >
          상품 목록으로 돌아가기
        </Link>
      </div>
    );
  }

  const conditionLabel = conditionLabels[product.condition] || product.condition;
  const seller = product.seller;
  const mannerTemp = seller?.mannerScore ?? 36.5;
  const tempColor =
    mannerTemp >= 40
      ? "text-red-500"
      : mannerTemp >= 37
        ? "text-orange-500"
        : "text-blue-500";
  const tempBarWidth = Math.min(((mannerTemp - 30) / 15) * 100, 100);

  const images = product.images?.length ? product.images : [""];
  const postedDate = new Date(product.createdAt).toLocaleDateString("ko-KR");

  const handleContactSeller = () => {
    if (!user) {
      router.push("/auth/login");
      return;
    }
    router.push(`/chat?productId=${product.id}&sellerId=${product.sellerId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-primary-600">
          홈
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary-600">
          상품
        </Link>
        <span>/</span>
        <span className="text-gray-800">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-4">
            {images[currentImage] ? (
              <img
                src={images[currentImage]}
                alt={`${product.title} 이미지 ${currentImage + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-300">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-3 bg-gray-200 rounded-lg" />
                  <span className="text-sm">상품 이미지 {currentImage + 1}</span>
                </div>
              </div>
            )}
            {currentImage > 0 && (
              <button
                onClick={() => setCurrentImage(currentImage - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}
            {currentImage < images.length - 1 && (
              <button
                onClick={() => setCurrentImage(currentImage + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors shadow"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
            <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-3 py-1 rounded-full">
              {currentImage + 1} / {images.length}
            </div>
          </div>
          <div className="flex gap-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={`w-20 h-20 rounded-lg bg-gray-100 border-2 transition-colors flex items-center justify-center text-xs text-gray-400 overflow-hidden ${
                  currentImage === idx
                    ? "border-primary-500"
                    : "border-transparent hover:border-gray-300"
                }`}
              >
                {img ? (
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  idx + 1
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-start justify-between mb-3">
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                conditionColors[conditionLabel] || "bg-gray-100 text-gray-700"
              }`}
            >
              {conditionLabel}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isLiked
                      ? "fill-red-500 text-red-500"
                      : "text-gray-400"
                  }`}
                />
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <Share2 className="w-5 h-5 text-gray-400" />
              </button>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {product.title}
          </h1>

          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-primary-600">
              {product.price.toLocaleString()}원
            </span>
          </div>

          {/* Meta Info */}
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Tag className="w-4 h-4" />
              <span>카테고리: {product.category}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{seller?.university || "정보 없음"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>{postedDate} 등록</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" /> 조회 {product.viewCount}
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4" /> 관심 {product.likeCount}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-3">상품 설명</h3>
            <p className="text-gray-600 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Seller Info */}
          {seller && (
            <div className="bg-gray-50 rounded-xl p-5 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-lg">
                  {seller.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-gray-900">
                    {seller.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {seller.university}
                    {seller.department ? ` · ${seller.department}` : ""}
                  </div>
                </div>
              </div>
              {/* Manner Temperature */}
              <div className="flex items-center gap-3">
                <ThermometerSun className={`w-5 h-5 ${tempColor}`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-gray-600">매너온도</span>
                    <span className={`text-sm font-bold ${tempColor}`}>
                      {mannerTemp}°C
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 via-green-400 to-red-400 rounded-full transition-all"
                      style={{ width: `${tempBarWidth}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleContactSeller}
              className="flex-1 flex items-center justify-center gap-2 btn-outline py-3 rounded-lg text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              채팅하기
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 btn-primary py-3 rounded-lg text-lg">
              <ShieldCheck className="w-5 h-5" />
              안전결제
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
