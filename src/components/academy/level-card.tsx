import Link from "next/link";
import { Lock } from "lucide-react";
import type { Level, DbLessonProgress } from "@/types";
import { LevelProgressBar } from "./level-progress-bar";

type LevelCardProps = {
  level: Level;
  lessonProgress: DbLessonProgress[];
  isLocked?: boolean;
};

export function LevelCard({ level, lessonProgress, isLocked }: LevelCardProps) {
  const completed = lessonProgress.filter((p) => p.status === "completed").length;

  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Fáze {level.phase}
          </p>
          <h3 className="mt-1 text-lg font-semibold">{level.title}</h3>
          <p className="text-sm text-muted-foreground">{level.subtitle}</p>
        </div>
        {isLocked && <Lock className="h-4 w-4 text-muted-foreground/40" />}
      </div>

      <p className="mt-3 text-sm text-muted-foreground">{level.description}</p>

      <div className="mt-4">
        <LevelProgressBar completed={completed} total={level.lessonCount} />
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>~{level.estimatedHours} h</span>
        <span>{level.lessonCount} lekcí</span>
      </div>

      {isLocked ? (
        <div className="mt-4 w-full rounded-md bg-muted px-4 py-2 text-center text-sm text-muted-foreground">
          Zamčeno
        </div>
      ) : (
        <Link
          href={`/academy/${level.slug}`}
          className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          {completed > 0 ? "Pokračovat" : "Začít"}
        </Link>
      )}
    </div>
  );
}
