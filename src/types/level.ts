export type Level = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  order: number;
  phase: number;
  lessonCount: number;
  estimatedHours: number;
  unlockRule?: {
    requiresCompletedLevelIds?: string[];
  };
};
