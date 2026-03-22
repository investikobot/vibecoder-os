import { AlertTriangle } from "lucide-react";

type Props = { mistakes: string[] };

export function LessonSectionMistakes({ mistakes }: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Nejčastější chyby</h2>
      <div className="mt-3 space-y-2">
        {mistakes.map((mistake, i) => (
          <div key={i} className="flex gap-3 rounded-lg bg-destructive/5 p-3">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <p className="text-sm">{mistake}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
