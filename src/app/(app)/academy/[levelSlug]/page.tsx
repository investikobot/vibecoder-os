import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { createServerClient } from "@/lib/supabase/server";
import { getLevelBySlug } from "@/data/levels";
import { getLessonsByLevel } from "@/data/lessons";
import { PageHeader } from "@/components/shared/page-header";
import { LessonCard } from "@/components/academy/lesson-card";
import { LevelProgressBar } from "@/components/academy/level-progress-bar";

type Props = {
  params: Promise<{ levelSlug: string }>;
};

export default async function LevelPage({ params }: Props) {
  const { levelSlug } = await params;

  const level = getLevelBySlug(levelSlug);
  if (!level) notFound();

  const lessons = getLessonsByLevel(level.id);

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: lessonProgress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user!.id)
    .eq("level_id", level.id);

  const completed = (lessonProgress ?? []).filter(
    (p) => p.status === "completed"
  ).length;

  return (
    <div className="space-y-6">
      <Link
        href="/academy"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-4 w-4" />
        Zpět na Academy
      </Link>

      <div className="space-y-4">
        <PageHeader
          title={level.title}
          description={level.description}
        />
        <LevelProgressBar completed={completed} total={level.lessonCount} />
      </div>

      <div className="space-y-2">
        {lessons.map((lesson) => {
          const progress = (lessonProgress ?? []).find(
            (p) => p.lesson_id === lesson.id
          );
          return (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              levelSlug={levelSlug}
              progress={progress}
            />
          );
        })}
      </div>
    </div>
  );
}
