export type Profile = {
  id: string;
  displayName: string | null;
  avatarUrl: string | null;
  currentLevel: string;
  currentPhase: number;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
};
