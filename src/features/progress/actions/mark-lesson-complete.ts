"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";
import { checkCompletionReady } from "@/features/progress/utils/check-completion-ready";

export async function markLessonComplete(
  lessonId: string,
  levelId: string,
  totalRealityChecks: number
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  // Completion guard — reality check je hard gate, reflexe je hard gate
  const status = await checkCompletionReady(
    user.id,
    lessonId,
    totalRealityChecks
  );

  if (!status.realityCheckDone) {
    throw new Error(
      `Reality check není splněný (${status.checkedCount}/${status.totalChecks})`
    );
  }

  if (!status.reflectionDone) {
    throw new Error("Reflexe není vyplněná (min. 1 pole)");
  }

  const { error } = await supabase.from("lesson_progress").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      level_id: levelId,
      status: "completed" as const,
      completed_at: new Date().toISOString(),
    },
    { onConflict: "user_id,lesson_id" }
  );

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
  revalidatePath("/academy");
  revalidatePath(`/academy/${levelId}`);
}
