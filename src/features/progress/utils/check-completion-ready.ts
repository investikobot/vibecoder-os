import { createServerClient } from "@/lib/supabase/server";

type CompletionStatus = {
  realityCheckDone: boolean;
  reflectionDone: boolean;
  canComplete: boolean;
  totalChecks: number;
  checkedCount: number;
};

export async function checkCompletionReady(
  userId: string,
  lessonId: string,
  totalRealityChecks: number
): Promise<CompletionStatus> {
  const supabase = await createServerClient();

  // Kolik reality check bodů je zaškrtnutých
  const { data: checks } = await supabase
    .from("reality_check_progress")
    .select("is_checked")
    .eq("user_id", userId)
    .eq("lesson_id", lessonId)
    .eq("is_checked", true);

  const checkedCount = checks?.length ?? 0;
  const realityCheckDone = checkedCount >= totalRealityChecks;

  // Je reflexe vyplněná (min. 1 pole neprázdné)
  const { data: reflection } = await supabase
    .from("lesson_reflections")
    .select("understood, struggled, will_use")
    .eq("user_id", userId)
    .eq("lesson_id", lessonId)
    .single();

  const reflectionDone = reflection
    ? (reflection.understood?.trim().length > 0 ||
       reflection.struggled?.trim().length > 0 ||
       reflection.will_use?.trim().length > 0)
    : false;

  return {
    realityCheckDone,
    reflectionDone,
    canComplete: realityCheckDone && reflectionDone,
    totalChecks: totalRealityChecks,
    checkedCount,
  };
}
