"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type { CodeBlock as CodeBlockType } from "@/types";

type CodeBlockProps = {
  block: CodeBlockType;
};

export function CodeBlock({ block }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(block.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="my-3 rounded-lg border bg-muted/50">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <span className="text-xs font-medium text-muted-foreground">
          {block.label}
        </span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded px-2 py-1 text-xs text-muted-foreground hover:bg-muted"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3" />
              Zkopírováno
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              Kopírovat
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm">
        <code className="font-mono">{block.code}</code>
      </pre>
    </div>
  );
}
