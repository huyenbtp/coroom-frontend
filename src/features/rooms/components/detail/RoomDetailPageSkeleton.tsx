export default function RoomDetailPageSkeleton() {
  return (
    <div className="pb-12 space-y-5">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-3">
        {/* Left Column Skeleton */}
        <div className="space-y-4 lg:col-span-2">
          {/* Header */}
          <div className="space-y-2">
            <div className="h-7 w-3/4 animate-pulse rounded-lg bg-muted sm:h-8" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <div className="h-4 w-56 animate-pulse rounded bg-muted" />
              <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            </div>
          </div>

          {/* Gallery */}
          <div className="h-[248px] w-full animate-pulse rounded-2xl bg-muted md:h-[368px]" />

          {/* Price / Meta & Action Buttons Row */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pl-3">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <div className="h-7 w-36 animate-pulse rounded-lg bg-muted" />
              <div className="h-4 w-14 animate-pulse rounded bg-muted" />
              <div className="h-4 w-16 animate-pulse rounded bg-muted" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-9 w-24 animate-pulse rounded-xl bg-muted" />
              <div className="h-9 w-24 animate-pulse rounded-xl bg-muted" />
            </div>
          </div>

          {/* Specifications, Description, Amenities, Location */}
          <div className="h-36 animate-pulse rounded-2xl bg-muted" />
          <div className="h-40 animate-pulse rounded-2xl bg-muted" />
          <div className="h-44 animate-pulse rounded-2xl bg-muted" />
          <div className="h-64 animate-pulse rounded-2xl bg-muted" />
        </div>

        {/* Right Column (Sticky Contact Card Skeleton) */}
        <div className="space-y-4 lg:sticky lg:top-24">
          <div className="space-y-5 rounded-2xl border border-border-soft bg-card p-6">
            {/* Landlord Info */}
            <div className="h-28 animate-pulse rounded-2xl bg-muted" />

            {/* Action Buttons */}
            <div className="space-y-2.5">
              <div className="h-11 w-full animate-pulse rounded-xl bg-muted" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 animate-pulse rounded-xl bg-muted" />
                <div className="h-10 animate-pulse rounded-xl bg-muted" />
              </div>
            </div>

            {/* Safety Tip */}
            <div className="h-32 animate-pulse rounded-sm bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
