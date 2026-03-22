"use client";

import { useState } from "react";
import { Bot, Copy, Check, Info } from "lucide-react";
import type { AIPrompts } from "@/types";

type Props = { prompts: AIPrompts };

const TABS = [
  { key: "chatgpt", label: "ChatGPT" },
  { key: "claude", label: "Claude" },
  { key: "tip", label: "Tip: Kdy co použít" },
] as const;

export function LessonSectionAiCollab({ prompts }: Props) {
  const [activeTab, setActiveTab] = useState<string>("chatgpt");
  const [copied, setCopied] = useState(false);

  const currentText =
    activeTab === "chatgpt"
      ? prompts.chatgpt
      : activeTab === "claude"
        ? prompts.claude
        : prompts.tip ?? "";

  async function handleCopy() {
    await navigator.clipboard.writeText(currentText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section>
      <div className="flex items-center gap-2 text-lg font-semibold">
        <Bot className="h-5 w-5" />
        AI Collaboration
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Vyzkoušej tyto prompty v příslušném nástroji.
      </p>

      {/* Taby */}
      <div className="mt-4 flex gap-1 rounded-lg border bg-muted/50 p-1">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Obsah */}
      <div className="mt-3 rounded-lg border bg-muted/30 p-4">
        {activeTab === "tip" ? (
          <div className="flex gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-500" />
            <p className="text-sm leading-relaxed">{currentText}</p>
          </div>
        ) : (
          <>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed">
              {currentText}
            </pre>
            <button
              onClick={handleCopy}
              className="mt-3 flex items-center gap-1 rounded px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-muted"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" /> Zkopírováno
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" /> Kopírovat prompt
                </>
              )}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
