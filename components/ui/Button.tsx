import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Tone = "dark" | "light";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  tone?: Tone;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  type?: never;
  onClick?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

const styles: Record<Tone, Record<Variant, string>> = {
  dark: {
    primary:
      "bg-keepers-orange text-keepers-black hover:bg-keepers-orange-soft border border-transparent",
    secondary:
      "bg-transparent text-keepers-ivory border border-keepers-ivory/35 hover:border-keepers-orange hover:text-keepers-orange",
    ghost:
      "bg-transparent text-keepers-greige border border-transparent hover:text-keepers-ivory",
  },
  light: {
    primary:
      "bg-keepers-orange text-keepers-black hover:bg-keepers-orange-soft border border-transparent",
    secondary:
      "bg-transparent text-keepers-ink border border-keepers-ink/25 hover:border-keepers-orange hover:text-keepers-orange",
    ghost:
      "bg-transparent text-keepers-muted-warm border border-transparent hover:text-keepers-ink",
  },
};

const base =
  "inline-flex items-center justify-center gap-2 px-6 py-3 text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-300";

export const Button = (
  props: ButtonAsLink | ButtonAsButton,
): React.ReactElement => {
  const {
    children,
    variant = "primary",
    tone = "dark",
    className = "",
  } = props;
  const cls = `${base} ${styles[tone][variant]} ${className}`;

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type || "button"} onClick={props.onClick} className={cls}>
      {children}
    </button>
  );
};
