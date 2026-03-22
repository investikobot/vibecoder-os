import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { Lesson, Level } from "@/types";
import { DifficultyBadge } from "@/components/shared/difficulty-badge";

type Props = {
  lesson: Lesson;
  level: Level;
  isInProgress: boolean;
};

export function NextStepCard({ lesson, level, isInProgress }: Props) {
  return (
    <Link
      href={`/academy/${level.slug}/${lesson.slug}`}
      className="group block rounded-lg border-2 border-primary/20 bg-primary/5 p-6 transition-colors hover:border-primary/40 hover:bg-primary/10"
    >
      <p className="text-xs font-medium uppercase text-primary">
        {isInProgress ? "Pokračuj kde jsi skončil/a" : "Další krok"}
      </p>

      <h2 className="mt-2 text-xl font-bold">{lesson.title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        {lesson.shortDescription}
      </p>

      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="rounded bg-muted px-2 py-0.5 text-xs font-medium">
            {level.title}
          </span>
          <div className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {lesson.estimatedMinutes} min
          </div>
          <DifficultyBadge difficulty={lesson.difficulty} />
        </div>

        <div className="flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
          Pokračovat
          <ArrowRight className="h-4 w-4" />
        </div>
      </div>
    </Link>
  );
}
