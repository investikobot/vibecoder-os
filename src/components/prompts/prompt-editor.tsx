"use client";

import { useState, useTransition } from "react";
import { X } from "lucide-react";
import type { DbSavedPrompt } from "@/types";
import { savePrompt } from "@/features/prompts/actions/save-prompt";
import { PROMPT_CATEGORIES } from "@/lib/constants";

type Props = {
  prompt?: DbSavedPrompt | null;
  onClose: () => void;
};

export function PromptEditor({ prompt, onClose }: Props) {
  const isEditing = !!prompt;
  const [title, setTitle] = useState(prompt?.title ?? "");
  const [text, setText] = useState(prompt?.prompt_text ?? "");
  const [category, setCategory] = useState(prompt?.category ?? "");
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    if (!title.trim() || !text.trim()) return;
    startTransition(async () => {
      await savePrompt(title, text, category, prompt?.id);
      onClose();
    });
  }

  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          {isEditing ? "Upravit prompt" : "Nový prompt"}
        </h3>
        <button
          onClick={onClose}
          className="rounded p-1 text-muted-foreground hover:bg-muted"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 space-y-3">
        <div>
          <label className="text-sm font-medium">Název</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Např. 'Nová React komponenta'"
            className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Prompt</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Napiš prompt, který chceš uložit…"
            rows={6}
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm font-mono placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Kategorie</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="">Bez kategorie</option>
            {PROMPT_CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleSave}
          disabled={isPending || !title.trim() || !text.trim()}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
        >
          {isPending ? "Ukládám…" : "Uložit"}
        </button>
        <button
          onClick={onClose}
          className="rounded-md border px-4 py-2 text-sm text-muted-foreground hover:bg-muted"
        >
          Zrušit
        </button>
      </div>
    </div>
  );
}
