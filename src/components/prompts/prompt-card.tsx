"use client";

import { Star, Trash2 } from "lucide-react";
import type { DbSavedPrompt } from "@/types";
import { formatRelativeTime } from "@/lib/utils";

type Props = {
  prompt: DbSavedPrompt;
  onEdit: (prompt: DbSavedPrompt) => void;
  onDelete: (promptId: string) => void;
};

const CATEGORY_LABELS: Record<string, string> = {
  scaffold: "Scaffold",
  debug: "Debug",
  refactor: "Refactor",
  explain: "Explain",
  other: "Ostatní",
};

export function PromptCard({ prompt, onEdit, onDelete }: Props) {
  const preview =
    prompt.prompt_text.length > 100
      ? prompt.prompt_text.slice(0, 100) + "…"
      : prompt.prompt_text;

  return (
    <div className="group relative rounded-lg border bg-card p-4 transition-colors hover:bg-muted/30">
      <button onClick={() => onEdit(prompt)} className="w-full text-left">
        <div className="flex items-start justify-between gap-2">
          <p className="font-medium">{prompt.title}</p>
          {prompt.is_favorite && (
            <Star className="h-4 w-4 shrink-0 fill-yellow-400 text-yellow-400" />
          )}
        </div>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
          {preview}
        </p>
        <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
          {prompt.category && (
            <span className="rounded bg-muted px-1.5 py-0.5 font-medium">
              {CATEGORY_LABELS[prompt.category] ?? prompt.category}
            </span>
          )}
          <span>{formatRelativeTime(prompt.updated_at)}</span>
        </div>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(prompt.id);
        }}
        className="absolute right-3 top-3 hidden rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive group-hover:block"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
