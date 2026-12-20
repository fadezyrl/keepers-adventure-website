import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACTS, buildMetadata } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Keepers Adventures for membership, adventure, partnership, or app support enquiries.",
  path: "/contact",
});

export default function ContactPage(): React.ReactElement {
  return (
    <div className="pt-28 md:pt-32">
      <div className="section-pad pb-12">
        <SectionHeading eyebrow="Contact" title="GET IN TOUCH." />
        <p
          className="mt-6 max-w-2xl text-keepers-greige"
          data-reveal="rise"
          style={{ ["--reveal-delay" as string]: "120ms" }}
        >
          Membership questions, adventure enquiries, partnerships, and app
          support. We respond within 1–2 business days.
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
            Membership is approved through the Keepers App.
          </h2>
          <p className="mt-4 leading-relaxed text-keepers-greige">
            Create an account in the app, complete your profile, and wait for
            approval. Use this form if you need help getting started or have a
            partnership enquiry.
          </p>
          <dl className="mt-8 space-y-5 text-keepers-greige">
            <div>
              <dt className="eyebrow text-keepers-stone">Support</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${CONTACTS.supportEmail}`}
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {CONTACTS.supportEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-keepers-stone">General</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${CONTACTS.helloEmail}`}
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {CONTACTS.helloEmail}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-keepers-stone">Instagram</dt>
              <dd className="mt-2">
                <a
                  href={CONTACTS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-keepers-ivory underline underline-offset-4"
                >
                  {CONTACTS.instagramHandle}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
