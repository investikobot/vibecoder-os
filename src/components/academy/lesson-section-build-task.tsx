import { Wrench } from "lucide-react";
import type { BuildTask } from "@/types";
import { CodeBlock } from "./code-block";

type Props = { task: BuildTask };

export function LessonSectionBuildTask({ task }: Props) {
  return (
    <section>
      <div className="flex items-center gap-2 text-lg font-semibold">
        <Wrench className="h-5 w-5" />
        Build Task
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{task.description}</p>

      <ol className="mt-4 space-y-4">
        {task.steps.map((step, i) => (
          <li key={i} className="space-y-2">
            <div className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed">{step.instruction}</p>
            </div>
            {step.codeBlock && <CodeBlock block={step.codeBlock} />}
          </li>
        ))}
      </ol>
    </section>
  );
}
