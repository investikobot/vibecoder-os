import type { Level } from "@/types";

export const level2: Level = {
  id: "level-2",
  slug: "level-2",
  title: "Pages, Components, State",
  subtitle: "Dynamická aplikace",
  description:
    "Pochop rozdíl mezi pages a components, nauč se props, state, formuláře a základní UX rytmus.",
  order: 2,
  phase: 2,
  lessonCount: 6,
  estimatedHours: 6,
  unlockRule: {
    requiresCompletedLevelIds: ["level-0", "level-1"],
  },
};
