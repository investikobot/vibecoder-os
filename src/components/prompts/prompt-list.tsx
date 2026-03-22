"use client";

import { useState, useTransition } from "react";
import { Plus } from "lucide-react";
import type { DbSavedPrompt } from "@/types";
import type { PromptTemplate } from "@/data/prompt-templates";
import { deletePrompt } from "@/features/prompts/actions/delete-prompt";
import { PromptCard } from "./prompt-card";
import { PromptEditor } from "./prompt-editor";
import { PromptTemplateCard } from "./prompt-template-card";
import { EmptyState } from "@/components/shared/empty-state";

type Props = {
  prompts: DbSavedPrompt[];
  templates: PromptTemplate[];
};

export function PromptList({ prompts, templates }: Props) {
  const [activeTab, setActiveTab] = useState<"saved" | "templates">("saved");
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<DbSavedPrompt | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleNew() {
    setEditingPrompt(null);
    setEditorOpen(true);
  }

  function handleEdit(prompt: DbSavedPrompt) {
    setEditingPrompt(prompt);
    setEditorOpen(true);
  }

  function handleClose() {
    setEditorOpen(false);
    setEditingPrompt(null);
  }

  function handleDelete(promptId: string) {
    if (!confirm("Opravdu smazat prompt?")) return;
    startTransition(async () => {
      await deletePrompt(promptId);
    });
  }

  return (
    <div className="space-y-4">
      {/* Taby */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 rounded-lg border bg-muted/50 p-1">
          <button
            onClick={() => setActiveTab("saved")}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === "saved"
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Moje prompty ({prompts.length})
          </button>
          <button
            onClick={() => setActiveTab("templates")}
            className={`rounded-md px-4 py-1.5 text-sm font-medium transition-colors ${
              activeTab === "templates"
                ? "bg-background shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Šablony ({templates.length})
          </button>
        </div>

        {activeTab === "saved" && (
          <button
            onClick={handleNew}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            Nový prompt
          </button>
        )}
      </div>

      {/* Editor */}
      {editorOpen && (
        <PromptEditor prompt={editingPrompt} onClose={handleClose} />
      )}

      {/* Obsah */}
      {activeTab === "saved" ? (
        prompts.length === 0 && !editorOpen ? (
          <EmptyState
            title="Zatím žádné uložené prompty"
            description="Ukládej si prompty, které fungují — příště je nebudeš psát znovu."
            action={
              <button
                onClick={handleNew}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Uložit první prompt
              </button>
            }
          />
        ) : (
          <div className="space-y-2">
            {prompts.map((prompt) => (
              <PromptCard
                key={prompt.id}
                prompt={prompt}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {templates.map((template) => (
            <PromptTemplateCard key={template.id} template={template} />
          ))}
        </div>
      )}
    </div>
  );
}
