"use server";

import { createServerClient } from "@/lib/supabase/server";
import type { MilestoneKey, DbMilestone } from "@/types";
import { achieveMilestone } from "./achieve-milestone";

type MilestoneRule = {
  key: MilestoneKey;
  check: (progress: { status: string; level_id: string }[]) => boolean;
};

const MILESTONE_RULES: MilestoneRule[] = [
  {
    key: "first_prompt",
    check: (p) =>
      p.some((lp) => lp.status === "in_progress" || lp.status === "completed"),
  },
  {
    key: "first_build",
    check: (p) => p.some((lp) => lp.status === "completed"),
  },
  {
    key: "first_level",
    check: (p) => {
      const level0Completed = p.filter(
        (lp) => lp.level_id === "level-0" && lp.status === "completed"
      ).length;
      return level0Completed >= 6;
    },
  },
];

/**
 * Server action — zkontroluje progress a zapíše chybějící milníky.
 * Volat POUZE z klientské komponenty (useEffect), ne z render fáze.
 */
export async function evaluateMilestones(): Promise<void> {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // Načti progress
  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("status, level_id")
    .eq("user_id", user.id);

  if (!progress || progress.length === 0) return;

  // Načti existující milníky
  const { data: existing } = await supabase
    .from("milestones")
    .select("milestone_key")
    .eq("user_id", user.id);

  const existingKeys = new Set(
    (existing ?? []).map((m) => m.milestone_key)
  );

  // Zapiš chybějící
  for (const rule of MILESTONE_RULES) {
    if (!existingKeys.has(rule.key) && rule.check(progress)) {
      await achieveMilestone(rule.key);
    }
  }
}
