"use client";

import { usePathname } from "next/navigation";
import {
  useEffect,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

type RevealVariant = "rise" | "fade" | "media";

type RevealProps = {
  children?: ReactNode;
  as?: ElementType;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
};

const REVEAL_SELECTOR = "[data-reveal]";

const markVisible = (node: Element): void => {
  node.classList.add("is-visible");
};

export const RevealObserver = (): null => {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    root.classList.add("reveal-ready");

    const nodes = Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    if (reduceMotion) {
      nodes.forEach(markVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    const observeNode = (node: Element): void => {
      if (node.classList.contains("is-visible")) return;
      observer.observe(node);
    };

    nodes.forEach(observeNode);

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((added) => {
          if (!(added instanceof HTMLElement)) return;
          if (added.matches(REVEAL_SELECTOR)) observeNode(added);
          added.querySelectorAll(REVEAL_SELECTOR).forEach(observeNode);
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return null;
};

export const Reveal = ({
  children,
  as: Tag = "div",
  variant = "rise",
  delay = 0,
  className = "",
}: RevealProps): React.ReactElement => {
  const style = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <Tag
      className={className}
      data-reveal={variant}
      style={style}
    >
      {children}
    </Tag>
  );
};
