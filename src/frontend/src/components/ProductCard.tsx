"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import type { Product } from "@/types";
import MannerTemp from "./MannerTemp";

interface ProductCardProps {
  product: Product;
}

const statusColors: Record<string, string> = {
  판매중: "bg-secondary text-white",
  예약중: "bg-accent text-white",
  판매완료: "bg-gray-400 text-white",
};

export default function ProductCard({ product }: ProductCardProps) {
  const timeAgo = formatDistanceToNow(new Date(product.createdAt), {
    addSuffix: true,
    locale: ko,
  });

  const formattedPrice = product.price.toLocaleString("ko-KR");

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg hover:border-gray-200 transition-all duration-200">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-300">
              <span className="text-4xl">📦</span>
            </div>
          )}
          {product.status !== "판매중" && (
            <div
              className={`absolute top-2 left-2 px-2.5 py-1 rounded-full text-xs font-semibold ${statusColors[product.status]}`}
            >
              {product.status}
            </div>
          )}
        </div>

        <div className="p-3.5">
          <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1.5 leading-snug">
            {product.title}
          </h3>
          <p className="text-lg font-bold text-gray-900 mb-2">
            {formattedPrice}원
          </p>

          <div className="flex items-center gap-1.5 mb-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-blue-50 text-primary">
              🎓 {product.university}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <MannerTemp temperature={product.seller.mannerTemp} size="sm" />
              <span className="flex items-center gap-0.5">
                <Clock size={12} />
                {timeAgo}
              </span>
            </div>
            <span className="flex items-center gap-0.5 text-gray-400">
              <Heart size={12} />
              {product.wishCount}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
