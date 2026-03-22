import type { Level, DbLessonProgress } from "@/types";
import { calculateLevelProgress } from "./calculate-level-progress";

/**
 * Vypočítá aktuální transformační fázi uživatele (0–4).
 *
 * Fáze 0: Nula → Orientace (žádný level dokončen)
 * Fáze 1: Orientace → Build (Level 0 dokončen)
 * Fáze 2: Build → Funkční app (Level 1 dokončen)
 * Fáze 3: Funkční → Online (Level 2 dokončen)
 * Fáze 4: Online → Opakovatel (Level 3+ dokončen)
 *
 * Jednoduchá logika: fáze = počet kompletně dokončených levelů,
 * max 4. Počítáme jen levely, kde je phase <= 4.
 */
export function calculateTransformationPhase(
  levels: Level[],
  lessonProgress: DbLessonProgress[]
): number {
  let completedLevels = 0;

  for (const level of levels) {
    const progress = calculateLevelProgress(level, lessonProgress);
    if (progress.isComplete) {
      completedLevels++;
    }
  }

  return Math.min(completedLevels, 4);
}

/**
 * Vrátí popis fáze pro zobrazení na dashboardu.
 */
export function getPhaseInfo(phase: number): {
  label: string;
  description: string;
} {
  const PHASES = [
    {
      label: "Orientace",
      description: "Poznáváš, co je vibe coding a jak fungovat s AI.",
    },
    {
      label: "První build",
      description: "Umíš založit projekt a postavit první stránku.",
    },
    {
      label: "Funkční app",
      description: "Zvládáš state, formuláře a dynamické chování.",
    },
    {
      label: "Online",
      description: "Umíš debugovat, refaktorovat a nasadit projekt.",
    },
    {
      label: "Opakovatel",
      description: "Umíš začít další projekt bez návodu. Máš systém.",
    },
  ];

  return PHASES[phase] ?? PHASES[0];
}
