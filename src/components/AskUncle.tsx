import React, { useState } from "react";
import { askUncle } from "../lib/ai";

type Msg = { role: "user" | "assistant"; content: string };

export default function AskUncle() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: "assistant", content: "Uncle here. Ask me anything about $BOBS (not financial advice)." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const { reply } = await askUncle(next.map(m => ({ role: m.role, content: m.content })));
      setMessages(n => [...n, { role: "assistant", content: reply }]);
    } catch {
      setMessages(n => [...n, { role: "assistant", content: "Hmm… chai spilled. Try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border p-6 bg-white/50 dark:bg-neutral-900/50">
      <h3 className="text-lg font-bold">Ask Uncle (AI Chat)</h3>
      <div className="mt-4 space-y-3 max-h-[420px] overflow-auto pr-2">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "text-right" : "text-left"}>
            <div className={"inline-block px-3 py-2 rounded-2xl " + (m.role === "user" ? "bg-blue-600 text-white" : "bg-black/5 dark:bg-white/10")}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div className="text-sm opacity-70">Uncle is thinking…</div>}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={2}
          placeholder="Type your question…"
          className="flex-1 px-3 py-2 border rounded-xl"
        />
        <button onClick={send} className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black" disabled={loading}>
          Send
        </button>
      </div>
      <p className="mt-2 text-xs opacity-70">Not financial advice. DYOR & verify contracts.</p>
    </section>
  );
}