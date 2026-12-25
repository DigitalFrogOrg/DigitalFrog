"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

/* Sticky bottom action bar for phones (hidden from 768px up via CSS).
   Appears after the visitor scrolls past the hero; hidden on the contact page. */

const WA =
  "https://wa.me/13463608407?text=Hi%20Digital%20Frog%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const track = (cta: string) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "cta_click", cta_location: "mobile_bar", cta_type: cta });
};

export default function MobileCtaBar() {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);
  const hidden = pathname.startsWith("/contact-us");

  useEffect(() => {
    if (hidden) return;
    const onScroll = () => setShow(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hidden]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-mcta", !hidden);
    return () => document.documentElement.classList.remove("has-mcta");
  }, [hidden]);

  if (hidden) return null;

  return (
    <nav className={`m-cta${show ? " is-visible" : ""}`} aria-label="Quick contact">
      <Link href="/contact-us" className="m-cta-primary" onClick={() => track("consultation")}>
        Free consultation <FiArrowRight aria-hidden="true" />
      </Link>
      <a
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        className="m-cta-icon"
        aria-label="Chat on WhatsApp"
        onClick={() => track("whatsapp")}
      >
        <FaWhatsapp />
      </a>
      <a href="tel:+13463608407" className="m-cta-icon" aria-label="Call us" onClick={() => track("call")}>
        <FiPhone />
      </a>
    </nav>
  );
}
