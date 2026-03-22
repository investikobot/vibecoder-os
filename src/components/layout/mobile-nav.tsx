"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, LayoutDashboard, GraduationCap, FolderOpen, Terminal, User } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DbProfile } from "@/types";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Academy", href: "/academy", icon: GraduationCap },
  { label: "Workspace", href: "/workspace", icon: FolderOpen },
  { label: "Prompt Lab", href: "/prompt-lab", icon: Terminal },
  { label: "Profile", href: "/profile", icon: User },
] as const;

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  profile: DbProfile | null;
};

export function MobileNav({ open, onClose, profile }: MobileNavProps) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />

      {/* Panel */}
      <div className="fixed inset-y-0 left-0 w-64 bg-card shadow-lg">
        <div className="flex h-14 items-center justify-between border-b px-5">
          <span className="text-lg font-bold">VibeCoder OS</span>
          <button
            onClick={onClose}
            className="rounded-md p-1 text-muted-foreground hover:bg-muted"
            aria-label="Zavřít menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="space-y-1 p-3">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {profile && (
          <div className="absolute bottom-0 left-0 w-full border-t p-4">
            <div className="truncate text-sm font-medium">
              {profile.display_name}
            </div>
            <div className="truncate text-xs text-muted-foreground">
              Fáze {profile.current_phase}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
