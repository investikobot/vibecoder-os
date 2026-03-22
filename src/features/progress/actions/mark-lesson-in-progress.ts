"use server";

import { createServerClient } from "@/lib/supabase/server";

export async function markLessonInProgress(lessonId: string, levelId: string) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  // Only set to in_progress if not already started or completed
  const { data: existing } = await supabase
    .from("lesson_progress")
    .select("status")
    .eq("user_id", user.id)
    .eq("lesson_id", lessonId)
    .single();

  if (existing?.status === "completed" || existing?.status === "in_progress") {
    return; // Don't downgrade
  }

  await supabase.from("lesson_progress").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      level_id: levelId,
      status: "in_progress" as const,
      started_at: new Date().toISOString(),
    },
    { onConflict: "user_id,lesson_id" }
  );
}
