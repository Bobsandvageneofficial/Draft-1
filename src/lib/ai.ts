// Client helpers that call our serverless functions

export async function askUncle(messages: {role: 'user'|'assistant'|'system'; content: string;}[]) {
  const r = await fetch("/api/ask-uncle", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!r.ok) throw new Error("ask-uncle failed");
  return r.json() as Promise<{ reply: string }>;
}

// Turn a File into a data URL the API expects (base64)
async function fileToDataUrl(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
  const mime = file.type || "image/png";
  return `data:${mime};base64,${b64}`;
}

export async function captionImage(file: File, hint?: string) {
  const imageBase64 = await fileToDataUrl(file);
  const r = await fetch("/api/caption", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imageBase64, hint }),
  });
  if (!r.ok) throw new Error("caption failed");
  return r.json() as Promise<{ caption: string; hashtags: string[] }>;
}

export async function scamCheck(input: string) {
  const r = await fetch("/api/scamcheck", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input }),
  });
  if (!r.ok) throw new Error("scamcheck failed");
  return r.json() as Promise<{ risk: "low"|"medium"|"high"; findings: string[] }>;
}