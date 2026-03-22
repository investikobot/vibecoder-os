"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";

export async function deletePrompt(promptId: string) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase
    .from("saved_prompts")
    .delete()
    .eq("id", promptId)
    .eq("user_id", user.id);

  if (error) throw new Error(error.message);

  revalidatePath("/prompt-lab");
}
