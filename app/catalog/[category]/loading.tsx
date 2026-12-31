export default function Loading() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">
      {/* Section Header Skeleton */}
      <div className="flex items-center justify-between">
        <div className="h-8 w-44 rounded-md bg-light-surface-container-high" />
        <div className="h-5 w-24 rounded-md bg-light-surface-container-high" />
      </div>

      {/* Product Grid Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-3 flex flex-col justify-between gap-3"
          >
            <div className="flex flex-col gap-2.5">
              <div className="aspect-square w-full rounded-md bg-light-surface-container" />
              <div className="flex flex-col gap-1.5">
                <div className="h-5 w-3/4 rounded bg-light-surface-container-high" />
                <div className="h-4 w-full rounded bg-light-surface-container" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="h-5 w-16 rounded bg-light-surface-container-high" />
              <div className="w-11 h-11 rounded-full bg-light-surface-container-high" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
