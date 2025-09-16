import React, { useState } from "react";
import AskUncle from "../components/AskUncle";
import MemeStudio from "../components/MemeStudio";
import ScamCheck from "../components/ScamCheck";
import { Layout } from '../components/Layout';

type Tab = "ask" | "meme" | "scam";

export default function AiLab() {
  const [tab, setTab] = useState<Tab>("ask");

  return (
    <Layout>
    <div className="max-w-screen-xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold">AI Lab</h1>
      <div className="mt-4 flex items-center gap-2">
        <TabBtn active={tab === "ask"} onClick={() => setTab("ask")}>Ask Uncle</TabBtn>
        <TabBtn active={tab === "meme"} onClick={() => setTab("meme")}>Meme Studio</TabBtn>
        <TabBtn active={tab === "scam"} onClick={() => setTab("scam")}>Scam Check</TabBtn>
      </div>

      <div className="mt-6 space-y-6">
        {tab === "ask" && <AskUncle />}
        {tab === "meme" && <MemeStudio />}
        {tab === "scam" && <ScamCheck />}
      </div>
    </div>
            </Layout>
  );

}

function TabBtn({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={
        "px-3 py-2 rounded-xl border text-sm " +
        (active ? "bg-black text-white dark:bg-white dark:text-black" : "hover:bg-black/5 dark:hover:bg-white/10")
      }
    >
      {children}
    </button>
  );
}