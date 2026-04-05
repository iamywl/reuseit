"use client";

import { useState } from "react";
import { ArrowLeft, ShieldCheck, CreditCard, Smartphone, Check } from "lucide-react";
import Link from "next/link";

type PaymentMethod = "card" | "toss" | "kakao" | "naver" | null;

export default function PaymentPage() {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(null);
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);

  const productPrice = 15000;
  const feeRate = 0.035;
  const fee = Math.round(productPrice * feeRate);
  const totalPrice = productPrice + fee;

  const handlePayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setCompleted(true);
    }, 1500);
  };

  if (completed) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="text-green-500" size={32} />
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">결제가 완료되었습니다!</h2>
        <p className="text-gray-500 mb-2">에스크로 결제로 안전하게 보호됩니다.</p>
        <p className="text-sm text-gray-400 mb-6">상품 수령 확인 후 판매자에게 대금이 지급됩니다.</p>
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

      <h1 className="text-2xl font-bold text-gray-900 mb-6">안전결제 (에스크로)</h1>

      {/* 상품 정보 */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 mb-6">
        <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400 text-xs flex-shrink-0">
          이미지
        </div>
        <div>
          <p className="font-semibold text-gray-900">데이터베이스 시스템 개론 7판</p>
          <p className="text-primary font-bold mt-1">15,000원</p>
        </div>
      </div>

      {/* 결제 수단 선택 */}
      <div className="mb-6">
        <h3 className="font-semibold text-gray-900 mb-3">결제 수단 선택</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setSelectedMethod("card")}
            className={`p-4 rounded-xl border-2 transition-colors flex flex-col items-center gap-2 ${
              selectedMethod === "card"
                ? "border-primary bg-primary/5"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <CreditCard size={24} className={selectedMethod === "card" ? "text-primary" : "text-gray-400"} />
            <span className={`text-sm font-medium ${selectedMethod === "card" ? "text-primary" : "text-gray-600"}`}>
              신용/체크카드
            </span>
          </button>
          <button
            onClick={() => setSelectedMethod("toss")}
            className={`p-4 rounded-xl border-2 transition-colors flex flex-col items-center gap-2 ${
              selectedMethod === "toss"
                ? "border-primary bg-primary/5"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <Smartphone size={24} className={selectedMethod === "toss" ? "text-primary" : "text-gray-400"} />
            <span className={`text-sm font-medium ${selectedMethod === "toss" ? "text-primary" : "text-gray-600"}`}>
              토스페이
            </span>
          </button>
          <button
            onClick={() => setSelectedMethod("kakao")}
            className={`p-4 rounded-xl border-2 transition-colors flex flex-col items-center gap-2 ${
              selectedMethod === "kakao"
                ? "border-primary bg-primary/5"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
              selectedMethod === "kakao" ? "bg-yellow-400 text-yellow-900" : "bg-gray-200 text-gray-500"
            }`}>
              K
            </div>
            <span className={`text-sm font-medium ${selectedMethod === "kakao" ? "text-primary" : "text-gray-600"}`}>
              카카오페이
            </span>
          </button>
          <button
            onClick={() => setSelectedMethod("naver")}
            className={`p-4 rounded-xl border-2 transition-colors flex flex-col items-center gap-2 ${
              selectedMethod === "naver"
                ? "border-primary bg-primary/5"
                : "border-gray-200 bg-white hover:border-gray-300"
            }`}
          >
            <div className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold ${
              selectedMethod === "naver" ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"
            }`}>
              N
            </div>
            <span className={`text-sm font-medium ${selectedMethod === "naver" ? "text-primary" : "text-gray-600"}`}>
              네이버페이
            </span>
          </button>
        </div>
      </div>

      {/* 결제 금액 상세 */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4">결제 금액 상세</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">상품 금액</span>
            <span className="text-gray-900">{productPrice.toLocaleString()}원</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">안전결제 수수료 (3.5%)</span>
            <span className="text-gray-900">{fee.toLocaleString()}원</span>
          </div>
          <hr className="border-gray-100" />
          <div className="flex justify-between font-bold">
            <span className="text-gray-900">총 결제 금액</span>
            <span className="text-primary text-lg">{totalPrice.toLocaleString()}원</span>
          </div>
        </div>
      </div>

      {/* 에스크로 안내 */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl mb-6">
        <ShieldCheck size={20} className="text-primary mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-primary">에스크로 안전결제</p>
          <p className="text-xs text-blue-600/70 mt-1">
            상품 수령 확인 후 판매자에게 대금이 지급됩니다. 문제 발생 시 구매자 보호 정책이 적용됩니다.
          </p>
        </div>
      </div>

      {/* 이용약관 동의 */}
      <label className="flex items-center gap-3 mb-6 cursor-pointer">
        <div
          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
            agreedTerms ? "bg-primary border-primary" : "border-gray-300"
          }`}
          onClick={() => setAgreedTerms(!agreedTerms)}
        >
          {agreedTerms && <Check size={14} className="text-white" />}
        </div>
        <span className="text-sm text-gray-600">
          에스크로 결제 <span className="text-primary underline">이용약관</span>에 동의합니다
        </span>
      </label>

      {/* 결제 버튼 */}
      <button
        onClick={handlePayment}
        disabled={!selectedMethod || !agreedTerms || processing}
        className="w-full py-4 bg-primary text-white font-bold text-lg rounded-xl hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {processing ? "결제 처리 중..." : `${totalPrice.toLocaleString()}원 결제하기`}
      </button>
    </div>
  );
}
