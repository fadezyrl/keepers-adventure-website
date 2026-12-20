import { cache } from "react";
import { aboutCopy, homeCopy } from "@/data/site-copy";
import {
  CONTACTS,
  CTA,
  NAV_FOOTER,
  NAV_PRIMARY,
  SITE_CLOSING,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/site";
import { getPublishedWebsite } from "@/lib/api";
import type {
  WebsiteAboutContent,
  WebsiteCommunityContent,
  WebsiteContactContent,
  WebsiteExperienceContent,
  WebsiteFinalContent,
  WebsiteFooterContent,
  WebsiteGarageContent,
  WebsiteHeroContent,
  WebsiteNavContent,
  WebsitePhilosophyContent,
  WebsiteSeoContent,
  PublishedWebsiteContent,
} from "@/lib/types";

export type ResolvedWebsiteContent = {
  hero: WebsiteHeroContent;
  philosophy: WebsitePhilosophyContent;
  community: WebsiteCommunityContent;
  experience: WebsiteExperienceContent;
  garage: WebsiteGarageContent;
  about: WebsiteAboutContent;
  contact: WebsiteContactContent;
  navigation: WebsiteNavContent;
  footer: WebsiteFooterContent;
  seo: WebsiteSeoContent;
  final: WebsiteFinalContent;
};

export const WEBSITE_FALLBACK: ResolvedWebsiteContent = {
  hero: {
    eyebrow: "Keepers Adventures",
    headlineLine1: homeCopy.hero.headline[0],
    headlineLine2: homeCopy.hero.headline[1],
    support: homeCopy.hero.support,
    imageUrl: "/media/heroes/home.jpg",
    videoUrl: "",
    imageAlt: "Keepers Adventures vehicles at sunset in the desert",
    useCarousel: true,
    primaryCtaLabel: homeCopy.hero.primaryCta,
    primaryCtaHref: CTA.exploreAdventures.href,
    secondaryCtaLabel: homeCopy.hero.secondaryCta,
    secondaryCtaHref: CTA.becomeKeeper.href,
  },
  philosophy: {
    headline: homeCopy.philosophy.headline,
    body: [...homeCopy.philosophy.body],
    imageUrl: "/media/gallery/03-hatta.jpg",
    imageAlt: "Keepers convoy on rugged terrain",
    closing: "Explore. Connect.\nLearn. Live.",
  },
  community: {
    headline: homeCopy.community.headline,
    body: homeCopy.community.body,
    imageUrl: "/media/gallery/04-liwa.jpg",
    imageAlt: "Desert expedition atmosphere",
    pageIntro:
      "Keepers is built on belonging, shared experience, and disciplined adventure. Rangers and Pre-Rangers organize and guide. Members participate, learn, and look after one another on and off the trail.",
    privacyNote:
      "Private member posts and personal contact details stay in the app — never on the public web.",
  },
  experience: {
    headline: homeCopy.experience.headline,
    support:
      "Capabilities available to approved members inside the Keepers App — described only where the product is already implemented.",
    items: homeCopy.experience.items.map((item) => ({ ...item })),
  },
  garage: {
    headline: homeCopy.garage.headline,
    body: homeCopy.garage.body,
    imageUrl: "/media/vehicles/primary.jpg",
    imageAlt: "Off-road vehicle build detail",
    pageBody:
      "Approved members maintain vehicle profiles in the Keepers App — make, model, imagery, and readiness details used when joining adventures. This public page celebrates the culture without inventing private build specifications.",
    secondaryImageUrl: "/media/gallery/logo-on-vehicle.jpg",
  },
  about: {
    title: "NOT JUST OFF-ROAD.\nA WAY OF LIFE.",
    mission: aboutCopy.mission,
    philosophy: aboutCopy.philosophy,
    region: aboutCopy.region,
    closing: aboutCopy.closing,
    imageUrl: "/media/heroes/about.jpg",
    imageAlt: "Keepers Adventures community announcement",
  },
  contact: {
    headline: "GET IN TOUCH.",
    intro:
      "Membership questions, adventure enquiries, partnerships, and app support. We respond within 1–2 business days.",
    supportEmail: CONTACTS.supportEmail,
    helloEmail: CONTACTS.helloEmail,
    instagramUrl: CONTACTS.instagramUrl,
    instagramHandle: CONTACTS.instagramHandle,
    membershipTitle: "Membership is approved through the Keepers App.",
    membershipBody:
      "Create an account in the app, complete your profile, and wait for approval. Use this form if you need help getting started or have a partnership enquiry.",
  },
  navigation: {
    primary: NAV_PRIMARY.map((item) => ({ ...item })),
    footer: NAV_FOOTER.map((item) => ({ ...item })),
    ctaLabel: CTA.becomeKeeper.label,
    ctaHref: CTA.becomeKeeper.href,
  },
  footer: {
    tagline: SITE_TAGLINE,
    closing: SITE_CLOSING,
    appNote:
      "The Keepers App is the home for membership, adventure registration, Academy, and convoy tools. Store listings will be linked here when published.",
    copyright: "© 2026 Keepers Adventures. All rights reserved.",
  },
  seo: {
    siteName: SITE_NAME,
    defaultDescription: SITE_DESCRIPTION,
    ogImageUrl: "/media/heroes/home.jpg",
    pages: {
      home: { title: "", description: "" },
      about: { title: "About", description: aboutCopy.mission },
      contact: {
        title: "Contact",
        description:
          "Contact Keepers Adventures for membership, adventure, partnership, or app support enquiries.",
      },
      adventures: {
        title: "Adventures",
        description:
          "Discover published Keepers Adventures expeditions — locations, dates, difficulty, and registration availability.",
      },
      community: {
        title: "Community",
        description:
          "The Keepers community — Rangers, Pre-Rangers, and members united by responsible adventure.",
      },
      academy: {
        title: "Keepers Academy",
        description:
          "Learn the terrain with Keepers Academy — structured training for responsible adventure.",
      },
      garage: {
        title: "Garage",
        description:
          "Celebrate vehicle culture — the builds that carry Keepers into unexplored terrain.",
      },
      sponsors: {
        title: "Sponsors & Partners",
        description:
          "Official Keepers Adventures partners who support responsible exploration.",
      },
    },
  },
  final: {
    headline: homeCopy.final.headline,
    body: homeCopy.final.body,
    primaryCtaLabel: CTA.becomeKeeper.label,
    primaryCtaHref: CTA.becomeKeeper.href,
    secondaryCtaLabel: CTA.exploreAdventures.label,
    secondaryCtaHref: CTA.exploreAdventures.href,
  },
};

const mergeSection = <T extends Record<string, unknown>>(
  fallback: T,
  published?: Partial<T> | null,
): T => {
  if (!published) return fallback;
  return { ...fallback, ...published };
};

export const resolveWebsiteContent = (
  published?: PublishedWebsiteContent | null,
): ResolvedWebsiteContent => {
  const sections = published?.sections || {};
  return {
    hero: mergeSection(WEBSITE_FALLBACK.hero, sections.hero),
    philosophy: mergeSection(WEBSITE_FALLBACK.philosophy, sections.philosophy),
    community: mergeSection(WEBSITE_FALLBACK.community, sections.community),
    experience: mergeSection(WEBSITE_FALLBACK.experience, sections.experience),
    garage: mergeSection(WEBSITE_FALLBACK.garage, sections.garage),
    about: mergeSection(WEBSITE_FALLBACK.about, sections.about),
    contact: mergeSection(WEBSITE_FALLBACK.contact, sections.contact),
    navigation: mergeSection(WEBSITE_FALLBACK.navigation, sections.navigation),
    footer: mergeSection(WEBSITE_FALLBACK.footer, sections.footer),
    seo: {
      ...WEBSITE_FALLBACK.seo,
      ...(sections.seo || {}),
      pages: {
        ...WEBSITE_FALLBACK.seo.pages,
        ...(sections.seo?.pages || {}),
      },
    },
    final: mergeSection(WEBSITE_FALLBACK.final, sections.final),
  };
};

export const getWebsiteContent = cache(
  async (): Promise<ResolvedWebsiteContent> => {
    const result = await getPublishedWebsite();
    return resolveWebsiteContent(result.data);
  },
);
