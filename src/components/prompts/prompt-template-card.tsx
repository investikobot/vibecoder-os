"use client";

import { useState } from "react";
import { Copy, Check, Info, BookOpen } from "lucide-react";
import type { PromptTemplate } from "@/data/prompt-templates";

type Props = {
  template: PromptTemplate;
};

export function PromptTemplateCard({ template }: Props) {
  const [activeVariant, setActiveVariant] = useState<"chatgpt" | "claude">("chatgpt");
  const [showTip, setShowTip] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentText =
    activeVariant === "chatgpt"
      ? template.variants.chatgpt
      : template.variants.claude;

  async function handleCopy() {
    await navigator.clipboard.writeText(currentText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-muted-foreground" />
            <p className="font-medium">{template.title}</p>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {template.description}
          </p>
        </div>
        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
          {template.category}
        </span>
      </div>

      {/* Variant toggle */}
      <div className="mt-3 flex gap-1 rounded-md border bg-muted/50 p-0.5">
        <button
          onClick={() => { setActiveVariant("chatgpt"); setShowTip(false); }}
          className={`flex-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
            activeVariant === "chatgpt" && !showTip
              ? "bg-background shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          ChatGPT
        </button>
        <button
          onClick={() => { setActiveVariant("claude"); setShowTip(false); }}
          className={`flex-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
            activeVariant === "claude" && !showTip
              ? "bg-background shadow-sm"
              : "text-muted-foreground"
          }`}
        >
          Claude
        </button>
        <button
          onClick={() => setShowTip(!showTip)}
          className={`flex-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
            showTip ? "bg-background shadow-sm" : "text-muted-foreground"
          }`}
        >
          Tip
        </button>
      </div>

      {/* Content */}
      <div className="mt-2 rounded-md bg-muted/30 p-3">
        {showTip ? (
          <div className="flex gap-2">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
            <p className="text-xs leading-relaxed">{template.tip}</p>
          </div>
        ) : (
          <>
            <pre className="whitespace-pre-wrap text-xs leading-relaxed">
              {currentText}
            </pre>
            <button
              onClick={handleCopy}
              className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
            >
              {copied ? (
                <><Check className="h-3 w-3" /> Zkopírováno</>
              ) : (
                <><Copy className="h-3 w-3" /> Kopírovat</>
              )}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
