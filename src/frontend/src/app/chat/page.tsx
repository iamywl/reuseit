"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { Search, Send } from "lucide-react";
import { io, type Socket } from "socket.io-client";
import { useAuth } from "@/contexts/AuthContext";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:4001";

interface ChatRoom {
  id: string;
  otherUser: string;
  university: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  productTitle: string;
  productPrice: number;
  avatar: string;
}

interface Message {
  id: string;
  content: string;
  senderId: string;
  chatRoomId: string;
  createdAt: string;
}

export default function ChatPage() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([]);
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize socket connection
  useEffect(() => {
    if (!user) return;

    const socket = io(`${SOCKET_URL}/chat`, {
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      console.log("Chat socket connected");
    });

    socket.on("message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });

    socket.on("typing", (data: { userId: string }) => {
      // Could show typing indicator
    });

    socket.on("disconnect", () => {
      console.log("Chat socket disconnected");
    });

    socketRef.current = socket;

    return () => {
      socket.disconnect();
    };
  }, [user]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Join room when selected
  useEffect(() => {
    if (!selectedRoom || !user || !socketRef.current) return;

    socketRef.current.emit("join", {
      userId: user.id,
      roomId: selectedRoom,
    });

    socketRef.current.emit("read", {
      userId: user.id,
      roomId: selectedRoom,
    });

    // Reset messages for new room (would ideally fetch history from API)
    setMessages([]);

    return () => {
      if (socketRef.current) {
        socketRef.current.emit("leave", { roomId: selectedRoom });
      }
    };
  }, [selectedRoom, user]);

  // Handle URL params for direct chat from product page
  useEffect(() => {
    const productId = searchParams.get("productId");
    const sellerId = searchParams.get("sellerId");
    if (productId && sellerId && user) {
      // For now, create a temporary room ID based on product and users
      const roomId = `${productId}-${user.id}-${sellerId}`;
      setSelectedRoom(roomId);
    }
  }, [searchParams, user]);

  const handleSend = useCallback(() => {
    if (!messageInput.trim() || !selectedRoom || !user || !socketRef.current)
      return;

    socketRef.current.emit("message", {
      roomId: selectedRoom,
      senderId: user.id,
      content: messageInput.trim(),
    });

    setMessageInput("");
  }, [messageInput, selectedRoom, user]);

  const filteredRooms = chatRooms.filter(
    (room) =>
      room.otherUser.includes(searchQuery) ||
      room.productTitle.includes(searchQuery),
  );

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">
          채팅을 이용하려면 로그인이 필요합니다.
        </p>
        <a
          href="/auth/login"
          className="text-primary-600 hover:underline font-medium"
        >
          로그인하기
        </a>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">채팅</h1>
      <div className="flex h-[600px] border border-gray-200 rounded-xl overflow-hidden bg-white">
        {/* Chat List */}
        <div className="w-full md:w-96 border-r border-gray-200 flex flex-col">
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="대화 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredRooms.length > 0 ? (
              filteredRooms.map((room) => (
                <button
                  key={room.id}
                  onClick={() => setSelectedRoom(room.id)}
                  className={`w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors text-left ${
                    selectedRoom === room.id ? "bg-green-50" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm shrink-0">
                    {room.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-sm">
                        {room.otherUser}
                      </span>
                      <span className="text-xs text-gray-400">
                        {room.lastMessageTime}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-1 truncate">
                      {room.productTitle} -{" "}
                      {room.productPrice.toLocaleString()}원
                    </p>
                    <div className="flex justify-between items-center">
                      <p className="text-sm text-gray-600 truncate">
                        {room.lastMessage}
                      </p>
                      {room.unreadCount > 0 && (
                        <span className="ml-2 w-5 h-5 bg-primary-500 text-white text-xs rounded-full flex items-center justify-center shrink-0">
                          {room.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))
            ) : (
              <div className="p-8 text-center text-gray-400 text-sm">
                {chatRooms.length === 0
                  ? "아직 대화가 없습니다. 상품 페이지에서 채팅을 시작해보세요."
                  : "검색 결과가 없습니다."}
              </div>
            )}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="hidden md:flex flex-1 flex-col">
          {selectedRoom ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-sm">
                  {filteredRooms.find((r) => r.id === selectedRoom)?.avatar ||
                    "?"}
                </div>
                <div>
                  <div className="font-semibold">
                    {filteredRooms.find((r) => r.id === selectedRoom)
                      ?.otherUser || "대화 상대"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {filteredRooms.find((r) => r.id === selectedRoom)
                      ?.university || ""}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 && (
                  <div className="text-center text-gray-400 text-sm py-10">
                    메시지를 입력하여 대화를 시작하세요.
                  </div>
                )}
                {messages.map((msg) => {
                  const isMine = msg.senderId === user.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-2xl text-sm ${
                          isMine
                            ? "bg-primary-500 text-white rounded-br-md"
                            : "bg-gray-100 text-gray-800 rounded-bl-md"
                        }`}
                      >
                        <p>{msg.content}</p>
                        <p
                          className={`text-xs mt-1 ${
                            isMine ? "text-green-100" : "text-gray-400"
                          }`}
                        >
                          {new Date(msg.createdAt).toLocaleTimeString("ko-KR", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder="메시지를 입력하세요..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <button
                    onClick={handleSend}
                    disabled={!messageInput.trim()}
                    className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              대화를 선택해주세요
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
