import { getLessonBySlug as getLesson } from "@/data/lessons";
import type { Lesson } from "@/types";

export function getLessonBySlug(
  levelSlug: string,
  lessonSlug: string
): Lesson | undefined {
  return getLesson(levelSlug, lessonSlug);
}
