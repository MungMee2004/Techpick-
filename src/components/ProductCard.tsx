"use client";

import Link from "next/link";
import {
  Check,
  GitCompareArrows,
  Headphones,
  Keyboard,
  Laptop,
  Smartphone,
  Tablet,
  Watch,
} from "lucide-react";
import { useState } from "react";
import { useCompare } from "@/context/CompareContext";
import { formatPriceTHB } from "@/lib/products";
import type { Product } from "@/types/product";

export function CategoryIcon({
  category,
  className = "h-5 w-5",
}: {
  category: string;
  className?: string;
}) {
  switch (category) {
    case "โน้ตบุ๊ก":
      return <Laptop className={className} />;
    case "สมาร์ทโฟน":
      return <Smartphone className={className} />;
    case "หูฟังไร้สาย":
      return <Headphones className={className} />;
    case "แท็บเล็ต":
      return <Tablet className={className} />;
    case "สมาร์ทวอทช์":
      return <Watch className={className} />;
    default:
      return <Keyboard className={className} />;
  }
}

export default function ProductCard({ product }: { product: Product }) {
  const { isInCompare, toggleCompare } = useCompare();
  const [limitNotice, setLimitNotice] = useState(false);
  const selected = isInCompare(product.id);

  const handleToggleCompare = () => {
    const res = toggleCompare(product.id);
    if (res.limitReached) {
      setLimitNotice(true);
      setTimeout(() => setLimitNotice(false), 2500);
    }
  };

  return (
    <div className="soft-shadow flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-100">
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-medium text-[#4F46E5]">
            <CategoryIcon category={product.category} className="h-3.5 w-3.5" />
            {product.category}
          </span>
          <span className="text-xs font-medium text-slate-400">
            {product.brand}
          </span>
        </div>

        <Link href={`/products/${product.id}`} className="group block">
          <h3 className="text-base font-semibold text-slate-900 transition-colors group-hover:text-[#4F46E5]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-sm text-slate-500">
          {product.description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.usageTags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-slate-50 px-2.5 py-1 text-xs text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <div className="mb-3 flex items-baseline justify-between">
          <span className="text-xs text-slate-400">ราคาแนะนำ</span>
          <span className="text-lg font-bold text-[#4F46E5]">
            {formatPriceTHB(product.price)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 rounded-xl bg-slate-900 px-3 py-2 text-center text-xs font-medium text-white transition-colors hover:bg-[#4F46E5]"
          >
            ดูรายละเอียด
          </Link>
          <button
            type="button"
            onClick={handleToggleCompare}
            className={`inline-flex items-center justify-center gap-1 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
              selected
                ? "border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            }`}
            title="เพิ่มเข้าเปรียบเทียบ (สูงสุด 3 ชิ้น)"
          >
            {selected ? (
              <>
                <Check className="h-3.5 w-3.5" />
                เลือกแล้ว
              </>
            ) : (
              <>
                <GitCompareArrows className="h-3.5 w-3.5" />
                เทียบ
              </>
            )}
          </button>
        </div>

        {limitNotice && (
          <p className="mt-2 text-center text-xs text-amber-600">
            เปรียบเทียบได้สูงสุด 3 ชิ้น กรุณานำชิ้นเดิมออกก่อน
          </p>
        )}
      </div>
    </div>
  );
}
