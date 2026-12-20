type AdventuresSkeletonProps = {
  label?: string;
  tone?: "dark" | "light";
};

export const AdventuresSkeleton = ({
  label = "Loading adventures",
  tone = "dark",
}: AdventuresSkeletonProps): React.ReactElement => {
  const isLight = tone === "light";

  return (
    <div
      className="mt-12 grid gap-6 md:grid-cols-2"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className={`overflow-hidden ${
            isLight
              ? "bg-keepers-warm-deep"
              : "bg-keepers-charcoal"
          } ${index === 0 ? "md:col-span-2 md:min-h-[320px]" : "min-h-[240px]"}`}
        >
          <div
            className={`h-48 animate-pulse md:h-56 ${
              isLight ? "bg-keepers-warm" : "bg-keepers-elevated"
            }`}
          />
          <div className="space-y-3 p-6">
            <div
              className={`h-3 w-24 animate-pulse ${
                isLight ? "bg-keepers-warm" : "bg-keepers-elevated"
              }`}
            />
            <div
              className={`h-8 w-3/4 animate-pulse ${
                isLight ? "bg-keepers-warm" : "bg-keepers-elevated"
              }`}
            />
            <div
              className={`h-4 w-1/2 animate-pulse ${
                isLight ? "bg-keepers-warm" : "bg-keepers-elevated"
              }`}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
