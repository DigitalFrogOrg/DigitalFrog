import "./globals.css";
import "./media.css";
import "../styles/global.css";
import "bootstrap/dist/css/bootstrap.css";
import Script from "next/script";
import AddBootstrap from "./addbootstrap/AddBootstrap";
import BackToTop from "./components/BackToTop";
import CallButton from "./components/CallButton";
import CookieConsent from "./components/CookieConsent";
import MobileCtaBar from "./components/MobileCtaBar";
import { site, SITE_URL, GTM_ID } from "@/config/site";

// UK, EEA and Switzerland: analytics/ads cookies need opt-in consent
const CONSENT_REGIONS = ["GB","AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IS","IE","IT","LV","LI","LT","LU","MT","NL","NO","PL","PT","RO","SK","SI","ES","SE","CH"];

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
  areaServed: "Worldwide",
  knowsAbout: ["Artificial intelligence", "AI agents", "Workflow automation", "Mobile app development", "Web development", "AR/VR", "Blockchain", "DevOps", "MLOps", "UI/UX design", "Digital marketing", "Search engine optimization", "Pay-per-click advertising", "App store optimization"],
  sameAs: site.socials,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint (no light/dark flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.setAttribute("data-theme",t)}catch(e){}`,
          }}
        />
        {/* Google Consent Mode v2: defaults must be set before Tag Manager loads.
            Denied by default in the UK, EEA and Switzerland (consent law); granted elsewhere.
            A saved choice from the cookie banner always wins. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
var g={ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'};
var d={ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500};
gtag('consent','default',g);
gtag('consent','default',Object.assign({region:${JSON.stringify(CONSENT_REGIONS)}},d));
try{var c=localStorage.getItem('cookie_consent');if(c==='granted'){gtag('consent','update',g)}else if(c==='denied'){gtag('consent','update',d)}}catch(e){}`,
          }}
        />
        {GTM_ID && (
          <Script id="gtm" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </head>
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before React hydrates.
          This only ignores attribute differences on <body> itself, not its children. */}
      <body suppressHydrationWarning>
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AddBootstrap />
        {children}
        <BackToTop />
        <CallButton />
        <MobileCtaBar />
        <CookieConsent />
      </body>
    </html>
  );
}
