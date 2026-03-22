import { cn } from "@/lib/utils";

type Props = {
  currentPhase: number;
  phaseLabel: string;
  phaseDescription: string;
};

const PHASE_STEPS = [
  { short: "Orientace" },
  { short: "Build" },
  { short: "Funkční app" },
  { short: "Online" },
  { short: "Opakovatel" },
];

export function TransformationPhase({
  currentPhase,
  phaseLabel,
  phaseDescription,
}: Props) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase text-muted-foreground">
            Transformační fáze
          </p>
          <p className="mt-1 text-lg font-semibold">{phaseLabel}</p>
          <p className="text-sm text-muted-foreground">{phaseDescription}</p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
          {currentPhase}
        </div>
      </div>

      {/* Vizuální kroky */}
      <div className="mt-4 flex gap-1">
        {PHASE_STEPS.map((step, i) => (
          <div key={i} className="flex-1">
            <div
              className={cn(
                "h-2 rounded-full",
                i < currentPhase
                  ? "bg-primary"
                  : i === currentPhase
                    ? "bg-primary/40"
                    : "bg-muted"
              )}
            />
            <p
              className={cn(
                "mt-1 text-center text-[10px]",
                i <= currentPhase
                  ? "font-medium text-foreground"
                  : "text-muted-foreground/50"
              )}
            >
              {step.short}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
