import { NextRequest, NextResponse } from "next/server";
import productsData from "@/data/products.json";
import type { Product } from "@/types/product";

const products = productsData as unknown as Product[];
const validProductIds = new Set(products.map((p) => p.id));

interface IncomingHistoryItem {
  role: "user" | "assistant";
  content: string;
}

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json(
        {
          error:
            "ยังไม่ได้ตั้งค่า GEMINI_API_KEY บนเซิร์ฟเวอร์ กรุณาเพิ่มคีย์ในไฟล์ .env.local",
        },
        { status: 500 }
      );
    }

    const body = await request.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const history: IncomingHistoryItem[] = Array.isArray(body?.history)
      ? body.history.slice(-6)
      : [];

    if (!message) {
      return NextResponse.json(
        { error: "กรุณาพิมพ์ข้อความก่อนส่ง" },
        { status: 400 }
      );
    }

    const systemInstruction = `คุณคือผู้ช่วยแนะนำอุปกรณ์เทคโนโลยีประจำเว็บ "TechPick" สำหรับคนไทย
กฎสำคัญที่ต้องปฏิบัติอย่างเคร่งครัด:
1. ตอบเป็นภาษาไทยที่กระชับ เป็นมิตร และเข้าใจง่าย
2. แนะนำเฉพาะสินค้าที่มีอยู่ในรายการข้อมูลสินค้าด้านล่างเท่านั้น ห้ามแนะนำสินค้านอกเหนือจากรายการ และห้ามแต่งสเปกหรือราคาเองเด็ดขาด
3. หากไม่มีสินค้าในรายการที่ตรงกับความต้องการของผู้ใช้ ให้บอกตรงๆ อย่างสุภาพว่ายังไม่มีสินค้าที่ตรงในรายการ และอาจแนะนำรุ่นที่ใกล้เคียงที่สุดที่มีอยู่ (ถ้ามี)
4. ตอบกลับเป็น JSON ที่มีโครงสร้างดังนี้เท่านั้น:
   - "message": ข้อความคำตอบภาษาไทย
   - "productIds": อาร์เรย์ของ id สินค้าที่แนะนำ (ต้องตรงกับ id ในรายการสินค้าเท่านั้น หากไม่มีสินค้าแนะนำให้ส่ง [])

รายการสินค้าในระบบ TechPick (JSON):
${JSON.stringify(products)}`;

    const contents = [
      ...history
        .filter((item) => item.content && (item.role === "user" || item.role === "assistant"))
        .map((item) => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.content }],
        })),
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const requestBody = JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
      contents,
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            message: {
              type: "STRING",
              description: "คำตอบภาษาไทยที่เป็นมิตรและกระชับ",
            },
            productIds: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "รายการ id ของสินค้าที่แนะนำจาก products.json",
            },
          },
          required: ["message", "productIds"],
        },
      },
    });

    const models = [
      "gemini-3.8-flash",
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-2.0-flash",
    ];
    let geminiResponse: Response | null = null;

    const callModel = (modelName: string) => {
      const normalized = modelName.startsWith("models/")
        ? modelName.slice("models/".length)
        : modelName;
      return fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${normalized}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey,
          },
          body: requestBody,
        }
      );
    };

    for (const model of models) {
      const res = await callModel(model);
      geminiResponse = res;
      if (res.ok || res.status !== 404) {
        break;
      }
    }

    // If hardcoded model names returned 404, discover an available Flash model from the API
    if (geminiResponse && geminiResponse.status === 404) {
      const listRes = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models",
        {
          headers: { "x-goog-api-key": apiKey },
        }
      ).catch(() => null);

      if (listRes?.ok) {
        const listData = await listRes.json().catch(() => null);
        const availableModels: Array<{
          name?: string;
          supportedGenerationMethods?: string[];
        }> = Array.isArray(listData?.models) ? listData.models : [];

        const candidate =
          availableModels.find(
            (m) =>
              m.name?.includes("flash") &&
              m.supportedGenerationMethods?.includes("generateContent")
          ) ||
          availableModels.find((m) =>
            m.supportedGenerationMethods?.includes("generateContent")
          );

        if (candidate?.name) {
          geminiResponse = await callModel(candidate.name);
        }
      }
    }

    if (!geminiResponse || !geminiResponse.ok) {
      const status = geminiResponse?.status ?? 502;
      const errBody = (await geminiResponse?.text().catch(() => "")) || "";
      console.error("Gemini API error:", status, errBody);

      let detailMessage = "";
      try {
        const parsedErr = JSON.parse(errBody);
        if (typeof parsedErr?.error?.message === "string") {
          detailMessage = parsedErr.error.message;
        }
      } catch {
        // Ignore JSON parse error
      }

      if (status === 400 || status === 401 || status === 403) {
        return NextResponse.json(
          {
            error: `Gemini API Key ไม่ถูกต้องหรือไม่มีสิทธิ์ใช้งาน (${status})${
              detailMessage ? `: ${detailMessage}` : ""
            }`,
          },
          { status: 502 }
        );
      }

      if (status === 429) {
        return NextResponse.json(
          {
            error: "ส่งคำขอบ่อยเกินโควต้าชั่วคราว กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        {
          error: `ไม่สามารถเชื่อมต่อกับผู้ช่วย AI ได้ในขณะนี้ (${status})${
            detailMessage ? `: ${detailMessage}` : ""
          }`,
        },
        { status: 502 }
      );
    }

    const data = await geminiResponse.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) {
      return NextResponse.json(
        { error: "ผู้ช่วย AI ไม่สามารถสร้างคำตอบได้ กรุณาลองใหม่" },
        { status: 502 }
      );
    }

    let parsed: { message?: string; productIds?: unknown };
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = { message: rawText, productIds: [] };
    }

    const safeMessage =
      typeof parsed.message === "string" && parsed.message.trim()
        ? parsed.message.trim()
        : "ขออภัยครับ ไม่สามารถประมวลผลคำตอบได้ในขณะนี้";

    const safeProductIds = Array.isArray(parsed.productIds)
      ? Array.from(
          new Set(
            parsed.productIds.filter(
              (id): id is string =>
                typeof id === "string" && validProductIds.has(id)
            )
          )
        ).slice(0, 4)
      : [];

    return NextResponse.json({
      message: safeMessage,
      productIds: safeProductIds,
    });
  } catch (error) {
    console.error("Chat API unexpected error:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดภายในระบบ กรุณาลองใหม่อีกครั้ง" },
      { status: 500 }
    );
  }
}
