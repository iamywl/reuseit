"use client";

import { useState } from "react";
import { ArrowLeft, AlertTriangle, ImagePlus, X, Clock } from "lucide-react";
import Link from "next/link";

const reportTypes = [
  { value: "scam", label: "사기 의심" },
  { value: "fake", label: "허위 매물" },
  { value: "manner", label: "비매너" },
  { value: "hate", label: "욕설/혐오" },
  { value: "etc", label: "기타" },
];

export default function ReportPage() {
  const [selectedType, setSelectedType] = useState("");
  const [reason, setReason] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const addImage = () => {
    if (images.length < 5) {
      setImages((prev) => [...prev, `image_${prev.length + 1}`]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="text-orange-500" size={32} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">신고가 접수되었습니다</h2>
        <p className="text-gray-500 mb-6">접수된 신고는 24시간 내 처리됩니다.</p>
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
      <Link href="/" className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft size={18} />
        <span className="text-sm">뒤로가기</span>
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">신고하기</h1>

      {/* 신고 대상 정보 */}
      <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl mb-6">
        <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs flex-shrink-0">
          이미지
        </div>
        <div>
          <p className="font-medium text-gray-900 text-sm">데이터베이스 시스템 개론 7판</p>
          <p className="text-xs text-gray-500 mt-0.5">판매자: 김민수 | 고려대학교</p>
        </div>
      </div>

      {/* 신고 유형 */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">신고 유형</h3>
        <div className="space-y-2">
          {reportTypes.map((type) => (
            <label
              key={type.value}
              className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-colors ${
                selectedType === type.value
                  ? "border-primary bg-primary/5"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedType === type.value ? "border-primary" : "border-gray-300"
                }`}
              >
                {selectedType === type.value && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
              </div>
              <input
                type="radio"
                name="reportType"
                value={type.value}
                checked={selectedType === type.value}
                onChange={() => setSelectedType(type.value)}
                className="hidden"
              />
              <span className="text-sm text-gray-700">{type.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* 신고 사유 */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">신고 사유</h3>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="신고 사유를 자세히 작성해주세요 (최소 20자)"
          className="w-full p-4 border border-gray-200 rounded-xl text-sm resize-none h-32 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <p className={`text-xs mt-1 text-right ${reason.length < 20 ? "text-gray-400" : "text-green-500"}`}>
          {reason.length}/500 {reason.length < 20 && "(최소 20자)"}
        </p>
      </div>

      {/* 증거 첨부 */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">증거 첨부 (선택)</h3>
        <div className="flex flex-wrap gap-3">
          {images.map((_, index) => (
            <div key={index} className="relative w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              <span className="text-xs text-gray-400">사진 {index + 1}</span>
              <button
                onClick={() => removeImage(index)}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gray-600 rounded-full flex items-center justify-center"
              >
                <X size={12} className="text-white" />
              </button>
            </div>
          ))}
          {images.length < 5 && (
            <button
              onClick={addImage}
              className="w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-1 hover:border-primary hover:text-primary transition-colors text-gray-400"
            >
              <ImagePlus size={20} />
              <span className="text-[10px]">{images.length}/5</span>
            </button>
          )}
        </div>
      </div>

      {/* 안내 */}
      <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-xl mb-6">
        <Clock size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-orange-700">접수된 신고는 24시간 내 처리됩니다</p>
          <p className="text-xs text-orange-600/70 mt-1">
            허위 신고 시 서비스 이용이 제한될 수 있습니다.
          </p>
        </div>
      </div>

      {/* 제출 버튼 */}
      <button
        onClick={() => setSubmitted(true)}
        disabled={!selectedType || reason.length < 20}
        className="w-full py-3.5 bg-danger text-white font-semibold rounded-xl hover:bg-red-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        신고 접수하기
      </button>
    </div>
  );
}
