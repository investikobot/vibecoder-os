import { Trophy } from "lucide-react";
import type { DbMilestone } from "@/types";
import { getMilestoneLabel } from "@/features/milestones/utils/milestone-labels";
import { formatDate } from "@/lib/utils";

type MilestoneSectionProps = {
  milestones: DbMilestone[];
};

export function MilestoneSection({ milestones }: MilestoneSectionProps) {
  if (milestones.length === 0) return null;

  return (
    <section>
      <h2 className="text-lg font-semibold">Dosažené milníky</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {milestones.map((m) => (
          <MilestoneCard key={m.id} milestone={m} />
        ))}
      </div>
    </section>
  );
}

function MilestoneCard({ milestone }: { milestone: DbMilestone }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2">
      <Trophy className="h-4 w-4 text-yellow-500" />
      <div>
        <p className="text-sm font-medium">
          {getMilestoneLabel(milestone.milestone_key)}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatDate(milestone.achieved_at)}
        </p>
      </div>
    </div>
  );
}
