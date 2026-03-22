"use client";

import { Trash2, FileText } from "lucide-react";
import type { DbWorkspaceNote } from "@/types";
import { formatRelativeTime } from "@/lib/utils";

type Props = {
  note: DbWorkspaceNote;
  onEdit: (note: DbWorkspaceNote) => void;
  onDelete: (noteId: string) => void;
};

export function NoteCard({ note, onEdit, onDelete }: Props) {
  const preview =
    note.content.length > 120
      ? note.content.slice(0, 120) + "…"
      : note.content || "Prázdná poznámka";

  return (
    <div className="group relative rounded-lg border bg-card p-4 transition-colors hover:bg-muted/30">
      <button
        onClick={() => onEdit(note)}
        className="w-full text-left"
      >
        <div className="flex items-start gap-3">
          <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1">
            <p className="font-medium">{note.title}</p>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {preview}
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <span>{formatRelativeTime(note.updated_at)}</span>
              {note.lesson_id && (
                <span className="rounded bg-muted px-1.5 py-0.5">
                  {note.lesson_id}
                </span>
              )}
            </div>
          </div>
        </div>
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(note.id);
        }}
        className="absolute right-3 top-3 hidden rounded p-1 text-muted-foreground hover:bg-destructive/10 hover:text-destructive group-hover:block"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
