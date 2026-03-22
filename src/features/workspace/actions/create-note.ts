"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";

export async function createNote(
  title: string,
  content: string,
  lessonId?: string
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("workspace_notes").insert({
    user_id: user.id,
    title: title.trim() || "Bez názvu",
    content,
    lesson_id: lessonId || null,
  });

  if (error) throw new Error(error.message);

  revalidatePath("/workspace");
}
