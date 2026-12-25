import Link from "next/link";
import { FiArrowRight, FiMessageCircle, FiRepeat, FiFileText, FiBarChart2 } from "react-icons/fi";
import s from "@/styles/automation.module.css";

const items = [
  { Icon: FiMessageCircle, title: "AI agents", text: "Answer customers and qualify leads 24/7." },
  { Icon: FiRepeat, title: "Workflow automation", text: "Connect your CRM, email, sheets and ERP." },
  { Icon: FiFileText, title: "Document AI", text: "Turn invoices and contracts into clean data." },
  { Icon: FiBarChart2, title: "Automated reporting", text: "Reports that build and send themselves." },
];

export default function AutomationTeaser() {
  return (
    <section className={s.teaser}>
      <div className="container">
        <div className={s.teaserCard}>
          <div>
            <span className={s.eyebrow} style={{ color: "#3ec6ef" }}>
              New · AI &amp; Automation
            </span>
            <h2 className={s.ctaTitle}>We build the apps. Now we make your business run itself.</h2>
            <p className={s.ctaText} style={{ marginBottom: 30 }}>
              Custom AI agents and automated workflows that save your team hours every week, starting with a free
              automation audit.
            </p>
            <Link href="/ai-automation" className={s.btn}>
              Explore AI &amp; Automation <FiArrowRight />
            </Link>
          </div>
          <div className={s.teaserList}>
            {items.map(({ Icon, title, text }) => (
              <Link href="/ai-automation" className={s.teaserItem} key={title} style={{ textDecoration: "none" }}>
                <Icon className={s.teaserIcon} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
