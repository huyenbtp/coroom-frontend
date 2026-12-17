export default function RoommatesPageSkeleton() {
  return (
    <div className="mt-2 mb-12 space-y-6">
      {/* Header banner skeleton */}
      <div className="h-44 animate-pulse rounded-2xl border border-border-soft bg-muted/70" />

      {/* Filter bar skeleton */}
      <div className="h-16 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />

      {/* Card grid skeleton */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-96 animate-pulse rounded-2xl border border-border-soft bg-muted/60"
          />
        ))}
      </div>
    </div>
  );
}
