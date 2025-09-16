import type { VercelRequest, VercelResponse } from "@vercel/node";
import { client, assertKey } from "./_openai";

const MODEL = "gpt-4o-mini"; // vision + text

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    assertKey();
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
    const { imageBase64, hint = "" } = req.body || {};
    if (!imageBase64) return res.status(400).json({ error: "imageBase64 required" });

    const messages: any[] = [
      {
        role: "user",
        content: [
          { type: "text", text: `Create a short, viral caption + 5 on-brand hashtags. Hint (optional): ${hint}. Return JSON with {caption, hashtags}.` },
          { type: "image_url", image_url: imageBase64 },
        ],
      },
    ];

    const completion = await client.chat.completions.create({
      model: MODEL,
      messages,
      temperature: 0.7,
      response_format: { type: "json_object" }, // structured outputs helper
    });

    const raw = completion.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw);
    res.status(200).json({
      caption: parsed.caption || "Uncle approves this meme.",
      hashtags: parsed.hashtags || ["#BOBS", "#Meme", "#Solana", "#DYOR", "#ChaiTime"],
    });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || "OpenAI error" });
  }
}