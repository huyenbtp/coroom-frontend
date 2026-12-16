export default function RoommateProfileSkeleton() {
  return (
    <div className="mt-2 mb-12 space-y-6">
      <div className="h-36 animate-pulse rounded-2xl border border-border-soft bg-muted/70" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="h-72 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />
          <div className="h-64 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />
          <div className="h-80 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />
        </div>
        <div className="space-y-5 lg:col-span-4">
          <div className="h-80 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />
          <div className="h-56 animate-pulse rounded-2xl border border-border-soft bg-muted/60" />
        </div>
      </div>
    </div>
  );
}