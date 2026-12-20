import { AcademyTeaser } from "@/components/home/AcademyTeaser";
import { Community } from "@/components/home/Community";
import { Experience } from "@/components/home/Experience";
import { FinalCta } from "@/components/home/FinalCta";
import { GarageTeaser } from "@/components/home/GarageTeaser";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { SponsorsTeaser } from "@/components/home/SponsorsTeaser";
import { UpcomingAdventures } from "@/components/home/UpcomingAdventures";
import {
  getPublicAcademy,
  getPublicAdventures,
  getPublicSponsors,
} from "@/lib/api";

export default async function HomePage(): Promise<React.ReactElement> {
  const [adventuresRes, sponsorsRes, academyRes] = await Promise.all([
    getPublicAdventures({ limit: 6 }),
    getPublicSponsors("home"),
    getPublicAcademy(),
  ]);

  return (
    <>
      <Hero />
      <Philosophy />
      <UpcomingAdventures
        adventures={adventuresRes.data?.items || []}
        error={adventuresRes.error}
      />
      <Community />
      <Experience />
      <AcademyTeaser manuals={academyRes.data?.items || []} />
      <GarageTeaser />
      <SponsorsTeaser sponsors={sponsorsRes.data?.items || []} />
      <FinalCta />
    </>
  );
}
