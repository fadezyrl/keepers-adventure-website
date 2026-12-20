type EmptyStateProps = {
  title: string;
  message: string;
  tone?: "dark" | "light";
};

export const EmptyState = ({
  title,
  message,
  tone = "dark",
}: EmptyStateProps): React.ReactElement => {
  const isLight = tone === "light";

  return (
    <div
      data-reveal="rise"
      className={`px-6 py-10 md:px-10 ${
        isLight
          ? "border border-[var(--keepers-line-warm)] bg-keepers-warm-deep/50"
          : "border border-[var(--keepers-line)] bg-keepers-charcoal/60"
      }`}
    >
      <p className="eyebrow mb-3">Status</p>
      <h3
        className={`font-display text-3xl md:text-4xl ${
          isLight ? "text-keepers-ink" : "text-keepers-ivory"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-3 max-w-xl leading-relaxed ${
          isLight ? "text-keepers-ink-soft" : "text-keepers-greige"
        }`}
      >
        {message}
      </p>
    </div>
  );
};
