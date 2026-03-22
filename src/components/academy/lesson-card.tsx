import Link from "next/link";
import { Clock, Lock } from "lucide-react";
import type { Lesson, DbLessonProgress } from "@/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { DifficultyBadge } from "@/components/shared/difficulty-badge";

type LessonCardProps = {
  lesson: Lesson;
  levelSlug: string;
  progress?: DbLessonProgress;
  isLocked?: boolean;
};

export function LessonCard({ lesson, levelSlug, progress, isLocked }: LessonCardProps) {
  const status = progress?.status ?? "not_started";

  if (isLocked) {
    return (
      <div className="flex items-center gap-4 rounded-lg border bg-card p-4 opacity-60">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
          {lesson.order}
        </div>
        <div className="flex-1">
          <p className="font-medium text-muted-foreground">{lesson.title}</p>
          <p className="text-sm text-muted-foreground/60">{lesson.shortDescription}</p>
        </div>
        <Lock className="h-4 w-4 text-muted-foreground/40" />
      </div>
    );
  }

  return (
    <Link
      href={`/academy/${levelSlug}/${lesson.slug}`}
      className="flex items-center gap-4 rounded-lg border bg-card p-4 transition-colors hover:bg-muted/50"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
        {lesson.order}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-medium">{lesson.title}</p>
        <p className="truncate text-sm text-muted-foreground">
          {lesson.shortDescription}
        </p>
      </div>
      <div className="hidden shrink-0 items-center gap-2 sm:flex">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="h-3 w-3" />
          {lesson.estimatedMinutes} min
        </div>
        <DifficultyBadge difficulty={lesson.difficulty} />
        <StatusBadge status={status} />
      </div>
    </Link>
  );
}
