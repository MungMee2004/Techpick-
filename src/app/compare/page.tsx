"use client";

import Link from "next/link";
import { GitCompareArrows, Plus, Trash2 } from "lucide-react";
import { useCompare } from "@/context/CompareContext";
import { formatPriceTHB, getProductsByIds, products } from "@/lib/products";

export default function ComparePage() {
  const { compareIds, addToCompare, removeFromCompare, clearCompare } =
    useCompare();

  const selectedProducts = getProductsByIds(compareIds);
  const availableToAdd = products.filter((p) => !compareIds.includes(p.id));

  const allSpecKeys = Array.from(
    new Set(selectedProducts.flatMap((p) => Object.keys(p.specs)))
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            เปรียบเทียบสินค้า
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            เลือกอุปกรณ์ 2–3 ชิ้นเพื่อเปรียบเทียบราคา สเปก จุดเด่น และจุดด้อยแบบเคียงข้างกัน
          </p>
        </div>

        {selectedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            ล้างรายการทั้งหมด
          </button>
        )}
      </div>

      {/* Product Picker Bar */}
      {compareIds.length < 3 && (
        <div className="soft-shadow mb-8 flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Plus className="h-4 w-4 text-[#4F46E5]" />
            เพิ่มสินค้าเข้าตารางเปรียบเทียบ ({compareIds.length}/3)
          </div>
          <select
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) {
                addToCompare(e.target.value);
                e.target.value = "";
              }
            }}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-800 focus:border-[#4F46E5] focus:bg-white focus:outline-none sm:min-w-[280px]"
          >
            <option value="" disabled>
              -- เลือกสินค้าเพื่อเปรียบเทียบ --
            </option>
            {availableToAdd.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({formatPriceTHB(p.price)})
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50/60 p-12 text-center">
          <GitCompareArrows className="mx-auto h-10 w-10 text-slate-300" />
          <h2 className="mt-4 text-lg font-semibold text-slate-800">
            ยังไม่มีสินค้าในรายการเปรียบเทียบ
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            เลือกสินค้าจากเมนูด้านบน หรือกดปุ่ม &quot;เทียบ&quot; ที่การ์ดสินค้าได้เลยครับ
          </p>
          <Link
            href="/products"
            className="mt-5 inline-block rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4338CA]"
          >
            ไปเลือกรายการสินค้า
          </Link>
        </div>
      ) : (
        <div className="soft-shadow overflow-x-auto rounded-3xl border border-slate-100 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/60">
                <th className="w-44 p-5 font-semibold text-slate-500">หัวข้อ</th>
                {selectedProducts.map((product) => (
                  <th key={product.id} className="p-5 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-medium text-[#4F46E5]">
                          {product.category}
                        </span>
                        <Link
                          href={`/products/${product.id}`}
                          className="mt-2 block text-base font-bold text-slate-900 hover:text-[#4F46E5]"
                        >
                          {product.name}
                        </Link>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCompare(product.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-200/60 hover:text-rose-600"
                        title="นำออกจากตาราง"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-5 font-medium text-slate-500">ราคา</td>
                {selectedProducts.map((p) => (
                  <td
                    key={p.id}
                    className="p-5 text-lg font-bold text-[#4F46E5]"
                  >
                    {formatPriceTHB(p.price)}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 font-medium text-slate-500">แบรนด์</td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-5 text-slate-800">
                    {p.brand}
                  </td>
                ))}
              </tr>

              {allSpecKeys.map((specKey) => (
                <tr key={specKey}>
                  <td className="p-5 font-medium text-slate-500">{specKey}</td>
                  {selectedProducts.map((p) => (
                    <td key={p.id} className="p-5 text-slate-800">
                      {p.specs[specKey] || "—"}
                    </td>
                  ))}
                </tr>
              ))}

              <tr>
                <td className="p-5 align-top font-medium text-emerald-700">
                  จุดเด่น
                </td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-5 align-top">
                    <ul className="space-y-1.5 text-slate-700">
                      {p.pros.map((pro) => (
                        <li key={pro} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{pro}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-5 align-top font-medium text-rose-700">
                  จุดด้อย
                </td>
                {selectedProducts.map((p) => (
                  <td key={p.id} className="p-5 align-top">
                    <ul className="space-y-1.5 text-slate-700">
                      {p.cons.map((con) => (
                        <li key={con} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                          <span>{con}</span>
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
