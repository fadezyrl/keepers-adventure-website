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
