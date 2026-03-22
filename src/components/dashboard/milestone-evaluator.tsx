"use client";

import { useEffect, useRef } from "react";
import { evaluateMilestones } from "@/features/milestones/actions/evaluate-milestones";

type Props = {
  lessonProgressCount: number;
};

/**
 * Invisible component — po mountu zkontroluje a zapíše chybějící milníky.
 * Běží jen na klientu, ne při server renderu.
 */
export function MilestoneEvaluator({ lessonProgressCount }: Props) {
  const triggered = useRef(false);

  useEffect(() => {
    if (triggered.current) return;
    triggered.current = true;
    // Fire and forget — milníky se zobrazí po dalším page load
    evaluateMilestones().catch(() => {});
  }, [lessonProgressCount]);

  return null;
}
