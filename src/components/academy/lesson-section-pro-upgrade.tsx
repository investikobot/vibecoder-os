import { Rocket } from "lucide-react";

type Props = { content?: string };

export function LessonSectionProUpgrade({ content }: Props) {
  if (!content) return null;

  return (
    <section className="rounded-lg border bg-muted/30 p-5">
      <div className="flex items-center gap-2 font-semibold">
        <Rocket className="h-4 w-4 text-purple-600" />
        Pro Upgrade
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {content}
      </p>
    </section>
  );
}
