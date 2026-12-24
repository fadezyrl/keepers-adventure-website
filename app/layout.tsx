import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RevealObserver } from "@/components/ui/Reveal";
import { SITE_URL, buildMetadata } from "@/lib/site";
import { getWebsiteContent } from "@/lib/website-content";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = await getWebsiteContent();
  return {
    metadataBase: new URL(SITE_URL),
    ...buildMetadata({
      description: seo.defaultDescription,
      image: seo.ogImageUrl,
    }),
    applicationName: seo.siteName,
    icons: {
      icon: "/brand/favicon.png",
      apple: "/brand/apple-touch-icon.png",
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark",
};

export default async function RootLayout({
  children,
}: LayoutProps<"/">): Promise<React.ReactElement> {
  const content = await getWebsiteContent();

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-keepers-black text-keepers-ivory">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('reveal-ready')",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-keepers-orange focus:px-4 focus:py-3 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.18em] focus:text-keepers-black"
        >
          {content.navigation.skipLabel}
        </a>
        <RevealObserver />
        <SiteHeader
          primaryNav={content.navigation.primary}
          footerNav={content.navigation.footer}
          ctaLabel={content.navigation.ctaLabel}
          ctaHref={content.navigation.ctaHref}
          tagline={content.footer.tagline}
          instagramUrl={content.contact.instagramUrl}
          instagramHandle={content.contact.instagramHandle}
          menuLabel={content.navigation.menuLabel}
        />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter
          footerNav={content.navigation.footer}
          tagline={content.footer.tagline}
          closing={content.footer.closing}
          appNote={content.footer.appNote}
          copyright={content.footer.copyright}
          exploreLabel={content.footer.exploreLabel}
          connectLabel={content.footer.connectLabel}
          privacyLabel={content.legal.privacyLabel}
          termsLabel={content.legal.termsLabel}
          supportEmail={content.contact.supportEmail}
          helloEmail={content.contact.helloEmail}
          instagramUrl={content.contact.instagramUrl}
          instagramHandle={content.contact.instagramHandle}
        />
      </body>
    </html>
  );
}
