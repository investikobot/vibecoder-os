import type { Lesson, DbLessonProgress, DbRealityCheckProgress, DbLessonReflection } from "@/types";
import { LessonSectionHeader } from "./lesson-section-header";
import { LessonSectionObjective } from "./lesson-section-objective";
import { LessonSectionWhy } from "./lesson-section-why";
import { LessonSectionMentalModel } from "./lesson-section-mental-model";
import { LessonSectionBuildTask } from "./lesson-section-build-task";
import { LessonSectionAiCollab } from "./lesson-section-ai-collab";
import { LessonSectionRealityCheck } from "./lesson-section-reality-check";
import { LessonSectionMistakes } from "./lesson-section-mistakes";
import { LessonSectionChallenge } from "./lesson-section-challenge";
import { LessonSectionProUpgrade } from "./lesson-section-pro-upgrade";
import { LessonSectionReflection } from "./lesson-section-reflection";
import { LessonSectionSummary } from "./lesson-section-summary";
import { CompletionBar } from "./completion-bar";

type LessonRendererProps = {
  lesson: Lesson;
  levelTitle: string;
  progress: DbLessonProgress | null;
  realityCheckProgress: DbRealityCheckProgress[];
  reflection: DbLessonReflection | null;
  completionStatus: {
    realityCheckDone: boolean;
    reflectionDone: boolean;
  };
};

export function LessonRenderer({
  lesson,
  levelTitle,
  progress,
  realityCheckProgress,
  reflection,
  completionStatus,
}: LessonRendererProps) {
  const isCompleted = progress?.status === "completed";

  return (
    <div className="space-y-8">
      {/* 1. Header */}
      <LessonSectionHeader
        lesson={lesson}
        levelTitle={levelTitle}
        progress={progress}
      />

      {/* 2. Objective */}
      <LessonSectionObjective objective={lesson.objective} />

      {/* 3. Why It Matters */}
      <LessonSectionWhy content={lesson.whyItMatters} />

      {/* 4. Mental Model */}
      <LessonSectionMentalModel content={lesson.mentalModel} />

      {/* 5. Build Task */}
      <LessonSectionBuildTask task={lesson.buildTask} />

      {/* 6. AI Collaboration */}
      <LessonSectionAiCollab prompts={lesson.aiPrompts} />

      {/* 7. Reality Check (interaktivní) */}
      <LessonSectionRealityCheck
        lessonId={lesson.id}
        checks={lesson.realityCheck}
        progress={realityCheckProgress}
      />

      {/* 8. Common Mistakes */}
      <LessonSectionMistakes mistakes={lesson.commonMistakes} />

      {/* 9. Mini Challenge */}
      <LessonSectionChallenge challenge={lesson.miniChallenge} />

      {/* 10. Pro Upgrade */}
      <LessonSectionProUpgrade content={lesson.proUpgrade} />

      {/* 11. Reflection (interaktivní) */}
      <LessonSectionReflection
        lessonId={lesson.id}
        prompts={lesson.reflectionPrompts}
        existing={reflection}
      />

      {/* 12. Summary */}
      <LessonSectionSummary items={lesson.summary} />

      {/* Completion Bar */}
      <CompletionBar
        lessonId={lesson.id}
        levelId={lesson.levelId}
        totalRealityChecks={lesson.realityCheck.length}
        realityCheckDone={completionStatus.realityCheckDone}
        reflectionDone={completionStatus.reflectionDone}
        isCompleted={isCompleted}
      />
    </div>
  );
}
