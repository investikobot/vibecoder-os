import { createServerClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/shared/page-header";
import { NoteList } from "@/components/workspace/note-list";

export default async function WorkspacePage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: notes } = await supabase
    .from("workspace_notes")
    .select("*")
    .eq("user_id", user!.id)
    .order("updated_at", { ascending: false });

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Workspace"
        description="Tvoje poznámky, postřehy z lekcí a pracovní zápisky."
      />
      <NoteList notes={notes ?? []} />
    </div>
  );
}
