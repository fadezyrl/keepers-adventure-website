import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { CONTACTS, NAV_FOOTER, SITE_CLOSING, SITE_TAGLINE } from "@/lib/site";
import type { WebsiteNavItem } from "@/lib/types";

type SiteFooterProps = {
  footerNav?: WebsiteNavItem[];
  tagline?: string;
  closing?: string;
  exploreLabel?: string;
  connectLabel?: string;
  appNote?: string;
  copyright?: string;
  supportEmail?: string;
  helloEmail?: string;
  instagramUrl?: string;
  instagramHandle?: string;
  privacyLabel?: string;
  termsLabel?: string;
};

export const SiteFooter = ({
  footerNav = [...NAV_FOOTER],
  tagline = SITE_TAGLINE,
  closing = SITE_CLOSING,
  exploreLabel = "Explore",
  connectLabel = "Connect",
  appNote = "The Keepers App is the home for membership, adventure registration, Academy, and convoy tools. Store listings will be linked here when published.",
  copyright = "© 2026 Keepers Adventures. All rights reserved.",
  privacyLabel = "Privacy Policy",
  termsLabel = "Terms & Conditions",
  supportEmail = CONTACTS.supportEmail,
  helloEmail = CONTACTS.helloEmail,
  instagramUrl = CONTACTS.instagramUrl,
  instagramHandle = CONTACTS.instagramHandle,
}: SiteFooterProps): React.ReactElement => (
  <footer className="border-t border-[var(--keepers-line)] bg-[#0a0a0a]">
    <div
      className="section-pad grid gap-14 py-16 md:grid-cols-[1.35fr_1fr_1fr] md:gap-12 md:py-20"
      data-reveal="rise"
    >
      <div>
        <BrandLogo variant="complete" tone="dark" height={48} />
        <p className="mt-7 max-w-sm font-display text-2xl leading-snug text-keepers-ivory md:text-[1.85rem]">
          {tagline}
        </p>
        <p className="mt-5 text-sm tracking-[0.12em] uppercase text-keepers-stone">
          {closing}
        </p>
      </div>

      <div>
        <p className="eyebrow mb-6">{exploreLabel}</p>
        <ul className="space-y-3.5">
          {footerNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-keepers-greige transition-colors hover:text-keepers-orange"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow mb-6">{connectLabel}</p>
        <ul className="space-y-3.5 text-keepers-greige">
          <li>
            <a
              href={`mailto:${supportEmail}`}
              className="hover:text-keepers-orange"
            >
              {supportEmail}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${helloEmail}`}
              className="hover:text-keepers-orange"
            >
              {helloEmail}
            </a>
          </li>
          <li>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-keepers-orange"
            >
              Instagram {instagramHandle}
            </a>
          </li>
        </ul>
        <p className="mt-9 max-w-xs text-sm leading-relaxed text-keepers-stone">
          {appNote}
        </p>
      </div>
    </div>

    <div className="section-pad flex flex-col gap-3 border-t border-[var(--keepers-line)] py-6 text-sm text-keepers-stone md:flex-row md:items-center md:justify-between">
      <p>{copyright}</p>
      <div className="flex gap-6">
        <Link href="/privacy" className="hover:text-keepers-ivory">
          {privacyLabel}
        </Link>
        <Link href="/terms" className="hover:text-keepers-ivory">
          {termsLabel}
        </Link>
      </div>
    </div>
  </footer>
);
