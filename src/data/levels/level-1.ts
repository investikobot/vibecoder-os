import type { Level } from "@/types";

export const level1: Level = {
  id: "level-1",
  slug: "level-1",
  title: "Mini App Starter",
  subtitle: "Tvoje první aplikace",
  description:
    "Založ projekt, zorientuj se ve složkách, postav první stránku a základní UI komponenty.",
  order: 1,
  phase: 1,
  lessonCount: 7,
  estimatedHours: 5,
  unlockRule: {
    requiresCompletedLevelIds: ["level-0"],
  },
};
