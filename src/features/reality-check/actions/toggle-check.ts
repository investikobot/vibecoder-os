"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";

export async function toggleRealityCheck(
  lessonId: string,
  checkIndex: number,
  isChecked: boolean
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("reality_check_progress").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      check_index: checkIndex,
      is_checked: isChecked,
      checked_at: isChecked ? new Date().toISOString() : null,
    },
    { onConflict: "user_id,lesson_id,check_index" }
  );

  if (error) throw new Error(error.message);

  revalidatePath(`/academy`);
}
