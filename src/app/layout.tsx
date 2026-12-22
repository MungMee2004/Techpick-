import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { CompareProvider } from "@/context/CompareContext";

const prompt = Prompt({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-prompt",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TechPick — แนะนำอุปกรณ์เทคโนโลยีสำหรับคนไทย",
  description:
    "เว็บแนะนำและเปรียบเทียบอุปกรณ์เทคโนโลยีสำหรับคนไทย พร้อมผู้ช่วย AI ค้นหาสินค้าที่ใช่ในงบของคุณ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={prompt.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-slate-900 antialiased">
        <CompareProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatWidget />
        </CompareProvider>
      </body>
    </html>
  );
}
