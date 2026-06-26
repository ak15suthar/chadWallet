import { cn } from "@/utils/format";

interface LoadingSkeletonProps {
  className?: string;
}

export function LoadingSkeleton({ className }: LoadingSkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-white/10",
        className,
      )}
    />
  );
}

export function TokenCardSkeleton() {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <LoadingSkeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <LoadingSkeleton className="h-4 w-20" />
          <LoadingSkeleton className="h-3 w-32" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        <LoadingSkeleton className="h-10" />
        <LoadingSkeleton className="h-10" />
        <LoadingSkeleton className="h-10" />
      </div>
    </div>
  );
}

export function TokenListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 p-3">
          <LoadingSkeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-1">
            <LoadingSkeleton className="h-3 w-16" />
            <LoadingSkeleton className="h-2 w-24" />
          </div>
          <LoadingSkeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton() {
  return <LoadingSkeleton className="h-[400px] w-full rounded-2xl" />;
}

export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <LoadingSkeleton key={i} className="h-8 w-full" />
      ))}
    </div>
  );
}
