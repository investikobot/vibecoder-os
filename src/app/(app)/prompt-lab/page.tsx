import { createServerClient } from "@/lib/supabase/server";
import { promptTemplates } from "@/data/prompt-templates";
import { PageHeader } from "@/components/shared/page-header";
import { PromptList } from "@/components/prompts/prompt-list";

export default async function PromptLabPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: prompts } = await supabase
    .from("saved_prompts")
    .select("*")
    .eq("user_id", user!.id)
    .order("updated_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Prompt Lab"
        description="Ukládej fungující prompty a používej šablony s dual-AI variantami."
      />
      <PromptList prompts={prompts ?? []} templates={promptTemplates} />
    </div>
  );
}
