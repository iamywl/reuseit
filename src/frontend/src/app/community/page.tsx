"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Gift,
  Search,
  Plus,
  MessageCircle,
  Eye,
  Clock,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";

const tabs = [
  { id: "free", label: "무료나눔", icon: Gift },
  { id: "wanted", label: "구합니다", icon: Search },
];

const universities = ["전체", "고려대학교", "서울대학교", "연세대학교", "���균관대학교", "한양대학교"];

const mockPosts = {
  free: [
    {
      id: "1",
      title: "전공서적 5권 무료나눔합니다 (컴퓨터공학 관련)",
      content: "졸업 정리 중이라 전공서적 무료로 나눔합니다. 관심 있으신 분은 연락 주세요!",
      author: "김민수",
      university: "고려대학교",
      comments: 8,
      views: 156,
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: "2",
      title: "기숙사 퇴사 정리 - 수납박스, 옷걸이 등",
      content: "기숙사 퇴사합니다. 수납박스 3개, 옷걸이 10개, 슬리퍼 등 가져가실 분!",
      author: "이서연",
      university: "서울대학교",
      comments: 12,
      views: 234,
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: "3",
      title: "에어프라이어 나눔 (정상 작동)",
      content: "자취방 정리 중입니다. 3년 사용한 에어프라이어인데 아직 잘 작동합니다.",
      author: "박지훈",
      university: "연세대학교",
      comments: 20,
      views: 412,
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
    },
    {
      id: "4",
      title: "자전거 무료나눔 (수리 필요)",
      content: "앞바퀴 펑크난 자전거입니다. 수리하시면 탈 수 있어요. 학교 앞에서 직접 가져가셔야 합니다.",
      author: "최유진",
      university: "성균관대학교",
      comments: 5,
      views: 89,
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
    },
  ],
  wanted: [
    {
      id: "5",
      title: "운영체제론 교재 구합니다 (공룡책 10판)",
      content: "운영체제 수업 듣는데 교재가 필요합니다. 깨끗한 상태면 좋겠습니다. 합리적인 가격에 구매 희망합니다.",
      author: "정하린",
      university: "한양대학교",
      comments: 3,
      views: 67,
      createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    },
    {
      id: "6",
      title: "기숙사용 소형 책상 구합니다",
      content: "기숙사 입실하는데 책상이 필요합니다. 50cm x 100cm 정도 크기면 좋겠습니다.",
      author: "윤서준",
      university: "고려대���교",
      comments: 7,
      views: 112,
      createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    },
    {
      id: "7",
      title: "중고 아이패드 구합니다 (에어 5세대 이상)",
      content: "필기용으로 사용할 아이패드를 구합니다. 에어 5세대 이상이면 좋겠습니다. 펜슬 포함이면 더 좋습니다.",
      author: "한지우",
      university: "서울��학교",
      comments: 11,
      views: 198,
      createdAt: new Date(Date.now() - 3600000 * 16).toISOString(),
    },
  ],
};

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState("free");
  const [selectedUniversity, setSelectedUniversity] = useState("전체");

  const posts = mockPosts[activeTab as keyof typeof mockPosts] || [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-900">커뮤니티</h1>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-blue-600 transition-colors">
          <Plus size={18} />
          글쓰기
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* University Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
        {universities.map((uni) => (
          <button
            key={uni}
            onClick={() => setSelectedUniversity(uni)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-colors ${
              selectedUniversity === uni
                ? "bg-primary text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            {uni === "전체" ? uni : `🎓 ${uni}`}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <span className="text-sm font-medium text-gray-900">
                  {post.author}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                    <GraduationCap size={10} /> {post.university}
                  </span>
                  <span className="text-[11px] text-gray-300">|</span>
                  <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                    <Clock size={10} />
                    {formatDistanceToNow(new Date(post.createdAt), {
                      addSuffix: true,
                      locale: ko,
                    })}
                  </span>
                </div>
              </div>
            </div>

            <h2 className="text-base font-semibold text-gray-900 mb-2">
              {post.title}
            </h2>
            <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1">
                <MessageCircle size={13} /> {post.comments}
              </span>
              <span className="flex items-center gap-1">
                <Eye size={13} /> {post.views}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
