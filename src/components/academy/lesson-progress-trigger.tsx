"use client";

import { useEffect, useRef } from "react";
import { markLessonInProgress } from "@/features/progress/actions/mark-lesson-in-progress";

type Props = {
  lessonId: string;
  levelId: string;
  alreadyStarted: boolean;
};

/**
 * Invisible component — po prvním mountu zavolá markLessonInProgress.
 * Bezpečný trigger: běží jen jednou na klientu, ne při server renderu.
 */
export function LessonProgressTrigger({
  lessonId,
  levelId,
  alreadyStarted,
}: Props) {
  const triggered = useRef(false);

  useEffect(() => {
    if (alreadyStarted || triggered.current) return;
    triggered.current = true;
    markLessonInProgress(lessonId, levelId);
  }, [lessonId, levelId, alreadyStarted]);

  return null;
}
