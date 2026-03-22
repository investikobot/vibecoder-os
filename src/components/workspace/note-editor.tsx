"use client";

import { useState, useTransition } from "react";
import { X } from "lucide-react";
import type { DbWorkspaceNote } from "@/types";
import { createNote } from "@/features/workspace/actions/create-note";
import { updateNote } from "@/features/workspace/actions/update-note";

type Props = {
  note?: DbWorkspaceNote | null;
  onClose: () => void;
};

export function NoteEditor({ note, onClose }: Props) {
  const isEditing = !!note;
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [lessonId, setLessonId] = useState(note?.lesson_id ?? "");
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    startTransition(async () => {
      if (isEditing) {
        await updateNote(note!.id, title, content, lessonId || undefined);
      } else {
        await createNote(title, content, lessonId || undefined);
      }
      onClose();
    });
  }

  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">
          {isEditing ? "Upravit poznámku" : "Nová poznámka"}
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
            placeholder="Název poznámky"
            className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Obsah</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Zapiš si poznámku…"
            rows={6}
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div>
          <label className="text-sm font-medium">
            Patří k lekci <span className="text-muted-foreground">(volitelné)</span>
          </label>
          <input
            value={lessonId}
            onChange={(e) => setLessonId(e.target.value)}
            placeholder="např. l0-what-is-vibe-coder"
            className="mt-1 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <button
          onClick={handleSave}
          disabled={isPending}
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
