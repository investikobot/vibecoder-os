import Link from "next/link";
import { Lock } from "lucide-react";
import type { LevelProgress, Level } from "@/types";
import { StatusBadge } from "@/components/shared/status-badge";

type Props = {
  level: Level;
  progress: LevelProgress;
  isLocked: boolean;
};

export function LevelProgressRow({ level, progress, isLocked }: Props) {
  const status = progress.isComplete
    ? "completed"
    : progress.inProgressLessons > 0 || progress.completedLessons > 0
      ? "in_progress"
      : "not_started";

  const content = (
    <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-bold">
        {level.phase}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium">{level.title}</p>
          <StatusBadge status={status} />
          {isLocked && <Lock className="h-3.5 w-3.5 text-muted-foreground/40" />}
        </div>

        {/* Progress bar */}
        <div className="mt-2 flex items-center gap-2">
          <div className="h-1.5 flex-1 rounded-full bg-muted">
            <div
              className="h-1.5 rounded-full bg-primary transition-all"
              style={{ width: `${progress.percentComplete}%` }}
            />
          </div>
          <span className="shrink-0 text-xs text-muted-foreground">
            {progress.completedLessons}/{progress.totalLessons}
          </span>
        </div>
      </div>
    </div>
  );

  if (isLocked) {
    return <div className="opacity-60">{content}</div>;
  }

  return (
    <Link href={`/academy/${level.slug}`} className="block hover:opacity-80 transition-opacity">
      {content}
    </Link>
  );
}
