import { Flame } from "lucide-react";

type Props = { challenge?: string };

export function LessonSectionChallenge({ challenge }: Props) {
  if (!challenge) return null;

  return (
    <section className="rounded-lg border-l-4 border-orange-400 bg-orange-50 p-5 dark:bg-orange-950/20">
      <div className="flex items-center gap-2 font-semibold text-orange-700 dark:text-orange-400">
        <Flame className="h-4 w-4" />
        Mini Challenge
      </div>
      <p className="mt-2 text-sm leading-relaxed">{challenge}</p>
    </section>
  );
}
