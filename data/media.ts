export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const HERO_VIDEO_SRC = "/media/heroes/hero-reel.mp4";

export const MEDIA = {
  heroHome: {
    src: "/media/heroes/home.jpg",
    alt: "Four 4x4s silhouetted against a desert sunset",
    width: 1600,
    height: 1066,
  },
  heroSplash: {
    src: "/media/heroes/splash.jpg",
    alt: "A 4x4 beneath crossed beams of light, in black and white",
    width: 1086,
    height: 1448,
  },
  heroAbout: {
    src: "/media/heroes/about.jpg",
    alt: "Keepers Adventures official announcement: a community built to have fun, explore and share real adventures together",
    width: 900,
    height: 1600,
  },
  night: {
    src: "/media/gallery/05-night.jpg",
    alt: "4x4s lit by headlights beneath palm trees at night",
    width: 1200,
    height: 1600,
  },
  track: {
    src: "/media/gallery/03-hatta.jpg",
    alt: "A mud-covered 4x4 parked on a desert track",
    width: 900,
    height: 1600,
  },
  dunes: {
    src: "/media/gallery/04-liwa.jpg",
    alt: "Wind-sculpted desert dunes under a hazy sky",
    width: 1600,
    height: 1067,
  },
  coast: {
    src: "/media/gallery/06-jebel.jpg",
    alt: "A 4x4 on a rocky coastal track beside the sea",
    width: 900,
    height: 1600,
  },
  wadi: {
    src: "/media/gallery/07-fossil.jpg",
    alt: "A 4x4 crossing shallow water between rock walls",
    width: 1200,
    height: 1600,
  },
  mesa: {
    src: "/media/gallery/08-empty.jpg",
    alt: "Desert rock formations beneath a clear sky",
    width: 1600,
    height: 1060,
  },
  flag: {
    src: "/media/gallery/09-brand.jpg",
    alt: "A Keepers 4x4 flag flying beside a vehicle",
    width: 1536,
    height: 1024,
  },
  sunsetBeach: {
    src: "/media/vehicles/primary.jpg",
    alt: "A modified 4x4 parked on a beach at sunset",
    width: 1066,
    height: 1600,
  },
} as const satisfies Record<string, MediaAsset>;

export const ADVENTURE_FALLBACK_COVERS: readonly MediaAsset[] = [
  MEDIA.wadi,
  MEDIA.night,
  MEDIA.coast,
  MEDIA.track,
  MEDIA.mesa,
  MEDIA.dunes,
];

export const GARAGE_SHOWCASE: readonly MediaAsset[] = [
  MEDIA.sunsetBeach,
  MEDIA.flag,
  MEDIA.wadi,
  MEDIA.night,
  MEDIA.heroSplash,
  MEDIA.track,
];

export const COMMUNITY_SHOWCASE: readonly MediaAsset[] = [
  MEDIA.heroHome,
  MEDIA.coast,
  MEDIA.flag,
  MEDIA.track,
  MEDIA.dunes,
  MEDIA.night,
];
