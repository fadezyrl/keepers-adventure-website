export type ApiEnvelope<T> = {
  success: boolean;
  data: T;
  message?: string;
  error?: { code: string; message: string };
};

export type PublicAdventure = {
  id: string;
  title: string;
  description: string | null;
  destination: string | null;
  meetingPoint: string | null;
  date: string | null;
  time: string | null;
  difficulty: string | null;
  category: string | null;
  coverImage: string | null;
  maxParticipants: number | null;
  registeredCount: number;
  registrationAvailability: "open" | "full" | "unavailable";
  vehicleRequirements: string | null;
  instructions: string | null;
  routeSummary: string | null;
  locationLabel: string | null;
  status: string;
  gallery?: { url: string; caption: string | null }[];
};

export type PublicSponsor = {
  id: string;
  name: string;
  logo: string | null;
  url: string | null;
  description: string | null;
  placement: string;
  displayOrder: number;
  isActive: boolean;
};

export type PublicGalleryItem = {
  id: string;
  image: string;
  caption: string | null;
  tripId: string | null;
  displayOrder: number;
  isActive: boolean;
};

export type PublicAcademyManual = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  volumeLabel: string | null;
  tagline: string | null;
  lessonCount: number | null;
  publishedAt: string | null;
};

export type PublicDocument = {
  slug: string;
  title: string;
  content: string | null;
  documentType: string | null;
  fileUrl: string | null;
  version: string | null;
  updatedAt: string | null;
};

export type PublicSiteSettings = {
  supportEmail: string;
  contactEmail: string;
  instagramUrl: string;
};

export type PublicHeroSlide = {
  id: string;
  title: string | null;
  subtitle: string | null;
  image: string;
  tripId: string | null;
  displayOrder: number;
  isActive: boolean;
};

export type WebsiteNavItem = {
  href: string;
  label: string;
};

export type WebsiteHeroContent = {
  eyebrow: string;
  headlineLine1: string;
  headlineLine2: string;
  support: string;
  imageUrl: string;
  videoUrl: string;
  imageAlt: string;
  useCarousel: boolean;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
};

export type WebsitePhilosophyContent = {
  headline: string;
  body: string[];
  imageUrl: string;
  imageAlt: string;
  closing: string;
};

export type WebsiteCommunityContent = {
  headline: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  pageIntro: string;
  privacyNote: string;
};

export type WebsiteExperienceContent = {
  headline: string;
  support: string;
  items: Array<{ title: string; text: string }>;
};

export type WebsiteGarageContent = {
  headline: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  pageBody: string;
  secondaryImageUrl: string;
};

export type WebsiteAboutContent = {
  title: string;
  mission: string;
  philosophy: string;
  region: string;
  closing: string;
  imageUrl: string;
  imageAlt: string;
};

export type WebsiteContactContent = {
  headline: string;
  intro: string;
  supportEmail: string;
  helloEmail: string;
  instagramUrl: string;
  instagramHandle: string;
  membershipTitle: string;
  membershipBody: string;
};

export type WebsiteNavContent = {
  primary: WebsiteNavItem[];
  footer: WebsiteNavItem[];
  ctaLabel: string;
  ctaHref: string;
};

export type WebsiteFooterContent = {
  tagline: string;
  closing: string;
  appNote: string;
  copyright: string;
};

export type WebsiteSeoPage = {
  title: string;
  description: string;
};

export type WebsiteSeoContent = {
  siteName: string;
  defaultDescription: string;
  ogImageUrl: string;
  pages: Record<string, WebsiteSeoPage>;
};

export type WebsiteFinalContent = {
  headline: string;
  body: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
};

export type PublishedWebsiteContent = {
  sections: {
    hero?: WebsiteHeroContent;
    philosophy?: WebsitePhilosophyContent;
    community?: WebsiteCommunityContent;
    experience?: WebsiteExperienceContent;
    garage?: WebsiteGarageContent;
    about?: WebsiteAboutContent;
    contact?: WebsiteContactContent;
    navigation?: WebsiteNavContent;
    footer?: WebsiteFooterContent;
    seo?: WebsiteSeoContent;
    final?: WebsiteFinalContent;
  };
};

export type WebsitePreviewPayload = {
  section: string;
  status: string;
  content: Record<string, unknown>;
};
