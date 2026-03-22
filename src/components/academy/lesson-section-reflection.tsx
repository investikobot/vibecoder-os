"use client";

import { useState, useTransition } from "react";
import { PenLine, Check } from "lucide-react";
import type { ReflectionPrompts, DbLessonReflection } from "@/types";
import { saveReflection } from "@/features/reflection/actions/save-reflection";

type Props = {
  lessonId: string;
  prompts: ReflectionPrompts;
  existing?: DbLessonReflection | null;
};

export function LessonSectionReflection({ lessonId, prompts, existing }: Props) {
  const [understood, setUnderstood] = useState(existing?.understood ?? "");
  const [struggled, setStruggled] = useState(existing?.struggled ?? "");
  const [willUse, setWillUse] = useState(existing?.will_use ?? "");
  const [saved, setSaved] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSave() {
    startTransition(async () => {
      await saveReflection(lessonId, understood, struggled, willUse);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  }

  const hasContent =
    understood.trim().length > 0 ||
    struggled.trim().length > 0 ||
    willUse.trim().length > 0;

  return (
    <section>
      <div className="flex items-center gap-2 text-lg font-semibold">
        <PenLine className="h-5 w-5" />
        Reflexe
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        Zapiš si, co sis z lekce odnesl/a. Reflexe je potřeba pro dokončení.
      </p>

      <div className="mt-4 space-y-4">
        <ReflectionField
          label="Co jsem pochopil/a?"
          hint={prompts.understood}
          value={understood}
          onChange={setUnderstood}
        />
        <ReflectionField
          label="Co mi nešlo?"
          hint={prompts.struggled}
          value={struggled}
          onChange={setStruggled}
        />
        <ReflectionField
          label="Co použiju ve svém projektu?"
          hint={prompts.willUse}
          value={willUse}
          onChange={setWillUse}
        />
      </div>

      <button
        onClick={handleSave}
        disabled={isPending || !hasContent}
        className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
      >
        {saved ? (
          <>
            <Check className="h-4 w-4" />
            Uloženo
          </>
        ) : isPending ? (
          "Ukládám…"
        ) : (
          "Uložit reflexi"
        )}
      </button>
    </section>
  );
}

function ReflectionField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <p className="text-xs text-muted-foreground">{hint}</p>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        className="mt-1 w-full rounded-md border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        placeholder="Napiš sem…"
      />
    </div>
  );
}
