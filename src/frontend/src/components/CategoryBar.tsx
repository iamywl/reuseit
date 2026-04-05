"use client";

import { useState } from "react";
import {
  BookOpen,
  Smartphone,
  Sofa,
  Home,
  Shirt,
  Dumbbell,
  Music,
  Palette,
  MoreHorizontal,
  Bike,
  UtensilsCrossed,
  Gift,
} from "lucide-react";
import Link from "next/link";

const categories = [
  { id: "textbooks", name: "전공서적", icon: BookOpen },
  { id: "electronics", name: "전자기기", icon: Smartphone },
  { id: "furniture", name: "가구", icon: Sofa },
  { id: "dorm", name: "기숙사용품", icon: Home },
  { id: "fashion", name: "의류", icon: Shirt },
  { id: "sports", name: "운동용품", icon: Dumbbell },
  { id: "music", name: "악기", icon: Music },
  { id: "art", name: "미술용품", icon: Palette },
  { id: "bicycle", name: "자전거", icon: Bike },
  { id: "kitchen", name: "주방용품", icon: UtensilsCrossed },
  { id: "tickets", name: "티켓/쿠폰", icon: Gift },
  { id: "etc", name: "기타", icon: MoreHorizontal },
];

interface CategoryBarProps {
  activeCategory?: string;
}

export default function CategoryBar({ activeCategory }: CategoryBarProps) {
  const [active, setActive] = useState(activeCategory || "");

  return (
    <div className="relative">
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide snap-x snap-mandatory">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = active === cat.id;
          return (
            <Link
              key={cat.id}
              href={`/products?category=${cat.id}`}
              onClick={() => setActive(cat.id)}
              className={`flex-shrink-0 snap-start flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl border transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span
                className={`text-xs whitespace-nowrap ${
                  isActive ? "font-semibold" : "font-medium"
                }`}
              >
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
