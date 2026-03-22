import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { createServerClient } from "@/lib/supabase/server";
import { getLevelBySlug } from "@/data/levels";
import { getLessonBySlug } from "@/data/lessons";
import { checkCompletionReady } from "@/features/progress/utils/check-completion-ready";
import { LessonRenderer } from "@/components/academy/lesson-renderer";
import { LessonNav } from "@/components/academy/lesson-nav";
import { LessonProgressTrigger } from "@/components/academy/lesson-progress-trigger";

type Props = {
  params: Promise<{ levelSlug: string; lessonSlug: string }>;
};

export default async function LessonPage({ params }: Props) {
  const { levelSlug, lessonSlug } = await params;

  const level = getLevelBySlug(levelSlug);
  if (!level) notFound();

  const lesson = getLessonBySlug(levelSlug, lessonSlug);
  if (!lesson) notFound();

  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Načti lesson progress (čistě čtení — žádný side-effect)
  const { data: progress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user!.id)
    .eq("lesson_id", lesson.id)
    .single();

  // Načti reality check stav
  const { data: realityCheckProgress } = await supabase
    .from("reality_check_progress")
    .select("*")
    .eq("user_id", user!.id)
    .eq("lesson_id", lesson.id);

  // Načti reflexi
  const { data: reflection } = await supabase
    .from("lesson_reflections")
    .select("*")
    .eq("user_id", user!.id)
    .eq("lesson_id", lesson.id)
    .single();

  // Zjisti completion readiness
  const completionStatus = await checkCompletionReady(
    user!.id,
    lesson.id,
    lesson.realityCheck.length
  );

  const alreadyStarted = !!progress;

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      {/* Side-effect: mark as in_progress — běží na klientu po mountu */}
      <LessonProgressTrigger
        lessonId={lesson.id}
        levelId={lesson.levelId}
        alreadyStarted={alreadyStarted}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-1 text-sm text-muted-foreground">
        <Link href="/academy" className="hover:text-foreground">
          Academy
        </Link>
        <ChevronLeft className="h-3 w-3 rotate-180" />
        <Link
          href={`/academy/${levelSlug}`}
          className="hover:text-foreground"
        >
          {level.title}
        </Link>
        <ChevronLeft className="h-3 w-3 rotate-180" />
        <span className="text-foreground">{lesson.title}</span>
      </nav>

      {/* 12 sekcí + completion */}
      <LessonRenderer
        lesson={lesson}
        levelTitle={level.title}
        progress={progress}
        realityCheckProgress={realityCheckProgress ?? []}
        reflection={reflection}
        completionStatus={{
          realityCheckDone: completionStatus.realityCheckDone,
          reflectionDone: completionStatus.reflectionDone,
        }}
      />

      {/* Předchozí / další */}
      <LessonNav
        currentLessonId={lesson.id}
        levelSlug={levelSlug}
      />
    </div>
  );
}
