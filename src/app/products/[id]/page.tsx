import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import ProductCard, { CategoryIcon } from "@/components/ProductCard";
import ProductCompareButton from "@/components/ProductCompareButton";
import { formatPriceTHB, getProductById, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        href="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-[#4F46E5]"
      >
        <ArrowLeft className="h-4 w-4" />
        กลับไปหน้ารายการสินค้า
      </Link>

      {/* Main Header Card */}
      <div className="soft-shadow rounded-3xl border border-slate-100 bg-white p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3.5 py-1 text-xs font-medium text-[#4F46E5]">
                <CategoryIcon
                  category={product.category}
                  className="h-3.5 w-3.5"
                />
                {product.category}
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                แบรนด์ {product.brand}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {product.usageTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-indigo-100 bg-[#EEF2FF]/50 p-5 lg:min-w-[260px]">
            <div className="text-xs font-medium text-slate-500">
              ราคาแนะนำในไทย
            </div>
            <div className="mt-1 text-3xl font-bold text-[#4F46E5]">
              {formatPriceTHB(product.price)}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6">
          <ProductCompareButton productId={product.id} />
        </div>
      </div>

      {/* Specs + Pros/Cons */}
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Specs Table */}
        <div className="soft-shadow rounded-3xl border border-slate-100 bg-white p-6 lg:col-span-2">
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            สเปกทางเทคนิค
          </h2>
          <div className="divide-y divide-slate-100">
            {Object.entries(product.specs).map(([key, value]) => (
              <div
                key={key}
                className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
              >
                <span className="text-sm font-medium text-slate-500">
                  {key}
                </span>
                <span className="text-sm font-semibold text-slate-900 sm:text-right">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pros & Cons */}
        <div className="space-y-6">
          <div className="soft-shadow rounded-3xl border border-emerald-100 bg-white p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
              จุดเด่น
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {product.pros.map((pro) => (
                <li key={pro} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="soft-shadow rounded-3xl border border-rose-100 bg-white p-6">
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-rose-700">
              <XCircle className="h-5 w-5" />
              จุดด้อย / ข้อสังเกต
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {product.cons.map((con) => (
                <li key={con} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-bold text-slate-900">
            สินค้าในหมวดเดียวกัน
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
