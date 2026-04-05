"use client";

import { useState } from "react";
import {
  Users,
  Package,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Eye,
  Ban,
  CheckCircle,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    label: "총 회원수",
    value: "15,234",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "bg-primary/10 text-primary",
  },
  {
    label: "총 상품수",
    value: "8,456",
    change: "+8.2%",
    trend: "up" as const,
    icon: Package,
    color: "bg-secondary/10 text-secondary",
  },
  {
    label: "총 거래액",
    value: "₩234.5M",
    change: "+23.1%",
    trend: "up" as const,
    icon: DollarSign,
    color: "bg-accent/10 text-accent",
  },
  {
    label: "오늘 거래",
    value: "127",
    change: "-3.2%",
    trend: "down" as const,
    icon: TrendingUp,
    color: "bg-purple-100 text-purple-600",
  },
];

const recentReports = [
  { id: "1", reporter: "김민수", target: "사기꾼123", reason: "사기 의심 거래", status: "검토중", date: "2026-04-03" },
  { id: "2", reporter: "이서연", target: "도배왕", reason: "도배/스팸 게시글", status: "처리완료", date: "2026-04-03" },
  { id: "3", reporter: "박지훈", target: "광고봇", reason: "광고성 게시물", status: "검토중", date: "2026-04-02" },
  { id: "4", reporter: "최유진", target: "비매너유저", reason: "비매너 거래", status: "검토중", date: "2026-04-02" },
  { id: "5", reporter: "정하린", target: "사칭계정", reason: "계정 사칭", status: "처리완료", date: "2026-04-01" },
];

const recentUsers = [
  { id: "1", nickname: "새내기22", email: "new22@snu.ac.kr", university: "서울대학교", joinDate: "2026-04-03", status: "활성" },
  { id: "2", nickname: "공대생99", email: "eng99@korea.ac.kr", university: "고려대학교", joinDate: "2026-04-03", status: "활성" },
  { id: "3", nickname: "디자이너A", email: "dsa@yonsei.ac.kr", university: "연세대학교", joinDate: "2026-04-02", status: "이메일 미인증" },
  { id: "4", nickname: "문과맨", email: "moon@skku.ac.kr", university: "성균관대학교", joinDate: "2026-04-02", status: "활성" },
  { id: "5", nickname: "자퇴생", email: "quit@hanyang.ac.kr", university: "한양대학교", joinDate: "2026-04-01", status: "정지" },
];

const statusBadge: Record<string, string> = {
  검토중: "bg-accent/10 text-accent",
  처리완료: "bg-secondary/10 text-secondary",
  활성: "bg-secondary/10 text-secondary",
  "이메일 미인증": "bg-gray-100 text-gray-500",
  정지: "bg-danger/10 text-danger",
};

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">관리자 대시보드</h1>
          <p className="text-sm text-gray-500 mt-1">리유즈잇 서비스 현황을 한눈에 확인하세요</p>
        </div>
        <span className="text-xs text-gray-400">마지막 업데이트: 2026년 4월 3일</span>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-gray-100 p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <div className={`flex items-center gap-0.5 text-xs font-medium ${stat.trend === "up" ? "text-secondary" : "text-danger"}`}>
                  {stat.trend === "up" ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-extrabold text-gray-900 mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold text-gray-900">월별 거래량</h2>
            <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none">
              <option>2026년</option>
              <option>2025년</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-2 px-4">
            {[45, 62, 78, 55, 89, 95, 70, 82, 110, 125, 98, 140].map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-primary/20 rounded-t-md hover:bg-primary/40 transition-colors relative group"
                  style={{ height: `${(val / 140) * 100}%` }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {val}건
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">
                  {i + 1}월
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-bold text-gray-900">카테고리별 거래</h2>
            <select className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 outline-none">
              <option>이번 달</option>
              <option>지난 달</option>
            </select>
          </div>
          <div className="space-y-4">
            {[
              { name: "전공서적", value: 35, color: "bg-primary" },
              { name: "전자기기", value: 28, color: "bg-secondary" },
              { name: "기숙사용품", value: 18, color: "bg-accent" },
              { name: "가구", value: 12, color: "bg-purple-500" },
              { name: "의류", value: 7, color: "bg-pink-500" },
            ].map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="text-xs text-gray-600 w-20 text-right">{item.name}</span>
                <div className="flex-1 h-7 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${item.color} rounded-full flex items-center justify-end pr-2 transition-all duration-500`}
                    style={{ width: `${item.value}%` }}
                  >
                    <span className="text-[10px] text-white font-bold">{item.value}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Reports */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle size={18} className="text-accent" />
              최근 신고
            </h2>
            <button className="text-xs text-primary font-medium hover:underline">
              전체보기
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">신고자</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">대상</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">사유</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">상태</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">조치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3 text-gray-900 font-medium">{report.reporter}</td>
                    <td className="px-5 py-3 text-gray-600">{report.target}</td>
                    <td className="px-5 py-3 text-gray-600">{report.reason}</td>
                    <td className="px-5 py-3">
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusBadge[report.status]}`}>
                        {report.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-primary" title="상세보기">
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-secondary" title="승인">
                          <CheckCircle size={14} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-danger" title="차단">
                          <Ban size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900 flex items-center gap-2">
              <Users size={18} className="text-primary" />
              최근 가입
            </h2>
            <button className="text-xs text-primary font-medium hover:underline">
              전체보기
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">닉네임</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">대학교</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">가입일</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">상태</th>
                  <th className="text-left px-5 py-3 text-xs font-medium text-gray-500">조치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-gray-900">{user.nickname}</p>
                        <p className="text-[11px] text-gray-400">{user.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{user.university}</td>
                    <td className="px-5 py-3 text-gray-500">{user.joinDate}</td>
                    <td className="px-5 py-3">
                      <span className={`text-[11px] px-2 py-0.5 rounded-full font-medium ${statusBadge[user.status]}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-primary" title="상세보기">
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-danger" title="정지">
                          <Ban size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
