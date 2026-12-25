// Ambient declarations shared across the app.

declare global {
  interface Window {
    /** Google Tag Manager data layer (GTM-NKQ4Z7DZ). */
    dataLayer?: Record<string, unknown>[];
    /** Defined by the Consent Mode script in the root layout. */
    gtag?: (...args: unknown[]) => void;
  }
}

export {};
