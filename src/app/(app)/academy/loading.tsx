import { LoadingSpinner } from "@/components/shared/loading-spinner";

export default function AcademyLoading() {
  return (
    <div className="space-y-6">
      {/* Skeleton header */}
      <div className="space-y-2">
        <div className="h-8 w-48 animate-pulse rounded bg-muted" />
        <div className="h-4 w-72 animate-pulse rounded bg-muted" />
      </div>
      <LoadingSpinner />
    </div>
  );
}
