"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  GraduationCap,
  FolderOpen,
  Terminal,
  User,
  Wrench,
  BookOpen,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DbProfile } from "@/types";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Academy", href: "/academy", icon: GraduationCap },
  { label: "Workspace", href: "/workspace", icon: FolderOpen },
  { label: "Prompt Lab", href: "/prompt-lab", icon: Terminal },
  { label: "Profile", href: "/profile", icon: User },
] as const;

const COMING_SOON = [
  { label: "Build Clinic", icon: Wrench },
  { label: "Patterns", icon: BookOpen },
  { label: "Ship Room", icon: Rocket },
] as const;

type AppSidebarProps = {
  profile: DbProfile | null;
};

export function AppSidebar({ profile }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 border-r bg-card lg:flex lg:flex-col">
      {/* Logo */}
      <div className="flex h-14 items-center border-b px-5">
        <Link href="/dashboard" className="text-lg font-bold tracking-tight">
          VibeCoder OS
        </Link>
      </div>

      {/* Hlavní navigace */}
      <nav className="flex-1 space-y-1 p-3">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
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

        {/* Budoucí moduly — disabled */}
        <div className="mt-6 border-t pt-4">
          <p className="mb-2 px-3 text-xs font-medium uppercase text-muted-foreground/60">
            Brzy
          </p>
          {COMING_SOON.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground/40"
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.label}
            </div>
          ))}
        </div>
      </nav>

      {/* Uživatel dole */}
      {profile && (
        <div className="border-t p-4">
          <div className="truncate text-sm font-medium">
            {profile.display_name}
          </div>
          <div className="truncate text-xs text-muted-foreground">
            Fáze {profile.current_phase}
          </div>
        </div>
      )}
    </aside>
  );
}
