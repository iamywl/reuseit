"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Clock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Package,
  Loader2,
  MapPin,
  Calendar,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import {
  type Transaction,
  escrowPayment,
  scheduleMeeting,
  completeTransaction,
  cancelTransaction,
} from "@/lib/api";

type Tab = "purchase" | "sale";

const statusLabels: Record<string, string> = {
  pending: "대기중",
  escrow_held: "결제완료",
  meeting_scheduled: "거래중",
  completed: "거래완료",
  cancelled: "취소",
  disputed: "분쟁중",
};

const statusConfig: Record<
  string,
  { color: string; icon: typeof CheckCircle2 }
> = {
  pending: { color: "bg-gray-100 text-gray-700", icon: Clock },
  escrow_held: { color: "bg-blue-100 text-blue-700", icon: ShieldCheck },
  meeting_scheduled: { color: "bg-amber-100 text-amber-700", icon: Clock },
  completed: { color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  cancelled: { color: "bg-red-100 text-red-700", icon: XCircle },
  disputed: { color: "bg-red-100 text-red-700", icon: XCircle },
};

const escrowSteps = ["결제", "거래 약속", "상품 확인", "정산 완료"];

function getEscrowStep(status: string): number {
  switch (status) {
    case "escrow_held":
      return 1;
    case "meeting_scheduled":
      return 2;
    case "completed":
      return 4;
    default:
      return 0;
  }
}

export default function TransactionsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("purchase");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    setError("");
    try {
      const BASE_URL =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001/api/v1";
      const token = localStorage.getItem("access_token");
      const res = await fetch(
        `${BASE_URL}/transactions?role=${tab === "purchase" ? "buyer" : "seller"}`,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      );
      if (res.ok) {
        const data = await res.json();
        setTransactions(Array.isArray(data) ? data : []);
      } else {
        setTransactions([]);
      }
    } catch {
      setTransactions([]);
    } finally {
      setIsLoading(false);
    }
  }, [user, tab]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleEscrow = async (id: string) => {
    setActionLoading(id);
    try {
      await escrowPayment(id);
      fetchTransactions();
    } catch {
      /* ignore */
    }
    setActionLoading(null);
  };

  const handleSchedule = async (id: string) => {
    const location = prompt("거래 장소를 입력하세요:");
    const time = prompt("거래 시간을 입력하세요 (YYYY-MM-DD HH:mm):");
    if (!location || !time) return;
    setActionLoading(id);
    try {
      await scheduleMeeting(id, {
        meetingLocation: location,
        meetingTime: new Date(time).toISOString(),
      });
      fetchTransactions();
    } catch {
      /* ignore */
    }
    setActionLoading(null);
  };

  const handleComplete = async (id: string) => {
    if (!confirm("거래를 완료 처리하시겠습니까?")) return;
    setActionLoading(id);
    try {
      await completeTransaction(id);
      fetchTransactions();
    } catch {
      /* ignore */
    }
    setActionLoading(null);
  };

  const handleCancel = async (id: string) => {
    if (!confirm("거래를 취소하시겠습니까?")) return;
    setActionLoading(id);
    try {
      await cancelTransaction(id);
      fetchTransactions();
    } catch {
      /* ignore */
    }
    setActionLoading(null);
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">
          거래내역을 확인하려면 로그인이 필요합니다.
        </p>
        <Link
          href="/auth/login"
          className="text-primary-600 hover:underline font-medium"
        >
          로그인하기
        </Link>
      </div>
    );
  }

  const counterpartyLabel = tab === "purchase" ? "판매자" : "구매자";

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">거래내역</h1>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setTab("purchase")}
          className={`flex-1 py-4 text-center font-semibold transition-colors ${
            tab === "purchase"
              ? "text-primary-600 border-b-2 border-primary-500"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          구매내역
        </button>
        <button
          onClick={() => setTab("sale")}
          className={`flex-1 py-4 text-center font-semibold transition-colors ${
            tab === "sale"
              ? "text-primary-600 border-b-2 border-primary-500"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          판매내역
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
        </div>
      ) : transactions.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">거래내역이 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map((tx) => {
            const config = statusConfig[tx.status] || statusConfig.pending;
            const StatusIcon = config.icon;
            const escrowStep = getEscrowStep(tx.status);
            const label = statusLabels[tx.status] || tx.status;
            const counterparty =
              tab === "purchase" ? tx.seller : tx.buyer;

            return (
              <div
                key={tx.id}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow"
              >
                {/* Top Row */}
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                    <Package className="w-8 h-8 text-gray-300" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <Link
                        href={`/products/${tx.productId}`}
                        className="font-bold text-lg text-gray-900 hover:text-primary-600 truncate"
                      >
                        {tx.product?.title || "상품"}
                      </Link>
                      <span
                        className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium shrink-0 ml-3 ${config.color}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        {label}
                      </span>
                    </div>
                    <div className="text-xl font-bold text-primary-600 mb-1">
                      {tx.amount.toLocaleString()}원
                    </div>
                    {counterparty && (
                      <div className="text-sm text-gray-500">
                        {counterpartyLabel}: {counterparty.name} (
                        {counterparty.university})
                      </div>
                    )}
                    <div className="text-sm text-gray-400">
                      {new Date(tx.createdAt).toLocaleDateString("ko-KR")}
                    </div>
                    {tx.meetingLocation && (
                      <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {tx.meetingLocation}
                      </div>
                    )}
                    {tx.meetingTime && (
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(tx.meetingTime).toLocaleString("ko-KR")}
                      </div>
                    )}
                  </div>
                </div>

                {/* Escrow Status */}
                {tx.status !== "cancelled" && (
                  <div className="bg-gray-50 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <ShieldCheck className="w-4 h-4 text-primary-500" />
                      <span className="text-sm font-semibold text-gray-700">
                        안전결제 진행현황
                      </span>
                    </div>
                    <div className="flex items-center">
                      {escrowSteps.map((step, idx) => (
                        <div key={step} className="flex items-center flex-1">
                          <div className="flex flex-col items-center flex-1">
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold mb-1 ${
                                idx < escrowStep
                                  ? "bg-primary-500 text-white"
                                  : "bg-gray-200 text-gray-400"
                              }`}
                            >
                              {idx < escrowStep ? (
                                <CheckCircle2 className="w-4 h-4" />
                              ) : (
                                idx + 1
                              )}
                            </div>
                            <span
                              className={`text-xs ${
                                idx < escrowStep
                                  ? "text-primary-600 font-medium"
                                  : "text-gray-400"
                              }`}
                            >
                              {step}
                            </span>
                          </div>
                          {idx < escrowSteps.length - 1 && (
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 -mt-4 ${
                                idx < escrowStep - 1
                                  ? "text-primary-400"
                                  : "text-gray-300"
                              }`}
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {tx.status !== "completed" && tx.status !== "cancelled" && (
                  <div className="flex gap-2">
                    {tx.status === "pending" && (
                      <button
                        onClick={() => handleEscrow(tx.id)}
                        disabled={actionLoading === tx.id}
                        className="flex-1 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 disabled:opacity-50"
                      >
                        {actionLoading === tx.id
                          ? "처리중..."
                          : "에스크로 결제"}
                      </button>
                    )}
                    {tx.status === "escrow_held" && (
                      <button
                        onClick={() => handleSchedule(tx.id)}
                        disabled={actionLoading === tx.id}
                        className="flex-1 py-2 bg-amber-500 text-white rounded-lg text-sm font-medium hover:bg-amber-600 disabled:opacity-50"
                      >
                        {actionLoading === tx.id
                          ? "처리중..."
                          : "거래 약속 잡기"}
                      </button>
                    )}
                    {tx.status === "meeting_scheduled" && (
                      <button
                        onClick={() => handleComplete(tx.id)}
                        disabled={actionLoading === tx.id}
                        className="flex-1 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 disabled:opacity-50"
                      >
                        {actionLoading === tx.id
                          ? "처리중..."
                          : "거래 완료"}
                      </button>
                    )}
                    <button
                      onClick={() => handleCancel(tx.id)}
                      disabled={actionLoading === tx.id}
                      className="px-4 py-2 border border-red-300 text-red-500 rounded-lg text-sm font-medium hover:bg-red-50 disabled:opacity-50"
                    >
                      취소
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
