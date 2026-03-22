import { createServerClient } from "@/lib/supabase/server";
import type { DbMilestone } from "@/types";

/**
 * Čistě čtení — bezpečné volat v server component renderu.
 * Žádný side-effect, žádný zápis.
 */
export async function getMilestones(userId: string): Promise<DbMilestone[]> {
  const supabase = await createServerClient();

  const { data } = await supabase
    .from("milestones")
    .select("*")
    .eq("user_id", userId)
    .order("achieved_at", { ascending: true });

  return data ?? [];
}
