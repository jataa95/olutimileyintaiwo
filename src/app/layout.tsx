import type { Metadata, Viewport } from "next";
import { Darker_Grotesque, Schibsted_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Darker_Grotesque({ variable: "--font-display", subsets: ["latin"], weight: ["800", "900"], display: "swap" });
const text = Schibsted_Grotesk({ variable: "--font-text", subsets: ["latin"], display: "swap" });

const title = `${site.name}, painter in Lagos`;
const description = "Acrylic paintings by Olutimileyin Taiwo: friends, phone calls and front yards, with vitiligo painted in bold blue and green. See every painting and ask about buying one.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  openGraph: { title, description, siteName: site.name, type: "website", locale: "en_NG", images: [{ url: "/share.jpg", width: 1200, height: 630, alt: "In Your Eyes, a painting by Olutimileyin Taiwo" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/share.jpg"] },
};

export const viewport: Viewport = { themeColor: "#12dcc0" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.fullName,
  jobTitle: "Visual artist",
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Lagos", addressCountry: "NG" },
  sameAs: [site.instagram, site.threads],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
