import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Community",
  description:
    "The Keepers community — Rangers, Pre-Rangers, and members united by responsible adventure.",
};

export default function CommunityPage(): React.ReactElement {
  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-16">
        <SectionHeading
          eyebrow="Community"
          title={"MORE THAN A CONVOY.\nA COMMUNITY."}
        />
        <p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          Keepers is built on belonging, shared experience, and disciplined
          adventure. Rangers and Pre-Rangers organize and guide. Members
          participate, learn, and look after one another on and off the trail.
        </p>
      </div>

      <div className="relative min-h-[50vh] overflow-hidden" data-reveal="media">
        <Image
          src="/media/gallery/01-home.jpg"
          alt="Keepers community atmosphere"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-keepers-black/55" />
        <div className="section-pad relative z-10 flex min-h-[50vh] items-end pb-12">
          <p className="max-w-xl font-display text-3xl text-keepers-ivory md:text-5xl">
            Private member posts and personal contact details stay in the app —
            never on the public web.
          </p>
        </div>
      </div>

      <div className="section-pad grid gap-10 py-20 md:grid-cols-3">
        {[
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
        ].map((item, index) => (
          <div
            key={item.title}
            className="border-t border-keepers-orange pt-6"
            data-reveal="rise"
            style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
          >
            <h2 className="font-display text-3xl text-keepers-ivory">
              {item.title}
            </h2>
            <p className="mt-4 leading-relaxed text-keepers-greige">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="section-pad pb-24">
        <div
          className="grid gap-8 overflow-hidden border border-[var(--keepers-line)] lg:grid-cols-2"
          data-reveal="rise"
        >
          <div className="relative min-h-[280px]">
            <Image
              src="/media/gallery/07-fossil.jpg"
              alt="Shared expedition landscape"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <h2 className="font-display text-4xl text-keepers-ivory">
              Live the community in the app
            </h2>
            <p className="mt-4 text-keepers-greige leading-relaxed">
              The Keepers App hosts the community feed, member discovery, trip
              chat, and adventure albums for approved members. This public page
              introduces the culture — membership unlocks participation.
            </p>
            <div className="mt-8">
              <Button href={CTA.becomeKeeper.href}>Become a Keeper</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
