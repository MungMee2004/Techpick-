import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-50/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>
          <span className="font-semibold text-slate-800">TechPick</span> —
          ผู้ช่วยแนะนำอุปกรณ์เทคโนโลยีสำหรับคนไทย
        </p>
        <div className="flex items-center gap-5">
          <Link href="/" className="hover:text-[#4F46E5]">
            หน้าแรก
          </Link>
          <Link href="/products" className="hover:text-[#4F46E5]">
            รายการสินค้า
          </Link>
          <Link href="/compare" className="hover:text-[#4F46E5]">
            เปรียบเทียบ
          </Link>
        </div>
      </div>
    </footer>
  );
}
