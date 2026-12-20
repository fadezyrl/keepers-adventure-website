type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

export const SectionHeading = ({
  eyebrow,
  title,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps): React.ReactElement => {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor =
    tone === "light" ? "text-keepers-ink" : "text-keepers-ivory";

  return (
    <div className={`max-w-4xl ${alignCls} ${className}`} data-reveal="rise">
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <h2
        className={`font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[0.95] whitespace-pre-line ${titleColor}`}
      >
        {title}
      </h2>
    </div>
  );
};
