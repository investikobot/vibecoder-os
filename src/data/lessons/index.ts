import type { Lesson } from "@/types";

// Level 0 lessons
import { lesson as whatIsVibeCoder } from "./level-0/what-is-vibe-coder";
import { lesson as workingWithAi } from "./level-0/working-with-ai";
import { lesson as givingContext } from "./level-0/giving-context";
import { lesson as writingGoodPrompts } from "./level-0/writing-good-prompts";
import { lesson as spottingHallucinations } from "./level-0/spotting-hallucinations";
import { lesson as settingUpWorkflow } from "./level-0/setting-up-workflow";

const allLessons: Lesson[] = [
  // Level 0
  whatIsVibeCoder,
  workingWithAi,
  givingContext,
  writingGoodPrompts,
  spottingHallucinations,
  settingUpWorkflow,
  // Level 1 — přidáme ve Sprint 2
  // Level 2 — přidáme ve Sprint 2
];

export function getAllLessons(): Lesson[] {
  return [...allLessons].sort((a, b) => a.order - b.order);
}

export function getLessonsByLevel(levelId: string): Lesson[] {
  return allLessons
    .filter((l) => l.levelId === levelId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonById(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}

export function getLessonBySlug(
  levelSlug: string,
  lessonSlug: string
): Lesson | undefined {
  return allLessons.find(
    (l) => l.levelId === levelSlug && l.slug === lessonSlug
  );
}
