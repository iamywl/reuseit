"use client";

import { useState } from "react";
import { MessageCircle, ShieldCheck, Tag, Info, Check } from "lucide-react";

interface Notification {
  id: string;
  type: "chat" | "trade" | "price" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "chat",
    title: "김민수님이 메시지를 보냈습니다",
    description: "\"데이터베이스 교재 아직 판매 중인가요?\"",
    time: "5분 전",
    read: false,
  },
  {
    id: "2",
    type: "trade",
    title: "에스크로 결제가 완료되었습니다",
    description: "맥북 에어 M2 - 구매자 이서연님",
    time: "15분 전",
    read: false,
  },
  {
    id: "3",
    type: "price",
    title: "관심 상품의 가격이 인하되었습니다",
    description: "아이패드 프로 12.9: 850,000원 → 780,000원",
    time: "1시간 전",
    read: false,
  },
  {
    id: "4",
    type: "chat",
    title: "박지훈님이 메시지를 보냈습니다",
    description: "\"직거래 장소 학생회관 괜찮으실까요?\"",
    time: "2시간 전",
    read: false,
  },
  {
    id: "5",
    type: "system",
    title: "이메일 인증이 완료되었습니다",
    description: "고려대학교 재학생으로 등록되었습니다",
    time: "어제",
    read: true,
  },
  {
    id: "6",
    type: "trade",
    title: "거래가 완료되었습니다",
    description: "이케아 미카엘 책상 - 후기를 작성해주세요",
    time: "어제",
    read: true,
  },
  {
    id: "7",
    type: "price",
    title: "찜한 상품이 예약 중으로 변경되었습니다",
    description: "야마하 어쿠스틱 기타 FG800",
    time: "2일 전",
    read: true,
  },
  {
    id: "8",
    type: "system",
    title: "서비스 공지사항",
    description: "안전거래 수수료 정책이 업데이트되었습니다",
    time: "3일 전",
    read: true,
  },
];

const iconMap = {
  chat: { icon: MessageCircle, color: "text-blue-500", bg: "bg-blue-100" },
  trade: { icon: ShieldCheck, color: "text-green-500", bg: "bg-green-100" },
  price: { icon: Tag, color: "text-orange-500", bg: "bg-orange-100" },
  system: { icon: Info, color: "text-gray-500", bg: "bg-gray-100" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* 상단 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-gray-900">알림</h1>
          {unreadCount > 0 && (
            <span className="px-2.5 py-0.5 bg-primary text-white text-xs font-bold rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <button
          onClick={markAllRead}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors"
        >
          <Check size={16} />
          모두 읽음
        </button>
      </div>

      {/* 알림 목록 */}
      <div className="space-y-2">
        {notifications.map((notification) => {
          const { icon: Icon, color, bg } = iconMap[notification.type];
          return (
            <div
              key={notification.id}
              className={`flex items-start gap-4 p-4 rounded-xl transition-colors cursor-pointer ${
                notification.read
                  ? "bg-white hover:bg-gray-50"
                  : "bg-blue-50/50 hover:bg-blue-50"
              }`}
            >
              <div className={`w-10 h-10 rounded-full ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon size={18} className={color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm ${notification.read ? "text-gray-700" : "font-semibold text-gray-900"}`}>
                    {notification.title}
                  </p>
                  {!notification.read && (
                    <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-1 truncate">{notification.description}</p>
                <p className="text-xs text-gray-400 mt-1.5">{notification.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
