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

export type WebsiteTitleText = {
  title: string;
  text: string;
};

export type WebsitePhilosophyContent = {
  eyebrow: string;
  headline: string;
  body: string[];
  imageUrl: string;
  imageAlt: string;
  closing: string;
};

export type WebsiteAdventuresContent = {
  eyebrow: string;
  pageEyebrow: string;
  headline: string;
  support: string;
  pageNote: string;
  emptyTitle: string;
  empty: string;
  emptyFilterTitle: string;
  emptyFilterMessage: string;
  errorTitle: string;
  errorMessage: string;
  viewAll: string;
  viewAdventure: string;
  joinAdventure: string;
  searchPlaceholder: string;
  filterLabel: string;
  searchingLabel: string;
  allDifficultiesLabel: string;
  dateTba: string;
  locationTba: string;
  registrationOpen: string;
  registrationFull: string;
  registrationUnavailable: string;
  detailUnavailableTitle: string;
  detailUnavailableBody: string;
  backToAdventures: string;
  aboutHeading: string;
  routeHeading: string;
  requirementsHeading: string;
  safetyHeading: string;
  galleryHeading: string;
  registrationEyebrow: string;
  archiveEyebrow: string;
  spacesAvailable: string;
  currentlyFull: string;
  notOpen: string;
  alreadyTakenPlace: string;
  registrationNote: string;
  archiveNote: string;
  becomeKeeperLabel: string;
  allAdventuresLabel: string;
  contactSupportLabel: string;
  contactSupportNote: string;
  fallbackCoverUrl: string;
};

export type WebsitePastContent = {
  eyebrow: string;
  headline: string;
  support: string;
  empty: string;
  errorTitle: string;
  errorMessage: string;
  viewAdventure: string;
  fallbackDescription: string;
};

export type WebsiteCommunityContent = {
  eyebrow: string;
  headline: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  collageImage1Url: string;
  collageImage1Alt: string;
  collageImage2Url: string;
  collageImage2Alt: string;
  collageEyebrow: string;
  collageHeadline: string;
  pageEyebrow: string;
  pageIntro: string;
  privacyNote: string;
  roles: WebsiteTitleText[];
  galleryHeadline: string;
  galleryUnavailable: string;
  galleryEmpty: string;
  appImageUrl: string;
  appImageAlt: string;
  appHeadline: string;
  appBody: string;
};

export type WebsiteExperienceContent = {
  eyebrow: string;
  headline: string;
  support: string;
  items: WebsiteTitleText[];
};

export type WebsiteAcademyContent = {
  eyebrow: string;
  headline: string;
  body: string;
  emptyTitle: string;
  empty: string;
  imageUrl: string;
  imageAlt: string;
  pageImageUrl: string;
  pageImageAlt: string;
  badgeEyebrow: string;
  badgeBody: string;
  exploreLabel: string;
  pageEmptyTitle: string;
  errorTitle: string;
  errorMessage: string;
  lessonsNote: string;
  manualFallbackLabel: string;
};

export type WebsiteGarageContent = {
  eyebrow: string;
  headline: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
  overlayEyebrow: string;
  overlayHeadline: string;
  pageEyebrow: string;
  pageHeading: string;
  pageBody: string;
  secondaryImageUrl: string;
  secondaryImageAlt: string;
};

export type WebsiteSponsorsContent = {
  eyebrow: string;
  headline: string;
  viewAllLabel: string;
  emptyTitle: string;
  empty: string;
  pageEyebrow: string;
  pageIntro: string;
  pageEmptyTitle: string;
  errorTitle: string;
  errorMessage: string;
  visitLabel: string;
};

export type WebsiteAboutContent = {
  eyebrow: string;
  title: string;
  mission: string;
  philosophyLabel: string;
  philosophy: string;
  regionLabel: string;
  region: string;
  closing: string;
  imageUrl: string;
  imageAlt: string;
};

export type WebsiteContactContent = {
  eyebrow: string;
  headline: string;
  intro: string;
  formHeading: string;
  nameLabel: string;
  emailLabel: string;
  topicLabel: string;
  messageLabel: string;
  submitLabel: string;
  successNote: string;
  supportEmail: string;
  helloEmail: string;
  instagramUrl: string;
  instagramHandle: string;
  membershipEyebrow: string;
  membershipTitle: string;
  membershipBody: string;
  supportLabel: string;
  generalLabel: string;
  instagramLabel: string;
};

export type WebsiteJoinContent = {
  eyebrow: string;
  title: string;
  body: string;
  openApp: string;
  appStore: string;
  playStore: string;
  desktopBody: string;
  mobileOpening: string;
  mobileFallback: string;
  deferredUnavailable: string;
  authNote: string;
  tripIdLabel: string;
  pastTitle: string;
  pastBody: string;
  missingTitle: string;
  missingBody: string;
  backToAdventures: string;
  viewAdventure: string;
  playStoreNote: string;
};

export type WebsiteLegalContent = {
  eyebrow: string;
  privacyLabel: string;
  termsLabel: string;
  lastUpdatedLabel: string;
  onThisPageLabel: string;
  privacyContactLabel: string;
  termsContactLabel: string;
  unavailableMessage: string;
};

export type WebsiteNavContent = {
  primary: WebsiteNavItem[];
  footer: WebsiteNavItem[];
  ctaLabel: string;
  ctaHref: string;
  menuLabel: string;
  skipLabel: string;
};

export type WebsiteFooterContent = {
  tagline: string;
  closing: string;
  exploreLabel: string;
  connectLabel: string;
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
  eyebrow: string;
  headline: string;
  body: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  appNote: string;
};

export type PublishedWebsiteContent = {
  sections: {
    hero?: WebsiteHeroContent;
    philosophy?: WebsitePhilosophyContent;
    adventures?: WebsiteAdventuresContent;
    past?: WebsitePastContent;
    community?: WebsiteCommunityContent;
    experience?: WebsiteExperienceContent;
    academy?: WebsiteAcademyContent;
    garage?: WebsiteGarageContent;
    sponsors?: WebsiteSponsorsContent;
    about?: WebsiteAboutContent;
    contact?: WebsiteContactContent;
    join?: WebsiteJoinContent;
    legal?: WebsiteLegalContent;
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
