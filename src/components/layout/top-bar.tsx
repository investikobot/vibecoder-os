"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import type { DbProfile } from "@/types";

type TopBarProps = {
  profile: DbProfile | null;
};

export function TopBar({ profile }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b bg-card px-4 lg:justify-end">
        {/* Hamburger — jen na mobilu */}
        <button
          onClick={() => setMobileOpen(true)}
          className="rounded-md p-2 text-muted-foreground hover:bg-muted lg:hidden"
          aria-label="Otevřít menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Logo — jen na mobilu */}
        <span className="text-sm font-bold lg:hidden">VibeCoder OS</span>

        {/* User info — vpravo */}
        <div className="text-right text-sm">
          <span className="text-muted-foreground">
            {profile?.display_name ?? "Uživatel"}
          </span>
        </div>
      </header>

      {/* Mobile navigace overlay */}
      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        profile={profile}
      />
    </>
  );
}
