import { Target } from "lucide-react";

type Props = { objective: string };

export function LessonSectionObjective({ objective }: Props) {
  return (
    <div className="rounded-lg border-l-4 border-primary bg-primary/5 p-4">
      <div className="flex items-center gap-2 text-sm font-semibold text-primary">
        <Target className="h-4 w-4" />
        Cíl lekce
      </div>
      <p className="mt-2 text-sm">{objective}</p>
    </div>
  );
}
