import type { Level } from "@/types";
import { level0 } from "./level-0";
import { level1 } from "./level-1";
import { level2 } from "./level-2";

const levels: Level[] = [level0, level1, level2];

export function getAllLevels(): Level[] {
  return [...levels].sort((a, b) => a.order - b.order);
}

export function getLevelBySlug(slug: string): Level | undefined {
  return levels.find((l) => l.slug === slug);
}

export function getLevelById(id: string): Level | undefined {
  return levels.find((l) => l.id === id);
}
