export default function Loading() {
  return (
    <div className="space-y-8 py-6" aria-busy="true" aria-label="Loading portfolio">
      {/* Hero Skeleton */}
      <div className="journal-card p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="skeleton-shimmer h-6 w-44 rounded-full" />
            <div className="skeleton-shimmer h-14 w-3/4 rounded-2xl" />
            <div className="skeleton-shimmer h-5 w-2/3 rounded-xl" />
            <div className="space-y-2.5 pt-2">
              <div className="skeleton-shimmer h-4 w-full rounded-lg" />
              <div className="skeleton-shimmer h-4 w-11/12 rounded-lg" />
              <div className="skeleton-shimmer h-4 w-4/5 rounded-lg" />
            </div>
            <div className="flex flex-wrap gap-3 pt-3">
              <div className="skeleton-shimmer h-12 w-44 rounded-full" />
              <div className="skeleton-shimmer h-12 w-40 rounded-full" />
              <div className="skeleton-shimmer h-12 w-36 rounded-full" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="skeleton-shimmer aspect-[4/5] w-full rounded-2xl" />
          </div>
        </div>
      </div>

      {/* Section Skeleton */}
      <div className="journal-card p-6 sm:p-8 space-y-4">
        <div className="skeleton-shimmer h-8 w-56 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="skeleton-shimmer h-48 rounded-2xl" />
          <div className="skeleton-shimmer h-48 rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
