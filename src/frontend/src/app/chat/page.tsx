"use client";

import { useState, useEffect, useRef } from "react";
import { Send, ImagePlus, MoreVertical, ArrowLeft, Package } from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import ChatRoomComponent from "@/components/ChatRoom";
import type { ChatRoom, Message, User, Product } from "@/types";

const currentUser: User = {
  id: "me",
  email: "me@korea.ac.kr",
  nickname: "나",
  university: "고려대학교",
  department: "컴퓨터학과",
  entranceYear: 2021,
  mannerTemp: 38.5,
  createdAt: "2025-01-01T00:00:00Z",
  updatedAt: "2025-01-01T00:00:00Z",
};

const otherUsers: User[] = [
  {
    id: "u1", email: "kim@snu.ac.kr", nickname: "김민수", university: "서울대학교",
    department: "경영학과", entranceYear: 2020, mannerTemp: 42.5,
    createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "u2", email: "lee@yonsei.ac.kr", nickname: "이서연", university: "연세대학교",
    department: "전자공학과", entranceYear: 2022, mannerTemp: 45.0,
    createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "u3", email: "park@ku.ac.kr", nickname: "박지훈", university: "고려대학교",
    department: "수학과", entranceYear: 2021, mannerTemp: 36.5,
    createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
];

const mockProducts: Product[] = [
  {
    id: "p1", title: "데이터베이스 시스템 개론 7판", description: "", price: 15000,
    images: [], category: { id: "1", name: "전공서적" }, condition: "거의새것",
    tradeType: "직거래", status: "판매중", seller: currentUser, university: "고려대학교",
    wishCount: 12, viewCount: 89, createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "p2", title: "맥북 에어 M2 실버", description: "", price: 980000,
    images: [], category: { id: "2", name: "전자기기" }, condition: "사용감적음",
    tradeType: "직거래", status: "판매중", seller: otherUsers[1], university: "연세대학교",
    wishCount: 45, viewCount: 312, createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
  {
    id: "p3", title: "이케아 책상 (흰색)", description: "", price: 35000,
    images: [], category: { id: "3", name: "가구" }, condition: "사용감있음",
    tradeType: "직거래", status: "예약중", seller: otherUsers[2], university: "고려대학교",
    wishCount: 8, viewCount: 56, createdAt: "2025-01-01T00:00:00Z", updatedAt: "2025-01-01T00:00:00Z",
  },
];

const mockRooms: ChatRoom[] = [
  {
    id: "r1", product: mockProducts[0], buyer: otherUsers[0], seller: currentUser,
    lastMessage: {
      id: "m1", chatRoomId: "r1", senderId: "u1", content: "안녕하세요! 책 아직 판매 중이신가요?",
      type: "text", isRead: false, createdAt: new Date(Date.now() - 300000).toISOString(),
    },
    unreadCount: 2, createdAt: "2025-01-01T00:00:00Z", updatedAt: new Date(Date.now() - 300000).toISOString(),
  },
  {
    id: "r2", product: mockProducts[1], buyer: currentUser, seller: otherUsers[1],
    lastMessage: {
      id: "m2", chatRoomId: "r2", senderId: "me", content: "네, 내일 학교 앞에서 가능합니다!",
      type: "text", isRead: true, createdAt: new Date(Date.now() - 3600000).toISOString(),
    },
    unreadCount: 0, createdAt: "2025-01-01T00:00:00Z", updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "r3", product: mockProducts[2], buyer: currentUser, seller: otherUsers[2],
    lastMessage: {
      id: "m3", chatRoomId: "r3", senderId: "u3", content: "직거래 가능 시간대가 어떻게 되세요?",
      type: "text", isRead: false, createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    unreadCount: 1, createdAt: "2025-01-01T00:00:00Z", updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const mockMessages: Record<string, Message[]> = {
  r1: [
    { id: "m1-1", chatRoomId: "r1", senderId: "u1", content: "안녕하세요!", type: "text", isRead: true, createdAt: new Date(Date.now() - 600000).toISOString() },
    { id: "m1-2", chatRoomId: "r1", senderId: "me", content: "안녕하세요! 네, 판매 중입니다 :)", type: "text", isRead: true, createdAt: new Date(Date.now() - 580000).toISOString() },
    { id: "m1-3", chatRoomId: "r1", senderId: "u1", content: "혹시 직거래 가능하신가요? 고대 정문 쪽이면 좋겠어요", type: "text", isRead: true, createdAt: new Date(Date.now() - 560000).toISOString() },
    { id: "m1-4", chatRoomId: "r1", senderId: "me", content: "네! 고대 정문 앞 스타벅스에서 거래 가능합니다", type: "text", isRead: true, createdAt: new Date(Date.now() - 540000).toISOString() },
    { id: "m1-5", chatRoomId: "r1", senderId: "u1", content: "안녕하세요! 책 아직 판매 중이신가요?", type: "text", isRead: false, createdAt: new Date(Date.now() - 300000).toISOString() },
  ],
  r2: [
    { id: "m2-0", chatRoomId: "r2", senderId: "system", content: "채팅이 시작되었습니다.", type: "system", isRead: true, createdAt: new Date(Date.now() - 7200000).toISOString() },
    { id: "m2-1", chatRoomId: "r2", senderId: "me", content: "안녕하세요! 맥북 아직 판매하시나요?", type: "text", isRead: true, createdAt: new Date(Date.now() - 7200000).toISOString() },
    { id: "m2-2", chatRoomId: "r2", senderId: "u2", content: "네! 아직 판매 중이에요. 연대 앞에서 직거래 가능합니다", type: "text", isRead: true, createdAt: new Date(Date.now() - 5400000).toISOString() },
    { id: "m2-3", chatRoomId: "r2", senderId: "me", content: "네, 내일 학교 앞에서 가능합니다!", type: "text", isRead: true, createdAt: new Date(Date.now() - 3600000).toISOString() },
  ],
  r3: [
    { id: "m3-1", chatRoomId: "r3", senderId: "me", content: "책상 아직 판매하시나요?", type: "text", isRead: true, createdAt: new Date(Date.now() - 172800000).toISOString() },
    { id: "m3-2", chatRoomId: "r3", senderId: "u3", content: "네, 아직 있어요!", type: "text", isRead: true, createdAt: new Date(Date.now() - 172000000).toISOString() },
    { id: "m3-3", chatRoomId: "r3", senderId: "u3", content: "직거래 가능 시간대가 어떻게 되세요?", type: "text", isRead: false, createdAt: new Date(Date.now() - 86400000).toISOString() },
  ],
};

export default function ChatPage() {
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState<Record<string, Message[]>>(mockMessages);
  const inputRef = useRef<HTMLInputElement>(null);

  const getOtherUser = (room: ChatRoom) =>
    room.buyer.id === currentUser.id ? room.seller : room.buyer;

  const handleSend = () => {
    if (!messageInput.trim() || !selectedRoom) return;

    const newMessage: Message = {
      id: `new-${Date.now()}`,
      chatRoomId: selectedRoom,
      senderId: currentUser.id,
      content: messageInput.trim(),
      type: "text",
      isRead: false,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedRoom]: [...(prev[selectedRoom] || []), newMessage],
    }));
    setMessageInput("");
    inputRef.current?.focus();
  };

  const selectedRoomData = mockRooms.find((r) => r.id === selectedRoom);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ height: "calc(100vh - 200px)" }}>
        <div className="flex h-full">
          {/* Chat Room List */}
          <div
            className={`w-full md:w-96 border-r border-gray-100 flex flex-col ${
              selectedRoom ? "hidden md:flex" : "flex"
            }`}
          >
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">채팅</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
              {mockRooms.map((room) => {
                const other = getOtherUser(room);
                return (
                  <button
                    key={room.id}
                    onClick={() => setSelectedRoom(room.id)}
                    className={`w-full flex items-start gap-3 p-4 hover:bg-gray-50 transition-colors text-left ${
                      selectedRoom === room.id ? "bg-primary/5" : ""
                    }`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                      {other.nickname.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-gray-900">
                            {other.nickname}
                          </span>
                          <span className="text-[10px] text-gray-400 px-1.5 py-0.5 bg-gray-100 rounded">
                            {other.university}
                          </span>
                        </div>
                        <span className="text-[10px] text-gray-400 flex-shrink-0">
                          {formatDistanceToNow(new Date(room.updatedAt), {
                            addSuffix: true,
                            locale: ko,
                          })}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500 truncate pr-2">
                          {room.lastMessage?.content}
                        </p>
                        {room.unreadCount > 0 && (
                          <span className="flex-shrink-0 w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                            {room.unreadCount}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 truncate">
                        {room.product.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat Messages */}
          <div
            className={`flex-1 flex flex-col ${
              selectedRoom ? "flex" : "hidden md:flex"
            }`}
          >
            {selectedRoom && selectedRoomData ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                  <button
                    onClick={() => setSelectedRoom(null)}
                    className="md:hidden p-1"
                  >
                    <ArrowLeft size={20} />
                  </button>
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold flex-shrink-0">
                    {getOtherUser(selectedRoomData).nickname.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm text-gray-900">
                      {getOtherUser(selectedRoomData).nickname}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getOtherUser(selectedRoomData).university}
                    </p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-gray-100">
                    <MoreVertical size={18} className="text-gray-400" />
                  </button>
                </div>

                {/* Product Info Bar */}
                <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center text-gray-400 flex-shrink-0">
                    <Package size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {selectedRoomData.product.title}
                    </p>
                    <p className="text-sm font-bold text-primary">
                      {selectedRoomData.product.price.toLocaleString("ko-KR")}원
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      selectedRoomData.product.status === "판매중"
                        ? "bg-secondary/10 text-secondary"
                        : selectedRoomData.product.status === "예약중"
                        ? "bg-accent/10 text-accent"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {selectedRoomData.product.status}
                  </span>
                </div>

                {/* Messages */}
                <ChatRoomComponent
                  messages={messages[selectedRoom] || []}
                  currentUserId={currentUser.id}
                />

                {/* Message Input */}
                <div className="p-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <button className="p-2.5 rounded-lg text-gray-400 hover:bg-gray-100 transition-colors">
                      <ImagePlus size={20} />
                    </button>
                    <input
                      ref={inputRef}
                      type="text"
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSend()}
                      placeholder="메시지를 입력하세요..."
                      className="flex-1 px-4 py-2.5 bg-gray-100 rounded-full text-sm outline-none focus:bg-white focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!messageInput.trim()}
                      className="p-2.5 bg-primary text-white rounded-full disabled:opacity-30 hover:bg-blue-600 transition-colors"
                    >
                      <Send size={18} />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send size={32} className="text-gray-300" />
                  </div>
                  <p className="text-sm font-medium">채팅방을 선택해주세요</p>
                  <p className="text-xs mt-1">왼쪽 목록에서 대화를 선택하세요</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
