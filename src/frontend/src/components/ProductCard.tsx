"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ko } from "date-fns/locale";
import { MapPin, Package } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  condition: "새상품" | "거의새것" | "사용감있음";
  university: string;
  imageUrl: string;
  createdAt: Date;
}

const conditionBadgeClass: Record<string, string> = {
  "새상품": "badge-new",
  "거의새것": "badge-like-new",
  "사용감있음": "badge-used",
};

export default function ProductCard({
  id,
  title,
  price,
  condition,
  university,
  imageUrl,
  createdAt,
}: ProductCardProps) {
  const timeAgo = formatDistanceToNow(createdAt, { addSuffix: true, locale: ko });

  return (
    <Link href={`/products/${id}`} className="card block">
      {/* Image */}
      <div className="aspect-square bg-gray-100 relative overflow-hidden">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-12 h-12 text-gray-300" />
          </div>
        )}
        <span className={`badge ${conditionBadgeClass[condition]} absolute top-3 left-3`}>
          {condition}
        </span>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 truncate">{title}</h3>
        <p className="text-lg font-bold text-primary-600 mb-2">
          {price.toLocaleString()}원
        </p>
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {university}
          </span>
          <span>{timeAgo}</span>
        </div>
      </div>
    </Link>
  );
}
