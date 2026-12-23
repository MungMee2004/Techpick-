# TechPick — เว็บแนะนำอุปกรณ์เทคโนโลยีสำหรับคนไทย

🌐 **ทดลองใช้งานเว็บไซต์จริง:** https://techpick-tau.vercel.app

เว็บแอปพลิเคชันแนะนำและเปรียบเทียบอุปกรณ์เทคโนโลยีสำหรับคนไทย พัฒนาด้วย **Next.js (App Router)**, **Tailwind CSS**, **TypeScript** และเชื่อมต่อ **Gemini API** ฝั่งเซิร์ฟเวอร์สำหรับแชทบอทผู้ช่วยแนะนำสินค้า

## ฟีเจอร์หลัก

1. **หน้าแรก (`/`)** — Hero พร้อมช่องค้นหา, หมวดหมู่สินค้า, สินค้าแนะนำ, และ Quiz 3 ขั้นตอน (งบประมาณ / การใช้งาน / ความต้องการพิเศษ)
2. **หน้ารายการสินค้า (`/products`)** — ค้นหาและกรองตามช่วงราคา หมวดหมู่ แบรนด์ และเรียงลำดับราคา
3. **หน้ารายละเอียดสินค้า (`/products/[id]`)** — แสดงสเปก จุดเด่น จุดด้อย แท็กการใช้งาน และสินค้าในหมวดเดียวกัน
4. **หน้าเปรียบเทียบสินค้า (`/compare`)** — เปรียบเทียบสินค้า 2–3 ชิ้นแบบตารางเคียงข้างกัน
5. **แชทบอท AI มุมขวาล่างทุกหน้า (`/api/chat`)** — เชื่อมต่อ Gemini API ฝั่ง Server ใช้ `data/products.json` เป็นบริบท ตอบกลับเป็น JSON พร้อมการ์ดสินค้าที่คลิกดูรายละเอียดได้ทันที

## วิธีติดตั้งและรันโปรเจกต์

### 1. เตรียมเครื่องมือที่ต้องใช้
- [Node.js](https://nodejs.org/) เวอร์ชัน LTS (18.18 ขึ้นไป หรือ 20/22 LTS)

### 2. ติดตั้ง Dependencies
```bash
npm install
```

### 3. ตั้งค่า Environment Variable
คัดลอกไฟล์ `.env.example` เป็น `.env.local` แล้วใส่ Gemini API Key ของคุณ (ขอฟรีได้ที่ [Google AI Studio](https://aistudio.google.com/apikey)):
```bash
cp .env.example .env.local
```
แก้ไข `.env.local`:
```env
GEMINI_API_KEY=your_actual_gemini_api_key
```

### 4. รัน Development Server
```bash
npm run dev
```
เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## การนำขึ้นเว็บไซต์ด้วย GitHub + Vercel

เนื่องจากเว็บนี้มี **API Route (`/api/chat`)** ที่ทำงานฝั่ง Server จึงแนะนำให้นำโค้ดขึ้น **GitHub** แล้ว Deploy ผ่าน **Vercel** (ฟรีและรองรับ Next.js + `GEMINI_API_KEY` ได้ทันที — หมายเหตุ: GitHub Pages รองรับเฉพาะเว็บ Static จึงรัน `/api/chat` ไม่ได้)

1. สร้าง Repository ใหม่บน [GitHub](https://github.com/new)
2. Push โค้ดขึ้น GitHub (`.gitignore` ตั้งค่าไม่ให้ส่ง `.env.local` ขึ้นไปโดยอัตโนมัติ):
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TechPick"
   git branch -M main
   git remote add origin https://github.com/<username>/techpick.git
   git push -u origin main
   ```
3. เข้าสู่ [Vercel](https://vercel.com/) ด้วยบัญชี GitHub → กด **Add New... → Project** → เลือก Repository `techpick`
4. ในหัวข้อ **Environment Variables** เพิ่ม:
   - Name: `GEMINI_API_KEY`
   - Value: *(ใส่คีย์จาก Google AI Studio)*
5. กด **Deploy** รอประมาณ 1–2 นาที ก็จะได้ URL เว็บไซต์จริงสำหรับส่งอาจารย์ทันที
