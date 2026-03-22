"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";

export async function saveReflection(
  lessonId: string,
  understood: string,
  struggled: string,
  willUse: string
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("lesson_reflections").upsert(
    {
      user_id: user.id,
      lesson_id: lessonId,
      understood,
      struggled,
      will_use: willUse,
    },
    { onConflict: "user_id,lesson_id" }
  );

  if (error) throw new Error(error.message);

  revalidatePath(`/academy`);
}
