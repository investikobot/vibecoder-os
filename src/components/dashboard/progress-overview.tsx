import type { Level, LevelProgress } from "@/types";
import { LevelProgressRow } from "./level-progress-row";

type Props = {
  levels: Level[];
  levelProgressMap: Map<string, LevelProgress>;
  lockedLevelIds: Set<string>;
};

export function ProgressOverview({
  levels,
  levelProgressMap,
  lockedLevelIds,
}: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Progress po levelech</h2>

      <div className="mt-3 space-y-2">
        {levels.map((level) => {
          const progress = levelProgressMap.get(level.id) ?? {
            levelId: level.id,
            totalLessons: level.lessonCount,
            completedLessons: 0,
            inProgressLessons: 0,
            percentComplete: 0,
            isComplete: false,
          };

          return (
            <LevelProgressRow
              key={level.id}
              level={level}
              progress={progress}
              isLocked={lockedLevelIds.has(level.id)}
            />
          );
        })}
      </div>
    </section>
  );
}
