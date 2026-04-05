"use client";

import { CheckCircle, GraduationCap, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function VerifyPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20">
      <div className="text-center">
        {/* 체크 아이콘 */}
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={56} className="text-green-500" />
        </div>

        {/* 타이틀 */}
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          이메일 인증이 완료되었습니다!
        </h1>

        {/* 인증 정보 */}
        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Mail size={18} className="text-gray-400" />
            <span className="text-sm">student@korea.ac.kr로 인증되었습니다</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <GraduationCap size={18} className="text-gray-400" />
            <span className="text-sm">고려대학교 재학생으로 등록되었습니다</span>
          </div>
        </div>

        {/* 인증 뱃지 */}
        <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-50 border border-green-200 rounded-full mb-10">
          <div className="w-3 h-3 bg-green-500 rounded-full" />
          <span className="text-sm font-semibold text-green-700">대학교 인증 완료</span>
        </div>

        {/* 안내 카드 */}
        <div className="bg-white rounded-xl border border-gray-100 p-6 mb-8 text-left">
          <h3 className="font-semibold text-gray-900 mb-3">인증 완료 후 이용 가능한 기능</h3>
          <ul className="space-y-2.5">
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
              같은 학교 학생들과 안전한 직거래
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
              에스크로 안전결제 이용
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
              캠퍼스 커뮤니티 및 무료나눔 참여
            </li>
            <li className="flex items-center gap-2 text-sm text-gray-600">
              <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
              ISBN 교재 검색 및 AI 가격 추천
            </li>
          </ul>
        </div>

        {/* 시작하기 버튼 */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors"
        >
          시작하기
          <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}
