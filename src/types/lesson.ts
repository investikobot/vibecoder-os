export type Lesson = {
  id: string;
  levelId: string;
  slug: string;
  order: number;
  title: string;
  shortDescription: string;
  objective: string;
  whyItMatters: string;
  mentalModel: string;
  buildTask: BuildTask;
  aiPrompts: AIPrompts;
  realityCheck: RealityCheckDefinition[];
  commonMistakes: string[];
  miniChallenge?: string;
  proUpgrade?: string;
  reflectionPrompts: ReflectionPrompts;
  summary: string[];
  estimatedMinutes: number;
  difficulty: Difficulty;
  unlockRule?: LessonUnlockRule;
};

export type BuildTask = {
  description: string;
  steps: BuildStep[];
};

export type BuildStep = {
  instruction: string;
  codeBlock?: CodeBlock;
};

export type CodeBlock = {
  label: string;
  language: string;
  code: string;
};

export type AIPrompts = {
  chatgpt: string;
  claude: string;
  tip?: string;
};

export type RealityCheckDefinition = {
  label: string;
  type: "visual" | "console" | "manual" | "code";
  hint?: string;
};

export type ReflectionPrompts = {
  understood: string;
  struggled: string;
  willUse: string;
};

export type Difficulty = "easy" | "medium" | "hard";

export type LessonUnlockRule = {
  requiresCompletedLessonIds: string[];
};

export type Challenge = {
  id: string;
  lessonId: string;
  title: string;
  brief: string;
  acceptanceCriteria: string[];
  hints?: string[];
  isRequiredForLevelCompletion: boolean;
};
