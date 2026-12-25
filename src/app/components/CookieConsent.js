"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

// Cookie banner that drives Google Consent Mode v2 (defaults are set in the root layout).
// The choice is stored in localStorage and re-applied on every visit before Tag Manager loads.
const KEY = "cookie_consent";
const states = {
  granted: { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "granted", analytics_storage: "granted" },
  denied: { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" },
};

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch (e) {}
  }, []);

  const choose = (choice) => {
    try {
      localStorage.setItem(KEY, choice);
    } catch (e) {}
    // gtag is defined by the consent script in the root layout; it pushes the arguments object GTM expects
    if (typeof window.gtag === "function") window.gtag("consent", "update", states[choice]);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "cookie_consent_" + choice });
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Cookie preferences">
      <p>
        We use cookies to understand how our site is used and to improve it. You can accept or reject analytics
        cookies. See our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
      <div className="cookie-consent__actions">
        <button type="button" className="cookie-consent__reject" onClick={() => choose("denied")}>
          Reject
        </button>
        <button type="button" className="cookie-consent__accept" onClick={() => choose("granted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
