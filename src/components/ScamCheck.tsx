import React, { useState } from "react";
import { scamCheck } from "../lib/ai";

export default function ScamCheck() {
  const [text, setText] = useState("");
  const [risk, setRisk] = useState<"low" | "medium" | "high" | "">("");
  const [findings, setFindings] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  async function run() {
    const input = text.trim();
    if (!input) return;
    setLoading(true);
    try {
      const res = await scamCheck(input);
      setRisk(res.risk);
      setFindings(res.findings || []);
    } catch {
      setRisk("");
      setFindings(["Could not analyze. Try again."]);
    } finally {
      setLoading(false);
    }
  }

  const badge = risk ? (
    <span className={
      "px-2 py-1 text-xs rounded-md " +
      (risk === "high" ? "bg-red-600 text-white" :
       risk === "medium" ? "bg-yellow-500 text-black" :
       "bg-green-600 text-white")
    }>
      {risk.toUpperCase()}
    </span>
  ) : null;

  return (
    <section className="rounded-2xl border p-6 bg-white/50 dark:bg-neutral-900/50">
      <h3 className="text-lg font-bold">Scam Check</h3>
      <p className="text-sm opacity-80 mt-1">Paste a contract, DM, or link. We'll flag common red flags. Always verify on-chain.</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        className="w-full mt-3 px-3 py-2 border rounded-xl"
        placeholder="e.g., 'Send 1 SOL, get 2 back' or a contract address"
      />
      <div className="mt-3 flex items-center gap-2">
        <button onClick={run} disabled={loading} className="px-4 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black">
          {loading ? "Checking…" : "Run Scam Check"}
        </button>
        {badge}
      </div>
      <ul className="mt-3 list-disc pl-6 text-sm">
        {findings.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </section>
  );
}