import { createServerClient } from "@/lib/supabase/server";
import { getAllLevels } from "@/data/levels";
import { getAllLessons } from "@/data/lessons";
import { calculateLevelProgress } from "@/features/progress/utils/calculate-level-progress";
import {
  calculateTransformationPhase,
  getPhaseInfo,
} from "@/features/progress/utils/calculate-transformation-phase";
import { PageHeader } from "@/components/shared/page-header";
import { formatDate } from "@/lib/utils";
import { logout } from "@/features/auth/actions/logout";
import { Calendar } from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const { data: lessonProgress } = await supabase
    .from("lesson_progress")
    .select("*")
    .eq("user_id", user!.id);

  const progress = lessonProgress ?? [];
  const levels = getAllLevels();
  const allLessons = getAllLessons();

  const phase = calculateTransformationPhase(levels, progress);
  const phaseInfo = getPhaseInfo(phase);

  const totalCompleted = progress.filter(
    (p) => p.status === "completed"
  ).length;
  const totalLessons = allLessons.length;
  const completedLevels = levels.filter((l) => {
    const lp = calculateLevelProgress(l, progress);
    return lp.isComplete;
  }).length;

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <PageHeader title="Profil" />

      {/* Základní info */}
      <div className="rounded-lg border bg-card p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-xl font-bold text-primary">
            {(profile?.display_name ?? "?")[0].toUpperCase()}
          </div>
          <div>
            <h2 className="text-lg font-semibold">
              {profile?.display_name ?? "Uživatel"}
            </h2>
            <p className="text-sm text-muted-foreground">{user!.email}</p>
            {profile?.created_at && (
              <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                Členem od {formatDate(profile.created_at)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Přehled */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Fáze" value={phaseInfo.label} />
        <StatCard
          label="Dokončené lekce"
          value={`${totalCompleted}/${totalLessons}`}
        />
        <StatCard
          label="Dokončené levely"
          value={`${completedLevels}/${levels.length}`}
        />
      </div>

      {/* Progress po levelech */}
      <div className="rounded-lg border bg-card p-6">
        <h3 className="font-semibold">Progress po levelech</h3>
        <div className="mt-4 space-y-3">
          {levels.map((level) => {
            const lp = calculateLevelProgress(level, progress);
            return (
              <div key={level.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{level.title}</span>
                  <span className="text-muted-foreground">
                    {lp.completedLessons}/{lp.totalLessons}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary transition-all"
                    style={{ width: `${lp.percentComplete}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Odhlášení */}
      <form action={logout}>
        <button
          type="submit"
          className="rounded-md border px-4 py-2 text-sm text-muted-foreground hover:bg-muted"
        >
          Odhlásit se
        </button>
      </form>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-4 text-center">
      <p className="text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
