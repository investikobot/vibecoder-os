type Props = { content: string };

export function LessonSectionWhy({ content }: Props) {
  return (
    <section>
      <h2 className="text-lg font-semibold">Proč to existuje</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{content}</p>
    </section>
  );
}
