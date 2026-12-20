import Image from "next/image";

interface MediaImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
}

const isOptimizable = (src: string): boolean => {
  if (src.startsWith("/")) return true;
  try {
    const url = new URL(src);
    return url.protocol === "https:" && url.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
};

// Fills its positioned parent. Unknown remote hosts skip the optimizer.
const MediaImage = ({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  objectPosition,
}: MediaImageProps): React.JSX.Element => (
  <Image
    src={src}
    alt={alt}
    fill
    sizes={sizes}
    priority={priority}
    unoptimized={!isOptimizable(src)}
    className={`object-cover ${className}`}
    style={objectPosition ? { objectPosition } : undefined}
  />
);

export default MediaImage;
