export const OrderListSkeleton = () => {
  return (
    <div className="flex flex-col gap-6 animate-pulse">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="h-8 w-56 rounded-md bg-light-surface-container-high" />
          <div className="h-6 w-20 rounded-full bg-light-surface-container-high" />
        </div>
        <div className="h-5 w-96 max-w-full rounded-md bg-light-surface-container" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-64 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="h-6 w-40 rounded bg-light-surface-container-high" />
                  <div className="h-4 w-32 rounded bg-light-surface-container" />
                </div>
                <div className="h-6 w-20 rounded bg-light-surface-container-high" />
              </div>
              <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-2">
                <div className="h-4 w-3/4 rounded bg-light-surface-container" />
                <div className="h-4 w-2/3 rounded bg-light-surface-container" />
              </div>
            </div>
            <div className="h-12 w-full rounded-full bg-light-surface-container-high" />
          </div>
        ))}
      </div>
    </div>
  );
};
