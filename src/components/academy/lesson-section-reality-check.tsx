"use client";

import { useTransition } from "react";
import { CheckCircle2, Circle, HelpCircle } from "lucide-react";
import type { RealityCheckDefinition, DbRealityCheckProgress } from "@/types";
import { toggleRealityCheck } from "@/features/reality-check/actions/toggle-check";

type Props = {
  lessonId: string;
  checks: RealityCheckDefinition[];
  progress: DbRealityCheckProgress[];
};

export function LessonSectionRealityCheck({ lessonId, checks, progress }: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Reality Check</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Ověř si, že jsi opravdu pochopil/a. Všechny body musí být splněné pro dokončení lekce.
      </p>

      <div className="mt-4 space-y-2">
        {checks.map((check, index) => {
          const isChecked = progress.some(
            (p) => p.check_index === index && p.is_checked
          );
          return (
            <RealityCheckItem
              key={index}
              lessonId={lessonId}
              index={index}
              check={check}
              isChecked={isChecked}
            />
          );
        })}
      </div>
    </section>
  );
}

function RealityCheckItem({
  lessonId,
  index,
  check,
  isChecked,
}: {
  lessonId: string;
  index: number;
  check: RealityCheckDefinition;
  isChecked: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  function handleToggle() {
    startTransition(async () => {
      await toggleRealityCheck(lessonId, index, !isChecked);
    });
  }

  return (
    <div className="rounded-lg border p-3">
      <button
        onClick={handleToggle}
        disabled={isPending}
        className="flex w-full items-start gap-3 text-left"
      >
        {isChecked ? (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
        ) : (
          <Circle className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
        )}
        <span className={`text-sm ${isChecked ? "text-muted-foreground line-through" : ""}`}>
          {check.label}
        </span>
      </button>
      {check.hint && !isChecked && (
        <div className="mt-2 ml-8 flex items-start gap-2 text-xs text-muted-foreground">
          <HelpCircle className="mt-0.5 h-3 w-3 shrink-0" />
          {check.hint}
        </div>
      )}
    </div>
  );
}
