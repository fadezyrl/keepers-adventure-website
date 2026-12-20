import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";

export async function generateMetadata(): Promise<Metadata> {
  const { seo, contact } = await getWebsiteContent();
  return buildMetadata({
    title: seo.pages.contact?.title || "Contact",
    description: seo.pages.contact?.description || contact.intro,
    path: "/contact",
    image: seo.ogImageUrl,
  });
}

export default async function ContactPage(): Promise<React.ReactElement> {
  const { contact } = await getWebsiteContent();

  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-12">
        <SectionHeading eyebrow="Contact" title={contact.headline} />
        <p
          className="mt-6 max-w-2xl text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          {contact.intro}
        </p>
      </div>

      <div className="section-pad grid gap-14 pb-24 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-reveal="rise">
          <h2 className="font-display text-3xl text-keepers-ivory">
            Send a message
          </h2>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>

        <aside
          id="membership"
          className="h-fit border border-[var(--keepers-line)] bg-keepers-charcoal p-8"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          <p className="eyebrow">Become a Keeper</p>
          <h2 className="mt-4 font-display text-3xl text-keepers-ivory">
            {contact.membershipTitle}
          </h2>
          <p className="mt-4 leading-relaxed text-keepers-greige">
            {contact.membershipBody}
          </p>
          <dl className="mt-8 space-y-5 text-keepers-greige">
            <div>
              <dt className="eyebrow text-keepers-stone">Support</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${contact.supportEmail}`}
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {contact.supportEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-keepers-stone">General</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${contact.helloEmail}`}
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {contact.helloEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-keepers-stone">Instagram</dt>
              <dd className="mt-2">
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {contact.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
