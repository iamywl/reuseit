import Link from "next/link";
import { Recycle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Recycle className="w-6 h-6 text-primary-400" />
              <span className="text-lg font-bold text-white">
                Reuse<span className="text-primary-400">It</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              대학생 전용 캠퍼스 중고거래 플랫폼.
              <br />
              안전한 에스크로 결제와 AI 기반 자동 상품 등록으로
              <br />
              편리하고 믿을 수 있는 거래를 경험하세요.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">서비스</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">상품 목록</Link></li>
              <li><Link href="/products/new" className="hover:text-white transition-colors">상품 등록</Link></li>
              <li><Link href="/chat" className="hover:text-white transition-colors">채팅</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">지원</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white transition-colors">이용약관</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">개인정보처리방침</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">고객센터</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 ReuseIt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
