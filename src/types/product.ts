export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  description: string;
  specs: Record<string, string | undefined>;
  pros: string[];
  cons: string[];
  usageTags: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  productIds?: string[];
  isError?: boolean;
}
