import { createServerClient } from "@/lib/supabase/server";
import { getAllLevels } from "@/data/levels";
import { getNextLesson } from "@/features/academy/utils/get-next-lesson";
import { calculateLevelProgress } from "@/features/progress/utils/calculate-level-progress";
import {
  calculateTransformationPhase,
  getPhaseInfo,
} from "@/features/progress/utils/calculate-transformation-phase";
import { getMilestones } from "@/features/milestones/utils/get-milestones";
import type { LevelProgress } from "@/types";
import { FEATURES } from "@/lib/constants";
import { WelcomeHeader } from "@/components/dashboard/welcome-header";
import { TransformationPhase } from "@/components/dashboard/transformation-phase";
import { NextStepCard } from "@/components/dashboard/next-step-card";
import { ProgressOverview } from "@/components/dashboard/progress-overview";
import { MilestoneSection } from "@/components/dashboard/milestone-card";
import { MilestoneEvaluator } from "@/components/dashboard/milestone-evaluator";

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Profil
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  // Lesson progress
  const { data: lessonProgress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user!.id);

  const progress = lessonProgress ?? [];
  const levels = getAllLevels();

  // Transformační fáze
  const phase = calculateTransformationPhase(levels, progress);
  const phaseInfo = getPhaseInfo(phase);

  // Další krok
  const nextLesson = getNextLesson(levels, progress);
  const isInProgress = nextLesson
    ? progress.some(
        (p) => p.lesson_id === nextLesson.lesson.id && p.status === "in_progress"
      )
    : false;

  // Progress po levelech
  const levelProgressMap = new Map<string, LevelProgress>();
  const lockedLevelIds = new Set<string>();

  for (const level of levels) {
    levelProgressMap.set(level.id, calculateLevelProgress(level, progress));

    if (level.unlockRule?.requiresCompletedLevelIds) {
      for (const reqId of level.unlockRule.requiresCompletedLevelIds) {
        const reqProgress = levelProgressMap.get(reqId);
        if (!reqProgress?.isComplete) {
          lockedLevelIds.add(level.id);
          break;
        }
      }
    }
  }

  // Milníky — volitelná vrstva (FEATURES.milestones)
  const milestones = FEATURES.milestones
    ? await getMilestones(user!.id)
    : [];

  return (
    <div className="space-y-8">
      {/* Side-effect: vyhodnoť chybějící milníky — běží na klientu */}
      {FEATURES.milestones && (
        <MilestoneEvaluator lessonProgressCount={progress.length} />
      )}

      <WelcomeHeader displayName={profile?.display_name} />

      <TransformationPhase
        currentPhase={phase}
        phaseLabel={phaseInfo.label}
        phaseDescription={phaseInfo.description}
      />

      {nextLesson && (
        <NextStepCard
          lesson={nextLesson.lesson}
          level={nextLesson.level}
          isInProgress={isInProgress}
        />
      )}

      <ProgressOverview
        levels={levels}
        levelProgressMap={levelProgressMap}
        lockedLevelIds={lockedLevelIds}
      />

      <MilestoneSection milestones={milestones} />
    </div>
  );
}
