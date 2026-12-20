import type { Metadata } from "next";
import { AcademyTeaser } from "@/components/home/AcademyTeaser";
import { Community } from "@/components/home/Community";
import { Experience } from "@/components/home/Experience";
import { FinalCta } from "@/components/home/FinalCta";
import { GarageTeaser } from "@/components/home/GarageTeaser";
import { Hero } from "@/components/home/Hero";
import {
  HomePastAdventures,
  HomeUpcomingAdventures,
} from "@/components/home/HomeAdventures";
import { Philosophy } from "@/components/home/Philosophy";
import { SponsorsTeaser } from "@/components/home/SponsorsTeaser";
import { getPublicAcademy, getPublicSponsors } from "@/lib/api";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.home?.title || undefined,
    description: seo.pages.home?.description || seo.defaultDescription,
    path: "/",
    image: seo.ogImageUrl,
    siteName: seo.siteName,
  });
}

export default async function HomePage(): Promise<React.ReactElement> {
  const [sponsorsRes, academyRes] = await Promise.all([
    getPublicSponsors("home"),
    getPublicAcademy(),
  ]);

  return (
    <>
      <Hero />
      <Philosophy />
      <HomePastAdventures />
      <HomeUpcomingAdventures />
      <Community />
      <Experience />
      <AcademyTeaser manuals={academyRes.data?.items || []} />
      <GarageTeaser />
      <SponsorsTeaser sponsors={sponsorsRes.data?.items || []} />
      <FinalCta />
    </>
  );
}
