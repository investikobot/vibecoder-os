import type { Level, Lesson, DbLessonProgress } from "@/types";
import { getLessonsByLevel } from "./get-lessons-by-level";

type NextLessonResult = {
  lesson: Lesson;
  level: Level;
} | null;

export function getNextLesson(
  levels: Level[],
  progress: DbLessonProgress[]
): NextLessonResult {
  const completedIds = new Set(
    progress.filter((p) => p.status === "completed").map((p) => p.lesson_id)
  );
  const inProgressIds = new Set(
    progress.filter((p) => p.status === "in_progress").map((p) => p.lesson_id)
  );

  // First try to find an in-progress lesson
  for (const level of levels) {
    const lessons = getLessonsByLevel(level.id);
    for (const lesson of lessons) {
      if (inProgressIds.has(lesson.id)) {
        return { lesson, level };
      }
    }
  }

  // Then find first not-started lesson
  for (const level of levels) {
    const lessons = getLessonsByLevel(level.id);
    for (const lesson of lessons) {
      if (!completedIds.has(lesson.id)) {
        return { lesson, level };
      }
    }
  }

  return null;
}
