import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  rows?: number;
  className?: string;
  variant?: "cards" | "list" | "detail";
}

export function LoadingSkeleton({
  rows = 3,
  className,
  variant = "list",
}: LoadingSkeletonProps) {
  if (variant === "cards") {
    return (
      <div
        className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}
        aria-busy="true"
        aria-label="Carregando"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-xl border border-border bg-white">
            <Skeleton className="aspect-[4/3] w-full rounded-none" />
            <div className="space-y-3 p-5">
              <Skeleton className="h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === "detail") {
    return (
      <div className={cn("space-y-6", className)} aria-busy="true" aria-label="Carregando">
        <Skeleton className="aspect-[16/9] w-full rounded-xl" />
        <Skeleton className="h-10 w-1/2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-12 w-40" />
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)} aria-busy="true" aria-label="Carregando">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className="h-14 w-full rounded-lg" />
      ))}
    </div>
  );
}
