import Image from "next/image";

type BrandVariant = "complete" | "emblem" | "wordmark";
type BrandTone = "light" | "dark";

const BRAND_ASPECT: Record<BrandVariant, number> = {
  complete: 4.0115,
  emblem: 1,
  wordmark: 4.0115,
};

const BRAND_PATHS: Record<BrandVariant, Record<"light" | "dark", string>> = {
  complete: {
    light: "/brand/logo-light.png",
    dark: "/brand/logo-dark.png",
  },
  emblem: {
    light: "/brand/app-icon.png",
    dark: "/brand/app-icon.png",
  },
  wordmark: {
    light: "/brand/logo-light.png",
    dark: "/brand/logo-dark.png",
  },
};

type BrandLogoProps = {
  variant?: BrandVariant;
  /** Surface tone: dark surface → light (white) mark */
  tone?: BrandTone;
  height?: number;
  className?: string;
  priority?: boolean;
};

export const BrandLogo = ({
  variant = "wordmark",
  tone = "dark",
  height = 28,
  className = "",
  priority = false,
}: BrandLogoProps): React.ReactElement => {
  const src = tone === "dark" ? BRAND_PATHS[variant].light : BRAND_PATHS[variant].dark;
  const width = Math.round(height * BRAND_ASPECT[variant]);

  return (
    <Image
      src={src}
      alt="Keepers Adventures"
      width={width}
      height={height}
      className={className}
      priority={priority}
      style={{ width: "auto", height }}
    />
  );
};
