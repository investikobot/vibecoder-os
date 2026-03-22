import { Lightbulb } from "lucide-react";

type Props = { content: string };

export function LessonSectionMentalModel({ content }: Props) {
  return (
    <section className="rounded-lg border bg-muted/30 p-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Lightbulb className="h-4 w-4 text-yellow-600" />
        Mentální model
      </div>
      <p className="mt-3 text-sm leading-relaxed">{content}</p>
    </section>
  );
}
