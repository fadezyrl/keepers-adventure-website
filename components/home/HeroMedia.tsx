"use client";

import { useEffect, useState } from "react";
import MediaImage from "@/components/ui/MediaImage";
import type { PublicHeroSlide } from "@/lib/types";

type HeroMediaProps = {
  imageUrl: string;
  videoUrl: string;
  imageAlt: string;
  slides: PublicHeroSlide[];
  useCarousel: boolean;
};

export const HeroMedia = ({
  imageUrl,
  videoUrl,
  imageAlt,
  slides,
  useCarousel,
}: HeroMediaProps): React.ReactElement => {
  const activeSlides = useCarousel ? slides.filter((slide) => slide.image) : [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (activeSlides.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % activeSlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [activeSlides.length]);

  if (videoUrl) {
    return (
      <video
        className="hero-kenburns h-full w-full object-cover object-[50%_58%]"
        autoPlay
        muted
        loop
        playsInline
        poster={imageUrl || undefined}
        aria-label={imageAlt}
      >
        <source src={videoUrl} />
      </video>
    );
  }

  const current = activeSlides[index] || null;
  const src = current?.image || imageUrl;
  const alt = current?.title || imageAlt;

  return (
    <MediaImage
      src={src}
      alt={alt}
      sizes="100vw"
      priority
      className="hero-kenburns object-cover object-[50%_58%]"
    />
  );
};
