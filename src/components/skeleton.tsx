export function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-full bg-border" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-20 rounded bg-border" />
          <div className="h-3 w-14 rounded bg-border" />
        </div>
        <div className="h-7 w-7 rounded bg-border" />
      </div>
      <div className="mt-4 space-y-2">
        <div className="h-6 w-28 rounded bg-border" />
        <div className="flex gap-3">
          <div className="h-4 w-16 rounded bg-border" />
          <div className="h-4 w-20 rounded bg-border" />
        </div>
      </div>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-border" />
        <div className="space-y-2">
          <div className="h-6 w-32 rounded bg-border" />
          <div className="h-4 w-20 rounded bg-border" />
        </div>
      </div>
      <div className="h-14 w-48 rounded bg-border" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-2 rounded-xl border border-border bg-card p-4">
            <div className="h-3 w-16 rounded bg-border" />
            <div className="h-5 w-24 rounded bg-border" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function RecentSkeleton() {
  return (
    <div className="animate-pulse flex gap-3 overflow-hidden">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-16 w-36 shrink-0 rounded-lg border border-border bg-card" />
      ))}
    </div>
  );
}
