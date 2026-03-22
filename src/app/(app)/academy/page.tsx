import { createServerClient } from "@/lib/supabase/server";
import { getAllLevels } from "@/data/levels";
import { PageHeader } from "@/components/shared/page-header";
import { LevelCard } from "@/components/academy/level-card";

export default async function AcademyPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: lessonProgress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user!.id);

  const levels = getAllLevels();

  function isLevelLocked(level: typeof levels[number]): boolean {
    if (!level.unlockRule?.requiresCompletedLevelIds) return false;
    for (const requiredLevelId of level.unlockRule.requiresCompletedLevelIds) {
      const requiredLevel = levels.find((l) => l.id === requiredLevelId);
      if (!requiredLevel) return true;
      const completedInLevel = (lessonProgress ?? []).filter(
        (p) => p.level_id === requiredLevelId && p.status === "completed"
      ).length;
      if (completedInLevel < requiredLevel.lessonCount) return true;
    }
    return false;
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Academy"
        description="Tvoje cesta od nuly k funkční aplikaci."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {levels.map((level) => (
          <LevelCard
            key={level.id}
            level={level}
            lessonProgress={
              (lessonProgress ?? []).filter((p) => p.level_id === level.id)
            }
            isLocked={isLevelLocked(level)}
          />
        ))}
      </div>
    </div>
  );
}
