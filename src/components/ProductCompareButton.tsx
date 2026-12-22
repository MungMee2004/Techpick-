"use client";

import Link from "next/link";
import { Check, GitCompareArrows } from "lucide-react";
import { useState } from "react";
import { useCompare } from "@/context/CompareContext";

export default function ProductCompareButton({
  productId,
}: {
  productId: string;
}) {
  const { isInCompare, toggleCompare, compareIds } = useCompare();
  const [limitNotice, setLimitNotice] = useState(false);
  const selected = isInCompare(productId);

  const handleClick = () => {
    const res = toggleCompare(productId);
    if (res.limitReached) {
      setLimitNotice(true);
      setTimeout(() => setLimitNotice(false), 2500);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-colors ${
          selected
            ? "border border-[#4F46E5] bg-[#EEF2FF] text-[#4F46E5]"
            : "bg-[#4F46E5] text-white hover:bg-[#4338CA]"
        }`}
      >
        {selected ? (
          <>
            <Check className="h-4 w-4" />
            อยู่ในรายการเปรียบเทียบแล้ว
          </>
        ) : (
          <>
            <GitCompareArrows className="h-4 w-4" />
            เพิ่มเข้าเปรียบเทียบ
          </>
        )}
      </button>

      {compareIds.length > 0 && (
        <Link
          href="/compare"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          ไปหน้าเปรียบเทียบ ({compareIds.length}/3)
        </Link>
      )}

      {limitNotice && (
        <span className="text-xs text-amber-600">
          เปรียบเทียบได้สูงสุด 3 ชิ้น กรุณานำชิ้นเดิมออกก่อน
        </span>
      )}
    </div>
  );
}
