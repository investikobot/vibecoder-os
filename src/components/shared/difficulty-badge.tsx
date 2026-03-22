import { cn } from "@/lib/utils";

const DIFFICULTY_CONFIG = {
  easy: { label: "Snadné", className: "bg-green-100 text-green-800" },
  medium: { label: "Střední", className: "bg-orange-100 text-orange-800" },
  hard: { label: "Těžké", className: "bg-red-100 text-red-800" },
} as const;

type DifficultyBadgeProps = {
  difficulty: keyof typeof DIFFICULTY_CONFIG;
};

export function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const config = DIFFICULTY_CONFIG[difficulty];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
