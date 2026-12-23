import { NextResponse } from "next/server";

interface TranslateRequestBody {
  title: string;
  description?: string;
  context?: "milestone" | "voucher";
}

interface TranslateResult {
  titleEn: string;
  titleJp: string;
  descriptionEn: string;
  descriptionJp: string;
}

function getGeminiKeys(): string[] {
  const keys: string[] = [];
  const numbered = [
    process.env.GEMINI_API_KEY_1,
    process.env.GEMINI_API_KEY_2,
    process.env.GEMINI_API_KEY_3,
    process.env.GEMINI_API_KEY,
  ];
  for (const k of numbered) {
    if (k && k.trim()) keys.push(k.trim());
  }
  const csv = process.env.GEMINI_API_KEYS;
  if (csv) {
    for (const part of csv.split(",")) {
      const trimmed = part.trim();
      if (trimmed && !keys.includes(trimmed)) keys.push(trimmed);
    }
  }
  return keys;
}

async function callGeminiWithKey(
  apiKey: string,
  body: TranslateRequestBody
): Promise<TranslateResult> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  const prompt = [
    "You are a professional hospitality translator for Miya Group, a luxury Japanese & Yoshoku restaurant group in Ho Chi Minh City (RIKYU, RIKYU Obanzai & OSAKE, Barrio Wine & Dine, Miya Nguyễn Trãi, Miya Huỳnh Mẫn Đạt).",
    `Translate the following Vietnamese loyalty ${body.context === "milestone" ? "milestone tier" : "voucher"} title and description into natural, refined English (en) and polite Japanese (jp).`,
    "Keep brand names (Miya Group, RIKYU, Barrio, Obanzai) and Japanese culinary terms (Sake, Wagyu, Omakase, Sashimi, Highball) natural and authentic. Keep VND currency amounts clear (e.g., 100,000 VND / 100,000ドン).",
    `Vietnamese title: ${JSON.stringify(body.title)}`,
    `Vietnamese description: ${JSON.stringify(body.description || "")}`,
    'Return ONLY valid JSON with exact keys: {"titleEn": "...", "titleJp": "...", "descriptionEn": "...", "descriptionJp": "..."}',
  ].join("\n");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }

  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };

  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) {
    throw new Error("Gemini returned an empty response.");
  }

  const parsed = JSON.parse(rawText) as Partial<TranslateResult>;
  if (!parsed.titleEn || !parsed.titleJp) {
    throw new Error("Gemini response missing required translation fields.");
  }

  return {
    titleEn: String(parsed.titleEn).trim(),
    titleJp: String(parsed.titleJp).trim(),
    descriptionEn: String(parsed.descriptionEn ?? "").trim(),
    descriptionJp: String(parsed.descriptionJp ?? "").trim(),
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TranslateRequestBody;
    if (!body?.title || !body.title.trim()) {
      return NextResponse.json({ error: "Thiếu tiêu đề cần dịch." }, { status: 400 });
    }

    const keys = getGeminiKeys();
    if (keys.length === 0) {
      return NextResponse.json(
        {
          error:
            "Chưa cấu hình GEMINI_API_KEY_1 / GEMINI_API_KEY_2 / GEMINI_API_KEY_3 trong file .env.local. Vui lòng dán key Gemini để dùng tính năng tự động dịch bắt buộc.",
        },
        { status: 503 }
      );
    }

    const errors: string[] = [];
    for (let i = 0; i < keys.length; i++) {
      try {
        const result = await callGeminiWithKey(keys[i], body);
        return NextResponse.json({
          ...result,
          keyIndexUsed: i + 1,
        });
      } catch (err) {
        errors.push(`Key #${i + 1}: ${err instanceof Error ? err.message : "Unknown error"}`);
      }
    }

    return NextResponse.json(
      {
        error: `Tất cả ${keys.length} Gemini API key đều gặp lỗi khi dịch. (${errors.join(" | ")})`,
      },
      { status: 502 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Lỗi dịch tự động." },
      { status: 500 }
    );
  }
}
