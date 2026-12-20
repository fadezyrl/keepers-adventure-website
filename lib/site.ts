import type { Metadata } from "next";

export const SITE_NAME = "Keepers Adventures";
export const SITE_TAGLINE = "Not just off-road. A way of life.";
export const SITE_CLOSING = "Explore. Connect. Learn. Live.";
export const SITE_DESCRIPTION =
  "Keepers Adventures is a premium off-road community and adventure ecosystem. Organized expeditions, Ranger-led experiences, Academy training, and a connected lifestyle — beginning in the UAE and Oman.";
export const defaultDescription = SITE_DESCRIPTION;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3001";

export const CONTACTS = {
  supportEmail: "support@keepers.ae",
  helloEmail: "hello@keepersadventures.ae",
  support: "support@keepers.ae",
  hello: "hello@keepersadventures.ae",
  instagramUrl: "https://www.instagram.com/keepersadventure/",
  instagramHandle: "@keepersadventure",
} as const;

export const SOCIAL = {
  instagram: CONTACTS.instagramUrl,
} as const;

export const MEMBERSHIP_HREF = "/contact#membership";

export const NAV_PRIMARY = [
  { href: "/", label: "Home" },
  { href: "/adventures", label: "Adventures" },
  { href: "/community", label: "Community" },
  { href: "/academy", label: "Academy" },
  { href: "/about", label: "About" },
] as const;

export const NAV_FOOTER = [
  { href: "/adventures", label: "Adventures" },
  { href: "/community", label: "Community" },
  { href: "/academy", label: "Academy" },
  { href: "/garage", label: "Garage" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const CTA = {
  becomeKeeper: { href: MEMBERSHIP_HREF, label: "Become a Keeper" },
  exploreAdventures: { href: "/adventures", label: "Explore Adventures" },
} as const;

export const buildMetadata = ({
  title,
  description = SITE_DESCRIPTION,
  path = "/",
  image = "/media/heroes/home.jpg",
  siteName = SITE_NAME,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  siteName?: string;
} = {}): Metadata => {
  const pageTitle = title
    ? `${title} — ${siteName}`
    : `${siteName} — Not Just Off-Road. A Way of Life.`;
  const url = `${SITE_URL}${path === "/" ? "" : path}`;

  return {
    title: title ? { absolute: pageTitle } : pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_AE",
      url,
      siteName,
      title: pageTitle,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [image],
    },
  };
};
