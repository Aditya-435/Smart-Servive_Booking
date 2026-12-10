export function Skeleton({
  className = ''
}) {
  return <div className={`skeleton ${className}`} />;
}
export function ServiceCardSkeleton() {
  return <div className="glass overflow-hidden rounded-3xl">
      <Skeleton className="h-44 rounded-none" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-5/6" />
        <div className="flex justify-between pt-3">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-9 w-28 rounded-xl" />
        </div>
      </div>
    </div>;
}
export function RowSkeleton({
  rows = 5
}) {
  return <div className="space-y-3">
      {Array.from({
      length: rows
    }).map((_, i) => <div key={i} className="glass flex items-center gap-4 rounded-2xl p-4">
          <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>
          <Skeleton className="hidden h-7 w-24 rounded-full sm:block" />
        </div>)}
    </div>;
}
