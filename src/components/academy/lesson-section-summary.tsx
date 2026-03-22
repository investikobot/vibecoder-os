import { BookOpen } from "lucide-react";

type Props = { items: string[] };

export function LessonSectionSummary({ items }: Props) {
  return (
    <section className="rounded-lg border bg-muted/20 p-5">
      <div className="flex items-center gap-2 font-semibold">
        <BookOpen className="h-4 w-4" />
        Shrnutí
      </div>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
