import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 p-8 text-center">
      <div>
        <h1 className="text-6xl font-bold text-muted-foreground/30">404</h1>
        <p className="mt-2 text-lg font-medium">Stránka nenalezena</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Tato stránka neexistuje nebo byla přesunuta.
        </p>
      </div>
      <div className="flex gap-3">
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          <Home className="h-4 w-4" />
          Dashboard
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-medium hover:bg-muted"
        >
          <ArrowLeft className="h-4 w-4" />
          Úvodní stránka
        </Link>
      </div>
    </div>
  );
}
