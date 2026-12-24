"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import {
  CONTACTS,
  CTA,
  NAV_FOOTER,
  NAV_PRIMARY,
  SITE_TAGLINE,
} from "@/lib/site";
import type { WebsiteNavItem } from "@/lib/types";

type SiteHeaderProps = {
  primaryNav?: WebsiteNavItem[];
  footerNav?: WebsiteNavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  tagline?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  menuLabel?: string;
};

const SCROLL_TOP_THRESHOLD = 24;
const SCROLL_DELTA = 8;

export const SiteHeader = ({
  primaryNav = [...NAV_PRIMARY],
  footerNav = [...NAV_FOOTER],
  ctaLabel = CTA.becomeKeeper.label,
  ctaHref = CTA.becomeKeeper.href,
  tagline = SITE_TAGLINE,
  instagramUrl = CONTACTS.instagramUrl,
  instagramHandle = CONTACTS.instagramHandle,
  menuLabel = "Menu",
}: SiteHeaderProps): React.ReactElement => {
  const pathname = usePathname();
  const mobileLinks = [
    ...primaryNav,
    ...footerNav.filter(
      (item) => !primaryNav.some((primary) => primary.href === item.href),
    ),
  ];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [routePath, setRoutePath] = useState(pathname);
  const lastScrollY = useRef(0);

  if (routePath !== pathname) {
    setRoutePath(pathname);
    setOpen(false);
    setHidden(false);
  }

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = (): void => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY.current;

      setScrolled(currentY > SCROLL_TOP_THRESHOLD);

      if (open || currentY <= SCROLL_TOP_THRESHOLD) {
        setHidden(false);
      } else if (delta > SCROLL_DELTA) {
        setHidden(true);
      } else if (delta < -SCROLL_DELTA) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = (): void => setOpen(false);
  const headerSolid = scrolled || open;

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-50 ${
          hidden && !open ? "is-hidden" : ""
        } ${
          headerSolid
            ? "border-b border-[var(--keepers-line)] bg-keepers-black"
            : "bg-transparent"
        }`}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="section-pad flex h-[4.25rem] items-center justify-between gap-4 md:h-[4.75rem]">
          <Link
            href="/"
            aria-label="Keepers Adventures home"
            className="relative z-20"
            onClick={closeMenu}
          >
            <BrandLogo variant="wordmark" tone="dark" height={32} priority />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {primaryNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[0.72rem] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? "text-keepers-orange"
                      : "text-keepers-greige hover:text-keepers-ivory"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link
              href={ctaHref}
              className="inline-flex items-center bg-keepers-orange px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.16em] uppercase text-keepers-black transition-colors hover:bg-keepers-orange-soft"
            >
              {ctaLabel}
            </Link>
          </div>

          <button
            type="button"
            className="relative z-20 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{menuLabel}</span>
            <span className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 h-px w-full bg-keepers-ivory transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px bg-keepers-ivory transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "w-0 opacity-0" : "w-4 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-keepers-ivory transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-nav"
        className={`mobile-nav-panel lg:hidden ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mobile-nav-scrim" aria-hidden />

        <nav
          className="section-pad relative z-10 flex h-full flex-col overflow-y-auto pt-[5.25rem] pb-8"
          aria-label="Mobile"
        >
          <p
            className="mobile-nav-item eyebrow text-keepers-sand"
            style={{ ["--i" as string]: 0 }}
          >
            {menuLabel}
          </p>

          <ul className="mt-6">
            {mobileLinks.map((item, index) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li
                  key={item.href}
                  className="mobile-nav-item border-b border-[var(--keepers-line)]"
                  style={{ ["--i" as string]: index + 1 }}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="flex items-baseline gap-4 py-3.5"
                  >
                    <span className="w-8 font-display text-lg text-keepers-orange">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[2.15rem] leading-none ${
                        active ? "text-keepers-orange" : "text-keepers-ivory"
                      }`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div
            className="mobile-nav-item mt-auto pt-8"
            style={{ ["--i" as string]: mobileLinks.length + 2 }}
          >
            <Link
              href={ctaHref}
              onClick={closeMenu}
              className="flex w-full items-center justify-center bg-keepers-orange px-6 py-4 text-[0.72rem] font-semibold tracking-[0.16em] uppercase text-keepers-black"
            >
              {ctaLabel}
            </Link>
            <p className="mt-6 font-display text-xl leading-snug text-keepers-warm">
              {tagline}
            </p>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-keepers-stone"
            >
              Instagram {instagramHandle}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};
