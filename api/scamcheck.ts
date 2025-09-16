import type { VercelRequest, VercelResponse } from "@vercel/node";
import { client, assertKey } from "./_openai";

const MODEL = "gpt-4o-mini";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    assertKey();
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
    const { text = "" } = req.body || {};
    if (!text) return res.status(400).json({ error: "text required" });

    const system =
      "You assess crypto messages (contracts, DMs, posts). Output compact JSON {risk: 'low'|'medium'|'high', findings: string[]} with specific red flags. No financial advice; remind users to verify on-chain.";

    const completion = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: system },
        { role: "user", content: text },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    });

    const raw = completion.choices?.[0]?.message?.content || "{}";
    const parsed = JSON.parse(raw);
    res.status(200).json(parsed);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || "OpenAI error" });
  }
}