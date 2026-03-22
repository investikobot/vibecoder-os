export type LessonStatus = "not_started" | "in_progress" | "completed";
export type ChallengeStatus = "not_started" | "attempted" | "completed";

export type UserLessonProgress = {
  id: string;
  userId: string;
  lessonId: string;
  levelId: string;
  status: LessonStatus;
  startedAt: string | null;
  completedAt: string | null;
  notes: string | null;
};

export type UserChallengeProgress = {
  id: string;
  userId: string;
  challengeId: string;
  lessonId: string;
  status: ChallengeStatus;
  reflection: string | null;
  completedAt: string | null;
};

export type LevelProgress = {
  levelId: string;
  totalLessons: number;
  completedLessons: number;
  inProgressLessons: number;
  percentComplete: number;
  isComplete: boolean;
};
