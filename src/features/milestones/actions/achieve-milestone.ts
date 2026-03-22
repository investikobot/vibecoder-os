"use server";

import { createServerClient } from "@/lib/supabase/server";
import type { MilestoneKey } from "@/types";

/**
 * Zapíše milestone. Pokud už existuje, tiše ignoruje (idempotentní).
 */
export async function achieveMilestone(
  milestoneKey: MilestoneKey,
  metadata?: Record<string, unknown>
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  // Upsert — pokud milestone existuje, nic se nestane
  await supabase.from("milestones").upsert(
    {
      user_id: user.id,
      milestone_key: milestoneKey,
      metadata: metadata ?? {},
    },
    { onConflict: "user_id,milestone_key" }
  );
}
