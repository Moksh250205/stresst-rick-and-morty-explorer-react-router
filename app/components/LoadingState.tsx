/**
 * Loading state component with animated skeleton cards
 */
export function LoadingState() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="loading-pulse bg-[var(--color-surface)] rounded-none overflow-hidden border-[3px] border-[var(--color-ink)] shadow-[6px_6px_0_0_var(--color-ink)]"
          style={{ animationDelay: `${i * 100}ms` }}
        >
          <div className="flex flex-col sm:flex-row">
            <div className="sm:w-40 h-48 sm:h-auto bg-[var(--color-surface-light)] border-b-[3px] border-[var(--color-ink)] sm:border-b-0 sm:border-r-[3px]" />
            <div className="flex-1 p-5">
              <div className="h-5 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-3/4 mb-3" />
              <div className="h-4 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-1/2 mb-4" />
              <div className="space-y-2">
                <div className="h-3 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-full" />
                <div className="h-3 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-5/6" />
                <div className="h-3 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-4/6" />
              </div>
              <div className="h-9 bg-[var(--color-surface-light)] rounded-none border-2 border-[var(--color-ink)] w-32 mt-4" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
