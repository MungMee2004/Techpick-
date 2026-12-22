"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "./ProductCard";

type BudgetOption = "under5k" | "5k-15k" | "15k-30k" | "over30k" | "any";
type UsageOption = "work" | "photo" | "media" | "gaming" | "fitness";
type SpecialOption = "portable" | "battery" | "value" | "anc_water" | "none";

const BUDGET_OPTIONS: { value: BudgetOption; label: string; desc: string }[] = [
  { value: "under5k", label: "ไม่เกิน 5,000 บาท", desc: "ประหยัด คุ้มค่าเริ่มต้น" },
  { value: "5k-15k", label: "5,000 – 15,000 บาท", desc: "ระดับกลาง ยอดนิยม" },
  { value: "15k-30k", label: "15,000 – 30,000 บาท", desc: "สเปกดี ใช้งานยาว" },
  { value: "over30k", label: "30,000 บาทขึ้นไป", desc: "เรือธง จัดเต็มประสิทธิภาพ" },
  { value: "any", label: "ไม่จำกัดงบ", desc: "เน้นตรงโจทย์ที่สุด" },
];

const USAGE_OPTIONS: { value: UsageOption; label: string; keywords: string[] }[] = [
  {
    value: "work",
    label: "ทำงาน / เรียนออนไลน์ / จดโน้ต",
    keywords: ["ทำงานเอกสาร", "เรียนออนไลน์", "จดโน้ต", "เขียนโค้ด", "ทำงานออฟฟิศ", "ทำงาน"],
  },
  {
    value: "photo",
    label: "ถ่ายรูป / ถ่ายวิดีโอ / โซเชียล",
    keywords: ["ถ่ายรูป", "ถ่ายวิดีโอ", "โซเชียลมีเดีย", "วาดรูป"],
  },
  {
    value: "media",
    label: "ฟังเพลง / ดูหนัง / เดินทาง",
    keywords: ["ฟังเพลง", "ดูหนัง", "เดินทาง"],
  },
  {
    value: "gaming",
    label: "เล่นเกม / ตัดต่อ / กราฟิก",
    keywords: ["เล่นเกม", "ตัดต่อวิดีโอ", "กราฟิก 3D", "ตัดต่อวิดีโอเบาๆ"],
  },
  {
    value: "fitness",
    label: "ออกกำลังกาย / ดูแลสุขภาพ",
    keywords: ["ออกกำลังกาย", "วิ่ง", "สุขภาพ"],
  },
];

const SPECIAL_OPTIONS: { value: SpecialOption; label: string; keywords: string[] }[] = [
  { value: "portable", label: "พกพาง่าย น้ำหนักเบา", keywords: ["พกพาง่าย"] },
  { value: "battery", label: "แบตเตอรี่อึด ใช้งานนาน", keywords: ["แบตอึด"] },
  { value: "value", label: "เน้นความคุ้มค่า ราคาไม่แรง", keywords: ["งบประหยัด", "งบคุ้มค่า"] },
  { value: "anc_water", label: "ตัดเสียงรบกวน หรือ กันน้ำ", keywords: ["ตัดเสียงรบกวน", "กันน้ำ"] },
  { value: "none", label: "ไม่มีข้อกำหนดพิเศษ", keywords: [] },
];

export default function QuizSection() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [budget, setBudget] = useState<BudgetOption>("any");
  const [usage, setUsage] = useState<UsageOption>("work");
  const [special, setSpecial] = useState<SpecialOption>("none");

  const recommendations = useMemo(() => {
    const usageCfg = USAGE_OPTIONS.find((u) => u.value === usage);
    const specialCfg = SPECIAL_OPTIONS.find((s) => s.value === special);

    const matchesBudget = (price: number) => {
      if (budget === "under5k") return price <= 5000;
      if (budget === "5k-15k") return price > 5000 && price <= 15000;
      if (budget === "15k-30k") return price > 15000 && price <= 30000;
      if (budget === "over30k") return price > 30000;
      return true;
    };

    const scored = products.map((product) => {
      let score = 0;
      if (matchesBudget(product.price)) score += 4;

      if (
        usageCfg &&
        product.usageTags.some((tag) => usageCfg.keywords.includes(tag))
      ) {
        score += 3;
      }

      if (
        specialCfg &&
        specialCfg.keywords.length > 0 &&
        product.usageTags.some((tag) => specialCfg.keywords.includes(tag))
      ) {
        score += 2;
      }

      return { product, score };
    });

    return scored
      .filter((item) => item.score >= 4)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((item) => item.product);
  }, [budget, usage, special]);

  const resetQuiz = () => {
    setStep(1);
    setBudget("any");
    setUsage("work");
    setSpecial("none");
  };

  return (
    <section
      id="quiz"
      className="soft-shadow rounded-3xl border border-indigo-100 bg-gradient-to-br from-white via-white to-[#EEF2FF]/50 p-6 sm:p-10"
    >
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1 text-xs font-semibold text-[#4F46E5]">
            <Sparkles className="h-3.5 w-3.5" />
            Quiz 3 ขั้นตอน
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            ช่วยเลือกอุปกรณ์ที่ใช่สำหรับคุณ
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            ตอบคำถามสั้นๆ 3 ข้อ เพื่อค้นหาอุปกรณ์ที่ตรงกับงบและการใช้งานจริง
          </p>
        </div>

        {step <= 3 && (
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            {[1, 2, 3].map((num) => (
              <span
                key={num}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                  step === num
                    ? "border-[#4F46E5] bg-[#4F46E5] text-white"
                    : step > num
                      ? "border-indigo-200 bg-[#EEF2FF] text-[#4F46E5]"
                      : "border-slate-200 bg-white text-slate-400"
                }`}
              >
                {num}
              </span>
            ))}
          </div>
        )}
      </div>

      {step === 1 && (
        <div>
          <h3 className="mb-4 text-base font-semibold text-slate-800">
            1. งบประมาณที่คุณตั้งไว้คือเท่าไร?
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BUDGET_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setBudget(opt.value);
                  setStep(2);
                }}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  budget === opt.value
                    ? "border-[#4F46E5] bg-[#EEF2FF]/60"
                    : "border-slate-200 bg-white hover:border-[#4F46E5]/60"
                }`}
              >
                <div className="font-semibold text-slate-900">{opt.label}</div>
                <div className="mt-1 text-xs text-slate-500">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 className="mb-4 text-base font-semibold text-slate-800">
            2. คุณเน้นใช้งานด้านไหนเป็นหลัก?
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {USAGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setUsage(opt.value);
                  setStep(3);
                }}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  usage === opt.value
                    ? "border-[#4F46E5] bg-[#EEF2FF]/60"
                    : "border-slate-200 bg-white hover:border-[#4F46E5]/60"
                }`}
              >
                <div className="font-semibold text-slate-900">{opt.label}</div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="mt-4 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            ← ย้อนกลับไปเลือกงบประมาณ
          </button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3 className="mb-4 text-base font-semibold text-slate-800">
            3. มีความต้องการพิเศษเพิ่มเติมไหม?
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SPECIAL_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => {
                  setSpecial(opt.value);
                  setStep(4);
                }}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  special === opt.value
                    ? "border-[#4F46E5] bg-[#EEF2FF]/60"
                    : "border-slate-200 bg-white hover:border-[#4F46E5]/60"
                }`}
              >
                <div className="font-semibold text-slate-900">{opt.label}</div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-4 text-xs font-medium text-slate-500 hover:text-slate-800"
          >
            ← ย้อนกลับไปเลือกการใช้งาน
          </button>
        </div>
      )}

      {step === 4 && (
        <div>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-slate-700">
              ผลลัพธ์ที่แนะนำสำหรับคุณ ({recommendations.length} รายการ)
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={resetQuiz}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                ทำ Quiz ใหม่
              </button>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] hover:underline"
              >
                ดูสินค้าทั้งหมด <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {recommendations.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-3">
              {recommendations.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
              ไม่พบสินค้าที่ตรงทุกเงื่อนไขในขณะนี้ ลองปรับงบประมาณหรือดูรายการสินค้าทั้งหมดได้เลยครับ
            </div>
          )}
        </div>
      )}
    </section>
  );
}
