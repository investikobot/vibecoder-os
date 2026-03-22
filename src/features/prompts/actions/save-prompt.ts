"use server";

import { revalidatePath } from "next/cache";
import { createServerClient } from "@/lib/supabase/server";

export async function savePrompt(
  title: string,
  promptText: string,
  category: string,
  promptId?: string
) {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  if (promptId) {
    // Update existujícího
    const { error } = await supabase
      .from("saved_prompts")
      .update({
        title: title.trim(),
        prompt_text: promptText,
        category: category || null,
      })
      .eq("id", promptId)
      .eq("user_id", user.id);

    if (error) throw new Error(error.message);
  } else {
    // Nový prompt
    const { error } = await supabase.from("saved_prompts").insert({
      user_id: user.id,
      title: title.trim(),
      prompt_text: promptText,
      category: category || null,
    });

    if (error) throw new Error(error.message);
  }

  revalidatePath("/prompt-lab");
}
