"use client";

import { useEffect, useRef } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import type { Message } from "@/types";

interface ChatRoomProps {
  messages: Message[];
  currentUserId: string;
}

export default function ChatRoom({ messages, currentUserId }: ChatRoomProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatTime = (dateStr: string) => {
    return format(new Date(dateStr), "a h:mm", { locale: ko });
  };

  const formatDateSeparator = (dateStr: string) => {
    return format(new Date(dateStr), "yyyy년 M월 d일 EEEE", { locale: ko });
  };

  let lastDate = "";

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {messages.map((msg) => {
        const msgDate = format(new Date(msg.createdAt), "yyyy-MM-dd");
        let showDateSeparator = false;
        if (msgDate !== lastDate) {
          showDateSeparator = true;
          lastDate = msgDate;
        }

        if (msg.type === "system") {
          return (
            <div key={msg.id}>
              {showDateSeparator && (
                <div className="flex items-center justify-center my-4">
                  <div className="px-4 py-1.5 bg-gray-100 rounded-full text-xs text-gray-500">
                    {formatDateSeparator(msg.createdAt)}
                  </div>
                </div>
              )}
              <div className="flex justify-center">
                <div className="px-4 py-2 bg-gray-100 rounded-full text-xs text-gray-500">
                  {msg.content}
                </div>
              </div>
            </div>
          );
        }

        const isMine = msg.senderId === currentUserId;

        return (
          <div key={msg.id}>
            {showDateSeparator && (
              <div className="flex items-center justify-center my-4">
                <div className="px-4 py-1.5 bg-gray-100 rounded-full text-xs text-gray-500">
                  {formatDateSeparator(msg.createdAt)}
                </div>
              </div>
            )}
            <div
              className={`flex ${isMine ? "justify-end" : "justify-start"} items-end gap-1.5`}
            >
              {isMine && (
                <div className="flex flex-col items-end gap-0.5">
                  {!msg.isRead && (
                    <span className="text-[10px] text-primary font-medium">1</span>
                  )}
                  <span className="text-[10px] text-gray-400">
                    {formatTime(msg.createdAt)}
                  </span>
                </div>
              )}
              <div
                className={`max-w-[70%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                  isMine
                    ? "bg-primary text-white rounded-br-md"
                    : "bg-gray-100 text-gray-900 rounded-bl-md"
                }`}
              >
                {msg.content}
              </div>
              {!isMine && (
                <div className="flex flex-col items-start gap-0.5">
                  {!msg.isRead && (
                    <span className="text-[10px] text-primary font-medium">1</span>
                  )}
                  <span className="text-[10px] text-gray-400">
                    {formatTime(msg.createdAt)}
                  </span>
                </div>
              )}
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
