import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import HeroSearch from "@/components/HeroSearch";
import ProductCard, { CategoryIcon } from "@/components/ProductCard";
import QuizSection from "@/components/QuizSection";
import { getAllCategories, products } from "@/lib/products";

export default function HomePage() {
  const categories = getAllCategories();
  const featuredIds = [
    "macbook-air-m3-13",
    "iphone-16",
    "sony-wh-1000xm5",
    "ipad-air-m2-11",
    "garmin-forerunner-165",
    "logitech-mx-master-3s",
  ];
  const featuredProducts = products.filter((p) => featuredIds.includes(p.id));

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero Section */}
      <section className="rounded-3xl border border-slate-100 bg-gradient-to-b from-[#EEF2FF]/70 via-white to-white px-6 py-12 text-center sm:px-12 sm:py-16">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1 text-xs font-medium text-[#4F46E5] shadow-sm">
          <Sparkles className="h-3.5 w-3.5" />
          แนะนำอุปกรณ์ไอทีสำหรับคนไทย
        </span>
        <h1 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          เลือกอุปกรณ์เทคโนโลยีที่ใช่
          <span className="text-[#4F46E5]"> ในงบที่คุณต้องการ</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm text-slate-600 sm:text-base">
          TechPick รวมข้อมูลสเปก จุดเด่น จุดด้อย เปรียบเทียบสินค้า
          พร้อมผู้ช่วย AI ตอบคำถามให้คุณตัดสินใจง่ายขึ้น
        </p>

        <HeroSearch />

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500">
          <span>ยอดนิยม:</span>
          {["โน้ตบุ๊ก", "หูฟังตัดเสียง", "แท็บเล็ตจดโน้ต", "สมาร์ทวอทช์"].map(
            (keyword) => (
              <Link
                key={keyword}
                href={`/products?q=${encodeURIComponent(keyword)}`}
                className="rounded-full border border-slate-200 bg-white px-3 py-1 transition-colors hover:border-[#4F46E5] hover:text-[#4F46E5]"
              >
                {keyword}
              </Link>
            )
          )}
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">หมวดหมู่สินค้า</h2>
            <p className="mt-1 text-sm text-slate-500">
              เลือกดูตามประเภทอุปกรณ์ที่คุณกำลังมองหา
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#4F46E5] hover:underline"
          >
            ดูทั้งหมด <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat) => {
            const count = products.filter((p) => p.category === cat).length;
            return (
              <Link
                key={cat}
                href={`/products?category=${encodeURIComponent(cat)}`}
                className="soft-shadow group flex flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center transition-all hover:-translate-y-0.5 hover:border-[#4F46E5]/50"
              >
                <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF2FF] text-[#4F46E5] transition-colors group-hover:bg-[#4F46E5] group-hover:text-white">
                  <CategoryIcon category={cat} className="h-6 w-6" />
                </span>
                <span className="text-sm font-semibold text-slate-900">
                  {cat}
                </span>
                <span className="mt-1 text-xs text-slate-400">
                  {count} รายการ
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Section */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">สินค้าแนะนำ</h2>
            <p className="mt-1 text-sm text-slate-500">
              อุปกรณ์รุ่นเด่นยอดนิยมที่คัดสรรมาให้ครบทุกการใช้งาน
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm font-medium text-[#4F46E5] hover:underline"
          >
            ดูทั้งหมด 20 รุ่น <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3-Step Quiz Section */}
      <QuizSection />
    </div>
  );
}
