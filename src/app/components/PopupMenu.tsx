import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import Link from "next/link";

const PopupMenu = ({ togglePopup }: { togglePopup: () => void }) => {
  // Tabs content (same as before)
  const tabsContent = {
    development: {
      heading: "Development",
      links: [
        { href: "/project-rescue", text: "Software Project Rescue" },
        { href: "/ai-ml-development", text: "AI & ML Development" },
        { href: "/ai-app-development", text: "AI App Development" },
        { href: "/custom-software-development", text: "Custom Software & SaaS" },
        { href: "/mvp-development", text: "MVP Development" },
        { href: "/web-app-development", text: "Web App Development" },
        { href: "/pwa-development", text: "PWA Development" },
        { href: "/no-code-development", text: "No-Code / Low-Code" },
      ],
      links2: [
        { href: "/android-development", text: "Android Development" },
        { href: "/ios-development", text: "iOS Development" },
        { href: "/native-app-development", text: "Native App Development" },
        { href: "/cross-platform-app-development", text: "Cross-Platform Apps" },
        { href: "/mobile-game-development", text: "Mobile Game Development" },
        { href: "/ar-vr-development", text: "AR & VR Development" },
        { href: "/blockchain-development", text: "Blockchain Development" },
        { href: "/devops-mlops", text: "DevOps & MLOps" },
      ],
    },
    design: {
      heading: "Design",
      links: [
        { href: "/ui-ux-design", text: "UI/UX Design" },
        { href: "/website-design", text: "Website Design" },
        { href: "/branding", text: "Branding & Identity" },
        { href: "/ai-product-design", text: "AI Product Design" },
        { href: "/saas-design", text: "SaaS & Dashboard Design" },
      ],
      links2: [
        { href: "/mobile-app-design", text: "Mobile App Design" },
        { href: "/ios-app-design", text: "iOS App Design" },
        { href: "/android-app-design", text: "Android App Design" },
        { href: "/design-systems", text: "Design Systems" },
        { href: "/ux-audit", text: "UX Audit" },
      ],
    },
    marketing: {
      heading: "Marketing",
      links: [
        { href: "/ai-marketing", text: "AI Marketing" },
        { href: "/digital-marketing", text: "Digital Marketing" },
        { href: "/seo-services", text: "SEO Services" },
        { href: "/ppc-management", text: "PPC & Paid Ads" },
        { href: "/social-media-marketing", text: "Social Media Marketing" },
      ],
      links2: [
        { href: "/content-marketing", text: "Content Marketing" },
        { href: "/email-marketing", text: "Email & Marketing Automation" },
        { href: "/app-store-optimization", text: "App Store Optimization" },
        { href: "/conversion-rate-optimization", text: "Conversion Rate Optimization" },
      ],
    },
    maintenance: {
      heading: "Maintenance & Consulting",
      links: [
        { href: "/mobile-app-consulting", text: "Mobile App Consulting Services" },
        { href: "/mobile-app-support", text: "Mobile App Support & Maintenance Services" },
      ],
      links2: [
        { href: "/mobile-app-testing", text: "Mobile App Testing Services" },
      ],
    },
  };

  const [activeTab, setActiveTab] = useState("development");

  return (
    <div className="popup-overlay" onClick={togglePopup}>
      <div className="popup-content" onClick={(e) => e.stopPropagation()}>
        <button className="popup-close-btn" onClick={togglePopup}>
          <FaTimes />
        </button>
        <div className="popup-header">
          <h2>What We Do</h2>
        </div>
        <div className="popup-body">
          <div className="tabs">
            {/* Tab links to switch between different categories */}
            <button
              onClick={() => setActiveTab("development")}
              className={activeTab === "development" ? "active" : ""}
            >
              Development
            </button>
            <button
              onClick={() => setActiveTab("design")}
              className={activeTab === "design" ? "active" : ""}
            >
              Design
            </button>
            <button
              onClick={() => setActiveTab("marketing")}
              className={activeTab === "marketing" ? "active" : ""}
            >
              Marketing
            </button>
            <button
              onClick={() => setActiveTab("maintenance")}
              className={activeTab === "maintenance" ? "active" : ""}
            >
              Maintenance & Consulting
            </button>
          </div>

          {/* Render links based on the selected tab */}
         
        </div>
      </div>
    </div>
  );
};

export default PopupMenu;
