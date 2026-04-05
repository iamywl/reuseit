"use client";

import { useState } from "react";
import {
  Camera,
  GraduationCap,
  Bell,
  Package,
  ShieldAlert,
  KeyRound,
  LogOut,
  UserX,
  ChevronRight,
} from "lucide-react";

export default function SettingsPage() {
  const [nickname, setNickname] = useState("김민수");
  const [bio, setBio] = useState("고려대 컴공 21학번입니다!");
  const [department, setDepartment] = useState("컴퓨터학과");
  const [entranceYear, setEntranceYear] = useState("2021");
  const [tradeMethod, setTradeMethod] = useState<"direct" | "delivery" | "both">("both");

  const [chatNotif, setChatNotif] = useState(true);
  const [tradeNotif, setTradeNotif] = useState(true);
  const [priceNotif, setPriceNotif] = useState(true);
  const [marketingNotif, setMarketingNotif] = useState(false);

  const Toggle = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${
        checked ? "bg-primary" : "bg-gray-300"
      }`}
    >
      <div
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">설정</h1>

      {/* 프로필 설정 */}
      <section className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-5">프로필 설정</h2>

        <div className="flex items-center gap-5 mb-6">
          <div className="relative">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-2xl">
              김
            </div>
            <button className="absolute bottom-0 right-0 w-7 h-7 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50">
              <Camera size={14} className="text-gray-500" />
            </button>
          </div>
          <div>
            <p className="font-medium text-gray-900">프로필 사진</p>
            <p className="text-xs text-gray-500 mt-1">JPG, PNG (최대 5MB)</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">닉네임</label>
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">한줄 소개</label>
            <input
              type="text"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              maxLength={50}
            />
          </div>
        </div>
      </section>

      {/* 학교 정보 */}
      <section className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <GraduationCap size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">학교 정보</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">대학교</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value="고려대학교"
                disabled
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-gray-50 text-gray-500"
              />
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                인증완료
              </span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">학과</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">입학연도</label>
            <input
              type="text"
              value={entranceYear}
              onChange={(e) => setEntranceYear(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </div>
      </section>

      {/* 알림 설정 */}
      <section className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">알림 설정</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">채팅 알림</p>
              <p className="text-xs text-gray-500 mt-0.5">새로운 채팅 메시지 알림</p>
            </div>
            <Toggle checked={chatNotif} onChange={() => setChatNotif(!chatNotif)} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">거래 알림</p>
              <p className="text-xs text-gray-500 mt-0.5">거래 상태 변경 알림</p>
            </div>
            <Toggle checked={tradeNotif} onChange={() => setTradeNotif(!tradeNotif)} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">가격 변동 알림</p>
              <p className="text-xs text-gray-500 mt-0.5">관심 상품 가격 변동 시 알림</p>
            </div>
            <Toggle checked={priceNotif} onChange={() => setPriceNotif(!priceNotif)} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">마케팅 알림</p>
              <p className="text-xs text-gray-500 mt-0.5">이벤트, 혜택 소식 알림</p>
            </div>
            <Toggle checked={marketingNotif} onChange={() => setMarketingNotif(!marketingNotif)} />
          </div>
        </div>
      </section>

      {/* 거래 설정 */}
      <section className="bg-white rounded-xl border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <Package size={18} className="text-gray-500" />
          <h2 className="font-semibold text-gray-900">거래 설정</h2>
        </div>

        <p className="text-sm font-medium text-gray-700 mb-3">기본 거래 방식</p>
        <div className="space-y-2">
          {[
            { value: "direct" as const, label: "직거래" },
            { value: "delivery" as const, label: "택배" },
            { value: "both" as const, label: "직거래 + 택배" },
          ].map((option) => (
            <label key={option.value} className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  tradeMethod === option.value ? "border-primary" : "border-gray-300"
                }`}
              >
                {tradeMethod === option.value && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
              </div>
              <input
                type="radio"
                name="tradeMethod"
                value={option.value}
                checked={tradeMethod === option.value}
                onChange={() => setTradeMethod(option.value)}
                className="hidden"
              />
              <span className="text-sm text-gray-700">{option.label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* 차단 관리 */}
      <section className="bg-white rounded-xl border border-gray-100 p-4 mb-6">
        <button className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <ShieldAlert size={18} className="text-gray-500" />
            <span className="font-medium text-gray-900 text-sm">차단 목록 관리</span>
          </div>
          <ChevronRight size={18} className="text-gray-400" />
        </button>
      </section>

      {/* 계정 */}
      <section className="bg-white rounded-xl border border-gray-100 overflow-hidden mb-6">
        <button className="flex items-center gap-3 w-full px-6 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
          <KeyRound size={18} className="text-gray-500" />
          <span className="text-sm text-gray-700">비밀번호 변경</span>
        </button>
        <button className="flex items-center gap-3 w-full px-6 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
          <LogOut size={18} className="text-gray-500" />
          <span className="text-sm text-gray-700">로그아웃</span>
        </button>
        <button className="flex items-center gap-3 w-full px-6 py-4 hover:bg-red-50 transition-colors">
          <UserX size={18} className="text-red-500" />
          <span className="text-sm text-red-500">회원탈퇴</span>
        </button>
      </section>

      {/* 저장 버튼 */}
      <button className="w-full py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-blue-600 transition-colors">
        변경사항 저장
      </button>
    </div>
  );
}
