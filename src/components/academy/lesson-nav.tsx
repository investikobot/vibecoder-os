import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getLessonsByLevel } from "@/data/lessons";

type LessonNavProps = {
  currentLessonId: string;
  levelSlug: string;
};

export function LessonNav({ currentLessonId, levelSlug }: LessonNavProps) {
  const lessons = getLessonsByLevel(levelSlug);
  const currentIndex = lessons.findIndex((l) => l.id === currentLessonId);
  const prev = currentIndex > 0 ? lessons[currentIndex - 1] : null;
  const next = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null;

  return (
    <div className="flex items-center justify-between border-t pt-6">
      {prev ? (
        <Link
          href={`/academy/${levelSlug}/${prev.slug}`}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="h-4 w-4" />
          <div>
            <p className="text-xs text-muted-foreground">Předchozí</p>
            <p className="font-medium">{prev.title}</p>
          </div>
        </Link>
      ) : (
        <div />
      )}

      {next ? (
        <Link
          href={`/academy/${levelSlug}/${next.slug}`}
          className="flex items-center gap-2 text-right text-sm text-muted-foreground hover:text-foreground"
        >
          <div>
            <p className="text-xs text-muted-foreground">Další</p>
            <p className="font-medium">{next.title}</p>
          </div>
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <Link
          href={`/academy/${levelSlug}`}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Zpět na level →
        </Link>
      )}
    </div>
  );
}
