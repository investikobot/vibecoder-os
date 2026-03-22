"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";
import type { ChallengeStatus } from "@/types";

export async function updateChallengeProgress(
  challengeId: string,
  lessonId: string,
  status: ChallengeStatus,
  reflection?: string
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("challenge_progress").upsert(
    {
      user_id: user.id,
      challenge_id: challengeId,
      lesson_id: lessonId,
      status,
      reflection,
      completed_at: status === "completed" ? new Date().toISOString() : null,
    },
    { onConflict: "user_id,challenge_id" }
  );

  if (error) throw new Error(error.message);

  revalidatePath("/dashboard");
  revalidatePath("/academy");
}
