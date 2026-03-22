import { Clock } from "lucide-react";
import type { Lesson, DbLessonProgress } from "@/types";
import { StatusBadge } from "@/components/shared/status-badge";
import { DifficultyBadge } from "@/components/shared/difficulty-badge";

type Props = {
  lesson: Lesson;
  levelTitle: string;
  progress?: DbLessonProgress | null;
};

export function LessonSectionHeader({ lesson, levelTitle, progress }: Props) {
  const status = progress?.status ?? "not_started";

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold tracking-tight">{lesson.title}</h1>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">{levelTitle}</span>
        <span className="text-muted-foreground">·</span>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          {lesson.estimatedMinutes} min
        </div>
        <DifficultyBadge difficulty={lesson.difficulty} />
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
