export type DbProfile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  current_level: string;
  current_phase: number;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
};

export type DbLessonProgress = {
  id: string;
  user_id: string;
  lesson_id: string;
  level_id: string;
  status: "not_started" | "in_progress" | "completed";
  started_at: string | null;
  completed_at: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type DbChallengeProgress = {
  id: string;
  user_id: string;
  challenge_id: string;
  lesson_id: string;
  status: "not_started" | "attempted" | "completed";
  reflection: string | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type DbWorkspaceNote = {
  id: string;
  user_id: string;
  title: string;
  content: string;
  lesson_id: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
};

export type DbSavedPrompt = {
  id: string;
  user_id: string;
  title: string;
  prompt_text: string;
  category: "scaffold" | "debug" | "refactor" | "explain" | "other" | null;
  lesson_id: string | null;
  is_favorite: boolean;
  created_at: string;
  updated_at: string;
};

export type DbLessonReflection = {
  id: string;
  user_id: string;
  lesson_id: string;
  understood: string;
  struggled: string;
  will_use: string;
  created_at: string;
  updated_at: string;
};

export type DbRealityCheckProgress = {
  id: string;
  user_id: string;
  lesson_id: string;
  check_index: number;
  is_checked: boolean;
  checked_at: string | null;
};

export type DbMilestone = {
  id: string;
  user_id: string;
  milestone_key: string;
  achieved_at: string;
  metadata: Record<string, unknown>;
};
