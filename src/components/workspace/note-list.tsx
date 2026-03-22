"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import type { DbWorkspaceNote } from "@/types";
import { deleteNote } from "@/features/workspace/actions/delete-note";
import { NoteCard } from "./note-card";
import { NoteEditor } from "./note-editor";
import { EmptyState } from "@/components/shared/empty-state";

type Props = {
  notes: DbWorkspaceNote[];
};

export function NoteList({ notes }: Props) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<DbWorkspaceNote | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleNew() {
    setEditingNote(null);
    setEditorOpen(true);
  }

  function handleEdit(note: DbWorkspaceNote) {
    setEditingNote(note);
    setEditorOpen(true);
  }

  function handleClose() {
    setEditorOpen(false);
    setEditingNote(null);
  }

  function handleDelete(noteId: string) {
    if (!confirm("Opravdu smazat poznámku?")) return;
    startTransition(async () => {
      await deleteNote(noteId);
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {notes.length} {notes.length === 1 ? "poznámka" : notes.length < 5 ? "poznámky" : "poznámek"}
        </p>
        <button
          onClick={handleNew}
          className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Nová poznámka
        </button>
      </div>

      {editorOpen && (
        <NoteEditor note={editingNote} onClose={handleClose} />
      )}

      {notes.length === 0 && !editorOpen ? (
        <EmptyState
          title="Zatím žádné poznámky"
          description="Zapiš si postřehy z lekcí, kousky kódu nebo vlastní prompty."
          action={
            <button
              onClick={handleNew}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Vytvořit první poznámku
            </button>
          }
        />
      ) : (
        <div className="space-y-2">
          {notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}
