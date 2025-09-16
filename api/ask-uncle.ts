import type { VercelRequest, VercelResponse } from "@vercel/node";
import { client, assertKey } from "./_openai";

const MODEL = "gpt-4o-mini"; // fast, low-cost general chat. Use gpt-4o for maximum quality.

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    assertKey();
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
    const { messages = [] } = req.body || {};

    const system = {
      role: "system",
      content:
        "You are 'Uncle'—funny, meme-savvy, but safe. Be concise. Never give financial advice. Always remind users to DYOR and verify contract. Tone: playful but professional.",
    };

    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [system, ...messages],
      temperature: 0.6,
    });

    const reply = completion.choices?.[0]?.message?.content ?? "Uncle is sipping chai… try again.";
    res.status(200).json({ reply });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || "OpenAI error" });
  }
}