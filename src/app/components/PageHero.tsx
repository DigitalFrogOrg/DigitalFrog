// Shared hero for top-level pages (achievements, contact, faqs, about, blog, legal).
// Matches the hero in ServicePage.js. Server component.
import Link from "next/link";
import type { ReactNode } from "react";
import type { Route } from "next";
import { FiArrowRight, FiCheck } from "react-icons/fi";
import s from "@/styles/service.module.css";

interface Cta {
  href: Route;
  label: string;
}

/**
 * @param {string}   crumb      current page label for the breadcrumb
 * @param {string}   eyebrow    small pill above the H1
 * @param {string}   title      H1 html; wrap the accent part in <span>
 * @param {string}   text       one or two sentence value statement
 * @param {object}   primary    { href, label } main CTA (optional)
 * @param {object}   secondary  { href, label } ghost CTA (optional)
 * @param {string[]} highlights short check-marked promises (optional, never unverified numbers)
 * @param {node}     children   right-hand visual (optional); without it the hero is single-column
 * @param {boolean}  compact    smaller vertical padding (legal pages)
 */
export default function PageHero({
  crumb,
  eyebrow,
  title,
  text,
  primary,
  secondary,
  highlights,
  children,
  compact = false,
}: {
  crumb: string;
  eyebrow?: string;
  title: string;
  text?: string;
  primary?: Cta;
  secondary?: Cta;
  highlights?: string[];
  children?: ReactNode;
  compact?: boolean;
}) {
  const content = (
    <>
      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span aria-current="page">{crumb}</span>
      </nav>
      {eyebrow && (
        <span className={s.heroEyebrow}>
          <span className={s.dot} />
          {eyebrow}
        </span>
      )}
      <h1 className={s.h1} dangerouslySetInnerHTML={{ __html: title }} />
      {text && <p className={s.heroText}>{text}</p>}
      {(primary || secondary) && (
        <div className={s.ctas}>
          {primary && (
            <Link href={primary.href} className={s.btnPrimary}>
              {primary.label} <FiArrowRight />
            </Link>
          )}
          {secondary && (
            <Link href={secondary.href} className={s.btnGhost}>
              {secondary.label}
            </Link>
          )}
        </div>
      )}
      {highlights && highlights.length > 0 && (
        <ul className={s.highlights}>
          {highlights.map((h) => (
            <li key={h}>
              <FiCheck /> {h}
            </li>
          ))}
        </ul>
      )}
    </>
  );

  return (
    <section className={s.hero} style={compact ? { paddingBottom: 56 } : undefined}>
      <div className={`container ${s.heroInner}`}>
        {children ? (
          <div className="row align-items-center g-5">
            <div className="col-lg-6">{content}</div>
            <div className="col-lg-6">{children}</div>
          </div>
        ) : (
          <div style={{ maxWidth: 820 }}>{content}</div>
        )}
      </div>
    </section>
  );
}
