"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Filter, RotateCcw, Search } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { getAllBrands, getAllCategories, products } from "@/lib/products";

type PriceRange = "all" | "under5k" | "5k-15k" | "15k-30k" | "over30k";
type SortOrder = "default" | "price-asc" | "price-desc";

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialCategory = searchParams.get("category") || "ทั้งหมด";

  const [search, setSearch] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState("ทั้งหมด");
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  const categories = ["ทั้งหมด", ...getAllCategories()];
  const brands = ["ทั้งหมด", ...getAllBrands()];

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = products.filter((p) => {
      if (
        selectedCategory !== "ทั้งหมด" &&
        p.category !== selectedCategory
      ) {
        return false;
      }

      if (selectedBrand !== "ทั้งหมด" && p.brand !== selectedBrand) {
        return false;
      }

      if (priceRange === "under5k" && p.price > 5000) return false;
      if (priceRange === "5k-15k" && (p.price < 5000 || p.price > 15000))
        return false;
      if (priceRange === "15k-30k" && (p.price < 15000 || p.price > 30000))
        return false;
      if (priceRange === "over30k" && p.price < 30000) return false;

      if (q) {
        const haystack = [
          p.name,
          p.brand,
          p.category,
          p.description,
          ...p.usageTags,
          ...Object.values(p.specs),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }

      return true;
    });

    if (sortOrder === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [search, selectedCategory, selectedBrand, priceRange, sortOrder]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("ทั้งหมด");
    setSelectedBrand("ทั้งหมด");
    setPriceRange("all");
    setSortOrder("default");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">รายการสินค้าทั้งหมด</h1>
        <p className="mt-1 text-sm text-slate-500">
          ค้นหาและกรองอุปกรณ์เทคโนโลยีตามงบประมาณ หมวดหมู่ และแบรนด์ที่ต้องการ
        </p>
      </div>

      {/* Filters Panel */}
      <div className="soft-shadow mb-8 rounded-2xl border border-slate-100 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <Filter className="h-4 w-4 text-[#4F46E5]" />
            ตัวกรองสินค้า
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#4F46E5]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            ล้างตัวกรอง
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Search */}
          <div className="lg:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              ค้นหาชื่อรุ่น หรือการใช้งาน
            </label>
            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 focus-within:border-[#4F46E5] focus-within:bg-white">
              <Search className="mr-2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="เช่น MacBook, ตัดเสียง, เล่นเกม..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              หมวดหมู่
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#4F46E5] focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Brand */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              แบรนด์
            </label>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#4F46E5] focus:outline-none"
            >
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              ช่วงราคา
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRange)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#4F46E5] focus:outline-none"
            >
              <option value="all">ทุกช่วงราคา</option>
              <option value="under5k">ไม่เกิน 5,000 บาท</option>
              <option value="5k-15k">5,000 – 15,000 บาท</option>
              <option value="15k-30k">15,000 – 30,000 บาท</option>
              <option value="over30k">30,000 บาทขึ้นไป</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-500">
            พบสินค้า{" "}
            <strong className="font-semibold text-slate-900">
              {filteredProducts.length}
            </strong>{" "}
            รายการ
          </span>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">เรียงตาม:</span>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as SortOrder)}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-[#4F46E5] focus:outline-none"
            >
              <option value="default">แนะนำ</option>
              <option value="price-asc">ราคา: ต่ำ → สูง</option>
              <option value="price-desc">ราคา: สูง → ต่ำ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200 bg-slate-50/50 p-12 text-center">
          <p className="text-base font-medium text-slate-700">
            ไม่พบสินค้าที่ตรงกับเงื่อนไขการค้นหา
          </p>
          <p className="mt-1 text-sm text-slate-500">
            ลองเปลี่ยนคำค้นหาหรือล้างตัวกรองเพื่อดูสินค้าทั้งหมด
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-[#4F46E5] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#4338CA]"
          >
            แสดงสินค้าทั้งหมด
          </button>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-slate-500 sm:px-6">
          กำลังโหลดรายการสินค้า...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
