export type MilestoneKey =
  | "first_prompt"
  | "first_build"
  | "first_component"
  | "first_challenge"
  | "first_level"
  | "first_deploy";

export type Milestone = {
  id: string;
  userId: string;
  milestoneKey: MilestoneKey;
  achievedAt: string;
  metadata: Record<string, unknown>;
};
