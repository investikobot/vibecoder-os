"use client";

import { useTransition } from "react";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { markLessonComplete } from "@/features/progress/actions/mark-lesson-complete";

type Props = {
  lessonId: string;
  levelId: string;
  totalRealityChecks: number;
  realityCheckDone: boolean;
  reflectionDone: boolean;
  isCompleted: boolean;
};

export function CompletionBar({
  lessonId,
  levelId,
  totalRealityChecks,
  realityCheckDone,
  reflectionDone,
  isCompleted,
}: Props) {
  const [isPending, startTransition] = useTransition();
  const canComplete = realityCheckDone && reflectionDone && !isCompleted;

  function handleComplete() {
    startTransition(async () => {
      try {
        await markLessonComplete(lessonId, levelId, totalRealityChecks);
      } catch (err) {
        // Guard odmítl — UI by mělo být konzistentní, ale pro jistotu
        console.error(err);
      }
    });
  }

  if (isCompleted) {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950/30">
        <CheckCircle2 className="h-5 w-5 text-green-600" />
        <span className="text-sm font-medium text-green-800 dark:text-green-400">
          Lekce dokončena
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <p className="text-sm font-medium">Pro dokončení lekce potřebuješ:</p>

      <div className="space-y-2">
        <CompletionCheck done={realityCheckDone} label="Všechny Reality Check body zaškrtnuté" />
        <CompletionCheck done={reflectionDone} label="Reflexe vyplněná (min. 1 pole)" />
      </div>

      <button
        onClick={handleComplete}
        disabled={!canComplete || isPending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Dokončuji…
          </>
        ) : (
          "Označit jako dokončené"
        )}
      </button>
    </div>
  );
}

function CompletionCheck({ done, label }: { done: boolean; label: string }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      {done ? (
        <CheckCircle2 className="h-4 w-4 text-green-600" />
      ) : (
        <Circle className="h-4 w-4 text-muted-foreground" />
      )}
      <span className={done ? "text-green-800 dark:text-green-400" : "text-muted-foreground"}>
        {label}
      </span>
    </div>
  );
}
