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
  WebsiteAcademyContent,
  WebsiteAdventuresContent,
  WebsiteCommunityContent,
  WebsiteContactContent,
  WebsiteExperienceContent,
  WebsiteFinalContent,
  WebsiteFooterContent,
  WebsiteGarageContent,
  WebsiteHeroContent,
  WebsiteJoinContent,
  WebsiteLegalContent,
  WebsiteNavContent,
  WebsitePastContent,
  WebsitePhilosophyContent,
  WebsiteSeoContent,
  WebsiteSponsorsContent,
  PublishedWebsiteContent,
} from "@/lib/types";

export type ResolvedWebsiteContent = {
  hero: WebsiteHeroContent;
  philosophy: WebsitePhilosophyContent;
  adventures: WebsiteAdventuresContent;
  past: WebsitePastContent;
  community: WebsiteCommunityContent;
  experience: WebsiteExperienceContent;
  academy: WebsiteAcademyContent;
  garage: WebsiteGarageContent;
  sponsors: WebsiteSponsorsContent;
  about: WebsiteAboutContent;
  contact: WebsiteContactContent;
  join: WebsiteJoinContent;
  legal: WebsiteLegalContent;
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
    eyebrow: "Philosophy",
    headline: homeCopy.philosophy.headline,
    body: [...homeCopy.philosophy.body],
    imageUrl: "/media/gallery/03-hatta.jpg",
    imageAlt: "Keepers convoy on rugged terrain",
    closing: "Explore. Connect.\nLearn. Live.",
  },
  adventures: {
    eyebrow: "Adventures",
    pageEyebrow: "Discover",
    headline: homeCopy.adventures.headline,
    support: homeCopy.adventures.support,
    pageNote: "Registration is completed by approved members in the Keepers App.",
    emptyTitle: "No upcoming adventures yet",
    empty: homeCopy.adventures.empty,
    emptyFilterTitle: "No matching adventures",
    emptyFilterMessage:
      "No published upcoming adventures match your filters right now.",
    errorTitle: homeCopy.adventures.errorTitle,
    errorMessage: homeCopy.adventures.errorMessage,
    viewAll: homeCopy.adventures.viewAll,
    viewAdventure: homeCopy.adventures.viewAdventure,
    joinAdventure: homeCopy.adventures.joinAdventure,
    searchPlaceholder: "Search by name or location",
    filterLabel: "Filter",
    searchingLabel: "Searching…",
    allDifficultiesLabel: "All difficulties",
    dateTba: "Date TBA",
    locationTba: "Location TBA",
    registrationOpen: "Registration open",
    registrationFull: "Full",
    registrationUnavailable: "Unavailable",
    detailUnavailableTitle: "Adventure unavailable",
    detailUnavailableBody: "We could not load this adventure from the Keepers API.",
    backToAdventures: "Back to adventures",
    aboutHeading: "About this adventure",
    routeHeading: "Route",
    requirementsHeading: "Requirements",
    safetyHeading: "Safety & instructions",
    galleryHeading: "Gallery",
    registrationEyebrow: "Registration",
    archiveEyebrow: "Archive",
    spacesAvailable: "Spaces available",
    currentlyFull: "Currently full",
    notOpen: "Not open",
    alreadyTakenPlace: "This adventure has already taken place",
    registrationNote:
      "Adventure registration is completed by approved members in the Keepers App. This website does not process registrations directly.",
    archiveNote:
      "Join Adventure is available for published upcoming trips. This page remains as a record of the published adventure.",
    becomeKeeperLabel: "Become a Keeper",
    allAdventuresLabel: "All adventures",
    contactSupportLabel: "Contact support",
    contactSupportNote: "if you need help with membership or the app.",
    fallbackCoverUrl: "/media/trips/liwa.jpg",
  },
  past: {
    eyebrow: "Archive",
    headline: homeCopy.pastAdventures.headline,
    support: homeCopy.pastAdventures.support,
    empty: homeCopy.pastAdventures.empty,
    errorTitle: homeCopy.pastAdventures.errorTitle,
    errorMessage: homeCopy.pastAdventures.errorMessage,
    viewAdventure: homeCopy.pastAdventures.viewAdventure,
    fallbackDescription: "A completed Keepers adventure from the published archive.",
  },
  community: {
    eyebrow: "Community",
    headline: homeCopy.community.headline,
    body: homeCopy.community.body,
    imageUrl: "/media/gallery/04-liwa.jpg",
    imageAlt: "Desert expedition atmosphere",
    ctaLabel: "Enter the community",
    ctaHref: "/community",
    collageImage1Url: "/media/gallery/05-night.jpg",
    collageImage1Alt: "Night convoy under desert sky",
    collageImage2Url: "/media/gallery/06-jebel.jpg",
    collageImage2Alt: "Mountain trail convoy",
    collageEyebrow: "Rangers · Pre-Rangers",
    collageHeadline: "Guided by those who know the terrain.",
    pageEyebrow: "Community",
    pageIntro:
      "Keepers is built on belonging, shared experience, and disciplined adventure. Rangers and Pre-Rangers organize and guide. Members participate, learn, and look after one another on and off the trail.",
    privacyNote:
      "Private member posts and personal contact details stay in the app — never on the public web.",
    roles: [
      {
        title: "Rangers",
        text: "Experienced organizers who create adventures, scout routes, and uphold safety standards.",
      },
      {
        title: "Pre-Rangers",
        text: "Developing leaders supporting operations, convoy readiness, and member experience.",
      },
      {
        title: "Members",
        text: "The collective — registering for drives, building capability, and contributing to community culture.",
      },
    ],
    galleryHeadline: "Gallery",
    galleryUnavailable: "Gallery photos are temporarily unavailable.",
    galleryEmpty: "Published gallery photos will appear here.",
    appImageUrl: "/media/gallery/07-fossil.jpg",
    appImageAlt: "Shared expedition landscape",
    appHeadline: "Live the community in the app",
    appBody:
      "The Keepers App hosts the community feed, member discovery, trip chat, and adventure albums for approved members. This public page introduces the culture — membership unlocks participation.",
  },
  experience: {
    eyebrow: "The Keepers Experience",
    headline: homeCopy.experience.headline,
    support:
      "Capabilities available to approved members inside the Keepers App — described only where the product is already implemented.",
    items: homeCopy.experience.items.map((item) => ({ ...item })),
  },
  academy: {
    eyebrow: "Keepers Academy",
    headline: homeCopy.academy.headline,
    body: homeCopy.academy.body,
    emptyTitle: "Curriculum listing",
    empty: homeCopy.academy.empty,
    imageUrl: "/media/events/workshop.jpg",
    imageAlt: "Keepers Academy training atmosphere",
    pageImageUrl: "/media/events/workshop.jpg",
    pageImageAlt: "Training-focused Keepers atmosphere",
    badgeEyebrow: "In the app",
    badgeBody: "Lessons, assessments and certificates for approved members.",
    exploreLabel: "Explore Academy",
    pageEmptyTitle: "No published manuals yet",
    errorTitle: "Academy listing unavailable",
    errorMessage: "Published manuals will appear when the Keepers API is reachable.",
    lessonsNote: "Lessons & certificates in the Keepers App",
    manualFallbackLabel: "Manual",
  },
  garage: {
    eyebrow: "Garage",
    headline: homeCopy.garage.headline,
    body: homeCopy.garage.body,
    imageUrl: "/media/vehicles/primary.jpg",
    imageAlt: "Off-road vehicle build detail",
    ctaLabel: "Enter the garage",
    ctaHref: "/garage",
    overlayEyebrow: "Vehicle culture",
    overlayHeadline: "The machines that carry the convoy into unexplored ground.",
    pageEyebrow: "Garage",
    pageHeading: "Digital garage profiles",
    pageBody:
      "Approved members maintain vehicle profiles in the Keepers App — make, model, imagery, and readiness details used when joining adventures. This public page celebrates the culture without inventing private build specifications.",
    secondaryImageUrl: "/media/gallery/logo-on-vehicle.jpg",
    secondaryImageAlt: "Keepers branding on expedition vehicle",
  },
  sponsors: {
    eyebrow: "Sponsors & Partners",
    headline: homeCopy.sponsors.headline,
    viewAllLabel: "All partners",
    emptyTitle: "Partners coming soon",
    empty: homeCopy.sponsors.empty,
    pageEyebrow: "Partners",
    pageIntro:
      "Official approved partners only. Partnerships are managed through the Keepers Admin Portal — this page never invents brands or claims.",
    pageEmptyTitle: "No partners listed yet",
    errorTitle: "Partners unavailable",
    errorMessage: "Sponsor records could not be loaded from the Keepers API.",
    visitLabel: "Visit partner",
  },
  about: {
    eyebrow: "About Keepers",
    title: "NOT JUST OFF-ROAD.\nA WAY OF LIFE.",
    mission: aboutCopy.mission,
    philosophyLabel: "Philosophy",
    philosophy: aboutCopy.philosophy,
    regionLabel: "Region",
    region: aboutCopy.region,
    closing: aboutCopy.closing,
    imageUrl: "/media/heroes/about.jpg",
    imageAlt: "Keepers Adventures community announcement",
  },
  contact: {
    eyebrow: "Contact",
    headline: "GET IN TOUCH.",
    intro:
      "Membership questions, adventure enquiries, partnerships, and app support. We respond within 1–2 business days.",
    formHeading: "Send a message",
    nameLabel: "Name",
    emailLabel: "Email",
    topicLabel: "Topic",
    messageLabel: "Message",
    submitLabel: "Open email draft",
    successNote:
      "Your email client should open a draft. If nothing opened, email us directly — this site does not claim a message was delivered until you send it.",
    supportEmail: CONTACTS.supportEmail,
    helloEmail: CONTACTS.helloEmail,
    instagramUrl: CONTACTS.instagramUrl,
    instagramHandle: CONTACTS.instagramHandle,
    membershipEyebrow: "Become a Keeper",
    membershipTitle: "Membership is approved through the Keepers App.",
    membershipBody:
      "Create an account in the app, complete your profile, and wait for approval. Use this form if you need help getting started or have a partnership enquiry.",
    supportLabel: "Support",
    generalLabel: "General",
    instagramLabel: "Instagram",
  },
  join: { ...homeCopy.join, playStoreNote: "The Android listing is not published yet. Open the Keepers App if it is already installed, or use this page again after the Play Store listing is live." },
  legal: {
    eyebrow: "Legal",
    privacyLabel: "Privacy Policy",
    termsLabel: "Terms & Conditions",
    lastUpdatedLabel: "Last updated",
    onThisPageLabel: "On this page",
    privacyContactLabel: "Privacy requests",
    termsContactLabel: "Questions",
    unavailableMessage: "This legal document is temporarily unavailable. Please contact",
  },
  navigation: {
    primary: NAV_PRIMARY.map((item) => ({ ...item })),
    footer: NAV_FOOTER.map((item) => ({ ...item })),
    ctaLabel: CTA.becomeKeeper.label,
    ctaHref: CTA.becomeKeeper.href,
    menuLabel: "Menu",
    skipLabel: "Skip to content",
  },
  footer: {
    tagline: SITE_TAGLINE,
    closing: SITE_CLOSING,
    exploreLabel: "Explore",
    connectLabel: "Connect",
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
      privacy: {
        title: "Privacy Policy",
        description:
          "Privacy Policy for the Keepers Adventures mobile app and membership services.",
      },
      terms: {
        title: "Terms & Conditions",
        description:
          "Terms & Conditions for Keepers Adventures membership, adventures, and club services.",
      },
    },
  },
  final: {
    eyebrow: "Start here",
    headline: homeCopy.final.headline,
    body: homeCopy.final.body,
    primaryCtaLabel: CTA.becomeKeeper.label,
    primaryCtaHref: CTA.becomeKeeper.href,
    secondaryCtaLabel: CTA.exploreAdventures.label,
    secondaryCtaHref: CTA.exploreAdventures.href,
    appNote: "App store links will appear when published.",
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
  const community = mergeSection(WEBSITE_FALLBACK.community, sections.community);
  return {
    hero: mergeSection(WEBSITE_FALLBACK.hero, sections.hero),
    philosophy: mergeSection(WEBSITE_FALLBACK.philosophy, sections.philosophy),
    adventures: mergeSection(WEBSITE_FALLBACK.adventures, sections.adventures),
    past: mergeSection(WEBSITE_FALLBACK.past, sections.past),
    community: {
      ...community,
      roles:
        Array.isArray(community.roles) && community.roles.length > 0
          ? community.roles
          : WEBSITE_FALLBACK.community.roles,
    },
    experience: mergeSection(WEBSITE_FALLBACK.experience, sections.experience),
    academy: mergeSection(WEBSITE_FALLBACK.academy, sections.academy),
    garage: mergeSection(WEBSITE_FALLBACK.garage, sections.garage),
    sponsors: mergeSection(WEBSITE_FALLBACK.sponsors, sections.sponsors),
    about: mergeSection(WEBSITE_FALLBACK.about, sections.about),
    contact: mergeSection(WEBSITE_FALLBACK.contact, sections.contact),
    join: mergeSection(WEBSITE_FALLBACK.join, sections.join),
    legal: mergeSection(WEBSITE_FALLBACK.legal, sections.legal),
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
