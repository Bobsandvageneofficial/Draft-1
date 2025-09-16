import React, { useMemo, useState } from "react";
import { captionImage } from "../lib/ai";

export default function MemeStudio() {
  const [file, setFile] = useState<File | undefined>();
  const [hint, setHint] = useState("");
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : undefined), [file]);

  async function run() {
    if (!file) return alert("Upload an image first.");
    setLoading(true);
    try {
      const res = await captionImage(file, hint);
      setCaption(res.caption);
      setHashtags(res.hashtags || []);
    } catch {
      setCaption("Uncle is busy sipping chai—try again.");
      setHashtags([]);
    } finally {
      setLoading(false);
    }
  }

  function copyAll() {
    const text = caption + "\n\n" + hashtags.join(" ");
    navigator.clipboard.writeText(text);
    alert("Copied caption + hashtags");
  }

  return (
    <section className="rounded-2xl border p-6 bg-white/50 dark:bg-neutral-900/50">
      <h3 className="text-lg font-bold">AI Meme Studio</h3>
      <div className="mt-4 grid md:grid-cols-2 gap-6">
        <div>
          <label className="text-sm">Upload image</label>
          <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0])} className="mt-1" />
          {previewUrl && <img src={previewUrl} alt="preview" className="mt-3 rounded-xl border max-h-72 object-contain" />}
          <div className="mt-3">
            <label className="text-sm">Hint / vibe (optional)</label>
            <input
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              className="w-full mt-1 px-3 py-2 border rounded-xl"
              placeholder="e.g., Solana summer, Bond style"
            />
          </div>
          <button onClick={run} disabled={loading} className="mt-3 px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">
            {loading ? "Thinking…" : "AI Caption + Hashtags"}
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <div className="text-sm opacity-70">Caption</div>
            <div className="mt-1 p-3 rounded-xl border bg-white/60 dark:bg-neutral-900/60 min-h-[76px]">{caption}</div>
          </div>
          <div>
            <div className="text-sm opacity-70">Hashtags</div>
            <div className="mt-1 flex flex-wrap gap-2">
              {hashtags.map((h, i) => (
                <span key={i} className="px-2 py-1 text-xs rounded-lg border">{h}</span>
              ))}
            </div>
          </div>
          <button onClick={copyAll} className="px-3 py-2 rounded-lg border">Copy</button>
        </div>
      </div>
    </section>
  );
}