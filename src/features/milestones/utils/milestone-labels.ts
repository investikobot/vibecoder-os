const MILESTONE_LABELS: Record<string, string> = {
  first_prompt: "První prompt",
  first_build: "První lekce dokončena",
  first_component: "První komponenta",
  first_challenge: "První challenge",
  first_level: "První level dokončen",
  first_deploy: "První deploy",
};

export function getMilestoneLabel(key: string): string {
  return MILESTONE_LABELS[key] ?? key;
}
