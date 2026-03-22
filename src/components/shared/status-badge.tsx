import { cn } from "@/lib/utils";

const STATUS_CONFIG = {
  not_started: { label: "Nezačato", className: "bg-muted text-muted-foreground" },
  in_progress: { label: "Rozpracováno", className: "bg-yellow-100 text-yellow-800" },
  completed: { label: "Hotovo", className: "bg-green-100 text-green-800" },
} as const;

type StatusBadgeProps = {
  status: keyof typeof STATUS_CONFIG;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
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
