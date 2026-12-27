"use client";
import { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import Link from "next/link";
import type { Route } from "next";
import type { KeyboardEvent, MouseEvent as ReactMouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import Popup from "./Popup";
import PopupMenu from "./PopupMenu";
import appStore from "../../store/store";
import ThemeToggle, { useTheme } from "./ThemeToggle";

type NavLink = { href: Route; text: string; badge?: string };
type TabKey = "development" | "design" | "marketing" | "maintenance";

const WHATSAPP = "https://wa.me/13463608407?text=Hi%20Digital%20Frog%2C%20I%27d%20like%20to%20discuss%20a%20project.";

const track = (cta: string) => {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "cta_click", cta_location: "menu", cta_type: cta });
};

function Header() {
  const [activeTab, setActiveTab] = useState<TabKey>("development");
  const [isOpen, setIsOpen] = useState(false); // Use a single state for toggling both menus
  const theme = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false); // State for controlling dropdown visibility
  const [showButton, setShowButton] = useState(false); // State for scroll button
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isPopupVisible2, setIsPopupVisible2] = useState(false);
  const { showScroll } = appStore();

  const tabsContent: Record<TabKey, { heading: string; links: NavLink[]; links2: NavLink[] }> = {
    development: {
      heading: "Development",
      links: [
        { href: "/project-rescue", text: "Project Rescue", badge: "New" },
        { href: "/ai-ml-development", text: "AI & ML Development", badge: "Top" },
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
        { href: "/ai-product-design", text: "AI Product Design", badge: "New" },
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
        { href: "/ai-marketing", text: "AI Marketing", badge: "New" },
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
        { href: "/mobile-app-consulting", text: "Mobile App Consulting" },
        { href: "/mobile-app-support", text: "Support & Maintenance" },
      ],
      links2: [
        { href: "/mobile-app-testing", text: "Mobile App Testing" },
      ],
    },
  };
  
  const pathname = usePathname();
  const router = useRouter();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  // True while the menu owns the extra history entry pushed when it opened
  const historyEntryRef = useRef(false);

  // Full-screen menu: Escape and the phone's Back button close it; focus moves into it
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    // Wait a frame: the menu becomes visible (and focusable) once its class is applied
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);
    window.history.pushState({ ...window.history.state, digitalFrogMenu: true }, "");
    historyEntryRef.current = true;

    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      if (historyEntryRef.current) {
        historyEntryRef.current = false;
        window.history.back();
      }
    };
    const onPop = () => {
      historyEntryRef.current = false;
      setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onPop);
      window.clearTimeout(focusTimer);
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    if (historyEntryRef.current) {
      historyEntryRef.current = false;
      window.history.back();
    }
  };

  // Internal links in the menu replace the menu's history entry, so Back returns to the
  // page the visitor came from (not to the same page with the menu closed).
  const onMenuLinkClick = (e: ReactMouseEvent<HTMLElement>) => {
    const a = (e.target as HTMLElement).closest("a");
    const href = a?.getAttribute("href");
    if (!a || !href || !href.startsWith("/") || a.getAttribute("role") === "button") return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    if (href === pathname) {
      closeMenu();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    historyEntryRef.current = false;
    setIsOpen(false);
    router.replace(href as Route);
  };

  useEffect(() => {

    // Handle scroll event for button visibility
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowButton(true);
      } else {
        setShowButton(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleNavbar = () => {
    if (isOpen) closeMenu();
    else setIsOpen(true);
  };


  // Mobile accordion: tapping a closed category opens it (closing any other);
  // tapping the open category closes it.
  const toggleNavbarMobile = (tab: TabKey) => {
    if (isPopupVisible2 && activeTab === tab) {
      setIsPopupVisible2(false);
    } else {
      setActiveTab(tab);
      setIsPopupVisible2(true);
    }
  };

  // Mobile accordion tabs are <a> elements styled by legacy CSS; make them behave like buttons
  const tabProps = (tab: TabKey) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-expanded": isPopupVisible2 && activeTab === tab,
    onClick: () => toggleNavbarMobile(tab),
    onKeyDown: (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleNavbarMobile(tab);
      }
    },
  });

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen); // Toggle the dropdown for mobile
  };

  const isActive = (href: string) => {
    return pathname === href ? "active" : "";
  };

  return (
    <>
      <header className="navbar navbar-expand-lg">
        <div className="container-fluid" id="header">
          <Link href="/">
            <img
              className="logo"
              src={theme === "light" ? "/images/black-Logo.png" : "/images/white-Logo.png"}
              alt="Digital Frog"
            />
          </Link>
          {/* Mobile/tablet: the desktop nav (with its toggle) is collapsed below 992px */}
          <ThemeToggle className="d-lg-none ms-auto me-2" />
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleNavbar}
            aria-expanded={isOpen ? "true" : "false"}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className={`collapse navbar-collapse ${isOpen ? "d-none" : ""}`}  // Show/hide navbar based on isOpen
            id="navbarSupportedContent"
          >
            <ul className={`navbar-nav m-auto ${isOpen ? "d-none" : ""}`}>
              <div className="navigation">
                <ul>
                <li className="nav-item">
                <div className="what-we-do-container">
                <Link href="#" className="what-we-do navHeading">
                        What We Do
                      </Link>

                      <div className="mega_menu">
                        <div className="container-fluid">
                          <div className="row">
                            <div className="col-md-1"></div>
                            <div className="col-md-4 mid-mega-option">
                              <a
                                onMouseEnter={() => setActiveTab("development")}
                                onFocus={() => setActiveTab("development")}
                                tabIndex={0}
                                role="tab"
                                aria-selected={activeTab === "development"}
                                className={
                                  activeTab === "development" ? "active" : ""
                                }
                              >
                                Development
                              </a>
                              <a
                                onMouseEnter={() => setActiveTab("design")}
                                onFocus={() => setActiveTab("design")}
                                tabIndex={0}
                                role="tab"
                                aria-selected={activeTab === "design"}
                                className={
                                  activeTab === "design" ? "active" : ""
                                }
                              >
                                Design
                              </a>
                              <a
                                onMouseEnter={() => setActiveTab("marketing")}
                                onFocus={() => setActiveTab("marketing")}
                                tabIndex={0}
                                role="tab"
                                aria-selected={activeTab === "marketing"}
                                className={
                                  activeTab === "marketing" ? "active" : ""
                                }
                              >
                                Marketing
                              </a>
                              <a
                                onMouseEnter={() => setActiveTab("maintenance")}
                                onFocus={() => setActiveTab("maintenance")}
                                tabIndex={0}
                                role="tab"
                                aria-selected={activeTab === "maintenance"}
                                className={
                                  activeTab === "maintenance" ? "active" : ""
                                }
                              >
                                Maintenance & Consulting
                              </a>
                            </div>
                            <div className="col-md-7">
                              <div className="right-mega-menu">
                                <h2>{tabsContent[activeTab].heading}</h2>
                                <div className="d-flex pb-5">
                                  <ul>
                                    {tabsContent[activeTab].links.map(
                                      (link, index) => (
                                        <li key={link.href}>
                                          <Link
                                          style={{fontWeight:'800'}}
                                            href={link.href}
                                            className={isActive(link.href )}
                                          >
                                            {link.text}
                                            {link.badge && <div className="top-button"><h4 style={{fontSize: "15px",margin:"0px"}}>{link.badge}</h4></div>}
                                          </Link>
                                        </li>
                                      )
                                    )}
                                  </ul>
                                  <ul>
                                    {tabsContent[activeTab].links2.map(
                                      (link, index) => (
                                        <li key={index}>
                                          <Link
                                          style={{fontWeight:'800'}}
                                            href={link.href}
                                            className={isActive(link.href)}
                                          >
                                            {link.text}
                                          </Link>
                                        </li>
                                      )
                                    )}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                </div>
                  </li>
                
                  <li>
                    <Link
                      href="/ai-automation"
                      className={`${isActive("/ai-automation")} navHeading`}
                    >
                      AI &amp; Automation
                      <span
                        style={{
                          marginLeft: 6,
                          padding: "2px 7px",
                          borderRadius: 10,
                          fontSize: 10,
                          verticalAlign: "middle",
                          background: "#2b90c3",
                          color: "#fff",
                        }}
                      >
                        New
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/how-we-do-it"
                      className={`${isActive("/how-we-do-it")} navHeading`}
                    >
                      How We Do It
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/achievements"
                      className={`${isActive("/achievements")} navHeading`}
                    >
                      Achievements
                    </Link>
                  </li>
                </ul>
              </div>
            </ul>
            <div className="buttons d-flex align-items-center gap-3">
              <ThemeToggle />
              <Link href="/contact-us">
                <button className="second-btn">Free Consultation</button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Button to toggle the full-screen menu */}
      <div className={`bars-btn-container ${showButton && !showScroll && !isOpen ? "show" : ""}`}>
        <button className="bars-btn" type="button" onClick={toggleNavbar} aria-label={isOpen ? "Close menu" : "Open menu"} aria-expanded={isOpen ? "true" : "false"}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Full-screen menu */}
      <div
        className={`main-full-menu ${isOpen ? "menu-active" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onClickCapture={onMenuLinkClick}
      >
        <button ref={closeBtnRef} className="bars-btn menu-close" type="button" onClick={closeMenu} aria-label="Close menu">
          <FaTimes />
        </button>
        <div className="row h-100">
          <div className="col-md-8 h-100 right-main-menu">
            <Link href="/">
              <img
                src={theme === "light" ? "/images/black-Logo.png" : "/images/white-Logo.png"}
                alt="Digital Frog home"
                className="container-fluid"
              />
            </Link>
            <ul className="main-ul-li">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about-us">About Us</Link></li>
             <li>
            <Link href="#" role="button" aria-expanded={dropdownOpen ? "true" : "false"} onClick={(e) => { e.preventDefault(); toggleDropdown(); }}>What We Do</Link>
            {dropdownOpen && (
                <div className="col-md-12 mid-mega-option">
                  <ul>
                  <li>
                                <a
                                                                {...tabProps("development")}

                                  className={activeTab === "development" ? "active" : ""}
                                >
                                  Development
                                </a>
                                {isPopupVisible2 && activeTab === "development" && 
                                                                <div className="col-md-12 right-mega-menu ">
                                                                {/* <h2>{tabsContent[activeTab]?.heading || "Select a Category"}</h2> */}
                                                                <div className="mobile-menu-updated mobile-popup">
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links?.map((link, index) => (
                                                                    
                                                                         
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                  ))}
                                                                  </ul>
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links2?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                </div>
                                                              </div>
                                }

                                </li>
                                <li>
                                <a
                                  // onMouseEnter={() => setActiveTab("design")}
                                  className={activeTab === "design" ? "active" : ""}
                                {...tabProps("design")}

                                >
                                  Design
                                </a>
                                {isPopupVisible2 && activeTab === "design" && 
                                                                <div className="col-md-12 right-mega-menu ">
                                                                {/* <h2>{tabsContent[activeTab]?.heading || "Select a Category"}</h2> */}
                                                                <div className="mobile-menu-updated mobile-popup">
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links2?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                </div>
                                                              </div>
                                }

                                </li>
                                <li>
                                <a
                                  className={activeTab === "marketing" ? "active" : ""}
                                  {...tabProps("marketing")}

                                >
                                  Marketing
                                </a>
                                {isPopupVisible2 && activeTab === "marketing" && 
                                                                <div className="col-md-12 right-mega-menu ">
                                                                {/* <h2>{tabsContent[activeTab]?.heading || "Select a Category"}</h2> */}
                                                                <div className="mobile-menu-updated mobile-popup">
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links2?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                </div>
                                                              </div>
                                }

                                </li>
                                <li>
                                <a
                                  // onMouseEnter={() => setActiveTab("maintenance")}
                                  className={activeTab === "maintenance" ? "active" : ""}
                                  {...tabProps("maintenance")}

                                >
                                  Maintenance & Consulting
                                </a>
                                {isPopupVisible2 && activeTab === "maintenance" && 
                                                                <div className="col-md-12 right-mega-menu ">
                                                                {/* <h2>{tabsContent[activeTab]?.heading || "Select a Category"}</h2> */}
                                                                <div className="mobile-menu-updated mobile-popup">
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                  <ul>
                                                                    {tabsContent[activeTab]?.links2?.map((link, index) => (
                                                                      <li key={index}>
                                                                        <Link href={link.href} className={isActive(link.href)}>
                                                                          {link.text}
                                                                        </Link>
                                                                      </li>
                                                                    ))}
                                                                  </ul>
                                                                </div>
                                                              </div>
                                }

                                </li>
                                </ul>
                              </div>
            )}
            

            
          </li>
              <li><Link href="/ai-automation">AI &amp; Automation</Link></li>
              <li><Link href="/how-we-do-it">How We Do It</Link></li>
              <li><Link href="/achievements">Achievements</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
            <div className="menu-actions">
              <Link href="/contact-us" className="menu-cta" onClick={() => track("consultation")}>
                Free consultation <FiArrowRight aria-hidden="true" />
              </Link>
              <div className="menu-quick">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" onClick={() => track("whatsapp")}>
                  <FaWhatsapp />
                </a>
                <a href="tel:+13463608407" aria-label="Call +1 (346) 360-8407" onClick={() => track("call")}>
                  <FiPhone />
                </a>
                <ThemeToggle />
              </div>
            </div>

            <ul className="social-media" style={{  filter : "invert(44%) sepia(95%) saturate(397%) hue-rotate(156deg) brightness(94%) contrast(89%)"
}}>
              <li><a href="https://www.facebook.com/digitalfrog.io" target="_blank" rel="noopener noreferrer" aria-label="Digital Frog on Facebook"><FaFacebookF /></a></li>
              <li><a href="https://www.instagram.com/digitalfrog.io?igsh=MTJjejMwb2RiMWgycQ==" target="_blank" rel="noopener noreferrer" aria-label="Digital Frog on Instagram"><FaInstagram /></a></li>
              <li><a href="https://www.linkedin.com/company/digitalfrog.co/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="Digital Frog on LinkedIn"><FaLinkedinIn /></a></li>
            </ul>
          </div>
          <div className="col-md-4 left-menu-img h-100"></div>
        </div>
      </div>

      {/* Mobile Sidebar
      <div className={`mobile-sidebar ${dropdownOpen ? "open" : ""}`}>
        <div className="div-header">
          <Link className="navbar-brand" href="/">
            <img src="/images/white-Logo.png" alt="Digital Frog" />
          </Link>
          <button className="close-btn" onClick={toggleNavbar}>
            <RxCross1 />
          </button>
        </div>
        <ul className="navbar-nav">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about-us">About</Link></li>
          <li>
            <Link href="#" onClick={toggleDropdown}>What We Do</Link>
            {dropdownOpen && (
              <div className="dropdown-menu">
                <Link href="/web-app-development">Web App Development</Link>
                <Link href="/pwa-development">PWA Development</Link>
                <Link href="/mobile-app-development">Mobile App Development</Link>
              </div>
            )}
          </li>
          <li><Link href="/how-we-do-it">How We Do It</Link></li>
          <li><Link href="/achievements">Achievements</Link></li>
          <li><Link href="/faqs">FAQs</Link></li>
          <li><Link href="/contact-us">Contact Us</Link></li>
        </ul>
      </div> */}

      {isPopupVisible && <Popup togglePopup={() => setIsPopupVisible(false)} />}
    </>
  );
}

export default Header;
