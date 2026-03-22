import { getLessonsByLevel as getLessons } from "@/data/lessons";
import type { Lesson } from "@/types";

export function getLessonsByLevel(levelId: string): Lesson[] {
  return getLessons(levelId);
}
