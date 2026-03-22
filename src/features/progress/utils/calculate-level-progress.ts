import type { Level, DbLessonProgress, LevelProgress } from "@/types";
import { getLessonsByLevel } from "@/features/academy/utils/get-lessons-by-level";

export function calculateLevelProgress(
  level: Level,
  lessonProgress: DbLessonProgress[]
): LevelProgress {
  const lessons = getLessonsByLevel(level.id);
  const totalLessons = lessons.length;

  const levelProgress = lessonProgress.filter(
    (lp) => lp.level_id === level.id
  );

  const completedLessons = levelProgress.filter(
    (lp) => lp.status === "completed"
  ).length;

  const inProgressLessons = levelProgress.filter(
    (lp) => lp.status === "in_progress"
  ).length;

  const percentComplete =
    totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return {
    levelId: level.id,
    totalLessons,
    completedLessons,
    inProgressLessons,
    percentComplete,
    isComplete: completedLessons === totalLessons && totalLessons > 0,
  };
}
