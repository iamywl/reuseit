"use client";

import { useState } from "react";
import { Star, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";

const mannerItems = [
  "시간 약속을 잘 지켜요",
  "응답이 빨라요",
  "친절하고 매너가 좋아요",
  "상품 설명이 자세해요",
  "상품 상태가 설명한 것과 같아요",
  "좋은 상품을 저렴하게 판매해요",
  "나눔을 해줘요",
  "거래 약속 장소에 잘 와요",
];

export default function ReviewPage() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedManners, setSelectedManners] = useState<string[]>([]);
  const [reviewText, setReviewText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleManner = (item: string) => {
    setSelectedManners((prev) =>
      prev.includes(item) ? prev.filter((m) => m !== item) : [...prev, item]
    );
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Star className="text-green-500" size={32} fill="currentColor" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">후기가 등록되었습니다!</h2>
        <p className="text-gray-500 mb-6">소중한 후기 감사합니다.</p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      {/* 뒤로가기 */}
      <Link href="/" className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} />
        <span className="text-sm">뒤로가기</span>
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">거래 후기 작성</h1>

      {/* 거래 상품 요약 */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 mb-8">
        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs flex-shrink-0">
          이미지
        </div>
        <div>
          <p className="font-semibold text-gray-900">데이터베이스 시스템 개론 7판</p>
          <p className="text-primary font-bold mt-1">15,000원</p>
        </div>
      </div>

      {/* 별점 선택 */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-3">거래는 어떠셨나요?</h3>
        <div className="flex gap-2 justify-center py-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition-transform hover:scale-110"
            >
              <Star
                size={40}
                className={
                  star <= (hoveredRating || rating)
                    ? "text-yellow-400"
                    : "text-gray-200"
                }
                fill={star <= (hoveredRating || rating) ? "currentColor" : "none"}
              />
            </button>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500">
          {rating === 0 && "별점을 선택해주세요"}
          {rating === 1 && "별로예요"}
          {rating === 2 && "그저 그래요"}
          {rating === 3 && "보통이에요"}
          {rating === 4 && "좋아요"}
          {rating === 5 && "최고예요!"}
        </p>
      </div>

      {/* 매너 항목 체크리스트 */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-3">어떤 점이 좋았나요?</h3>
        <div className="flex flex-wrap gap-2">
          {mannerItems.map((item) => (
            <button
              key={item}
              onClick={() => toggleManner(item)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                selectedManners.includes(item)
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* 한줄 후기 */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-3">한줄 후기</h3>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="거래에 대한 솔직한 후기를 남겨주세요"
          className="w-full p-4 border border-gray-200 rounded-xl text-sm resize-none h-24 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          maxLength={200}
        />
        <p className="text-xs text-gray-400 text-right mt-1">{reviewText.length}/200</p>
      </div>

      {/* 제출 버튼 */}
      <button
        onClick={handleSubmit}
        disabled={rating === 0}
        className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        후기 등록하기
      </button>

      {/* 주의사항 */}
      <div className="mt-6 p-4 bg-gray-50 rounded-xl">
        <div className="flex items-start gap-2">
          <AlertCircle size={16} className="text-gray-400 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-500 space-y-1">
            <p>작성된 후기는 수정 및 삭제가 불가합니다.</p>
            <p>허위 후기 작성 시 서비스 이용이 제한될 수 있습니다.</p>
            <p>상대방에게 불쾌감을 줄 수 있는 내용은 자제해주세요.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
