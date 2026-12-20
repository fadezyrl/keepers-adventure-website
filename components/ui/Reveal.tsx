import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealVariant = "rise" | "fade" | "clip" | "line";
type RevealMode = "scroll" | "load";

interface RevealProps {
  children?: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  mode?: RevealMode;
  step?: number;
  className?: string;
}

const SCROLL_CLASSES: Record<RevealVariant, string> = {
  rise: "reveal",
  fade: "reveal-fade",
  clip: "reveal-clip",
  line: "reveal-line",
};

const LOAD_CLASSES: Record<RevealVariant, string> = {
  rise: "motion-rise",
  fade: "motion-fade",
  clip: "motion-clip",
  line: "motion-grow",
};

// Pure CSS motion: scroll-driven (view timeline) or on-load with a stagger step.
// Both are disabled by the prefers-reduced-motion rules in globals.css.
const Reveal = ({
  children,
  as: Tag = "div",
  variant = "rise",
  mode = "scroll",
  step = 0,
  className = "",
}: RevealProps): React.JSX.Element => {
  const style =
    mode === "load"
      ? ({ "--delay": step * 130 } as CSSProperties)
      : ({
          "--r0": `${step * 7}%`,
          "--r1": `${55 + step * 7}%`,
        } as CSSProperties);
  const motionClass =
    mode === "load" ? LOAD_CLASSES[variant] : SCROLL_CLASSES[variant];

  return (
    <Tag className={`${motionClass} ${className}`} style={style}>
      {children}
    </Tag>
  );
};

export default Reveal;
