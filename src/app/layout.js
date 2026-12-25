import "./globals.css";
import "./media.css";
import "../styles/global.css";
import "bootstrap/dist/css/bootstrap.css";
import Script from "next/script";
import AddBootstrap from "./addbootstrap/AddBootstrap";
import BackToTop from "./components/BackToTop";
import CallButton from "./components/CallButton";
import { site, SITE_URL, GA_ID } from "@/config/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "app development company",
    "mobile app development",
    "AI development",
    "AI automation agency",
    "business process automation",
    "web app development",
    "iOS app development",
    "Android app development",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0b1622",
};

// Structured data so search engines understand who Digital Frog is
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: SITE_URL,
  logo: `${SITE_URL}${site.logo}`,
  email: site.email,
  description: site.description,
  sameAs: site.socials,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AddBootstrap />
        {children}
        <BackToTop />
        <CallButton />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
