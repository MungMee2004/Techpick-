import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

export const products: Product[] = productsData as unknown as Product[];

export function formatPriceTHB(price: number): string {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(price);
}

export function getAllCategories(): string[] {
  return Array.from(new Set(products.map((p) => p.category)));
}

export function getAllBrands(): string[] {
  return Array.from(new Set(products.map((p) => p.brand))).sort();
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByIds(ids: string[]): Product[] {
  const idSet = new Set(ids);
  return products.filter((p) => idSet.has(p.id));
}
