import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import InnerCta from "../components/InnerCta";
import RecentNews from "../components/RecentNews";
import MainBanner from "../components/MainBanner";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import a from "@/styles/about.module.css";
import {
  FiTarget, FiEye, FiCpu, FiShield, FiTrendingUp, FiUsers, FiZap, FiHeart,
  FiMessageCircle, FiSmartphone, FiGlobe, FiBox, FiLink, FiServer, FiPenTool,
} from "react-icons/fi";

const values = [
  { Icon: FiCpu, title: "AI Where It Adds Value", text: "We use AI to solve real problems, never as a gimmick. If a simpler solution works better, we say so." },
  { Icon: FiTrendingUp, title: "Business Before Technology", text: "Every decision is tied to a goal you care about: revenue, cost, speed or customer experience." },
  { Icon: FiShield, title: "Secure & Responsible", text: "Privacy, security and human oversight are designed in from day one, not bolted on at the end." },
  { Icon: FiZap, title: "Ship Fast, Improve Often", text: "Short sprints, working software early and continuous improvement based on real user data." },
  { Icon: FiUsers, title: "One Team With You", text: "Transparent communication, shared tools and a single team that owns the result with you." },
  { Icon: FiHeart, title: "Craft & Care", text: "Beautiful, accessible design and clean, maintainable code that your users and developers will love." },
];

const capabilities = [
  { Icon: FiMessageCircle, text: "AI & Automation", href: "/ai-automation" },
  { Icon: FiCpu, text: "AI & ML Development", href: "/ai-ml-development" },
  { Icon: FiSmartphone, text: "Mobile Apps", href: "/native-app-development" },
  { Icon: FiGlobe, text: "Web Platforms", href: "/web-app-development" },
  { Icon: FiBox, text: "AR & VR", href: "/ar-vr-development" },
  { Icon: FiLink, text: "Blockchain", href: "/blockchain-development" },
  { Icon: FiServer, text: "DevOps & MLOps", href: "/devops-mlops" },
  { Icon: FiPenTool, text: "Product Design", href: "/mobile-app-design" },
];

export const metadata = pageMeta("/about-us");

function page() {
  const marqueeItems = [
    {
      src: "./images/vector-star.png",
    },
    {
      src: "./images/digital-frog.png",
    },
    {
      src: "./images/vector-star.png",
    },
    {
      src: "./images/digital-frog.png",
    },
    {
      src: "./images/vector-star.png",
    },
    {
      src: "./images/digital-frog.png",
    },
    // {
    //   src: "./images/trustees/client-7.png",
    // },
  ];

  const duplicatedMarqueeItems = [...marqueeItems, ...marqueeItems];

  return (
    <>
      <Header />
      {/* main banner */}
      {/* <div className="about-banner">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1>About Us</h1>
            </div>
          </div>
          <hr />
        </div>
      </div> */}
      <MainBanner MainBannerHeading="About Us" />


      <div className="container py-4 about-middle appMobilePadding">
        <div className="row pb-5">
          <div className="col-md-4 text-start d-flex justify-content-center flex-column">
            <h2 className="w-100 mainHeadingMobile">
              An AI-First <br /> Product Studio
            </h2>
            <p className="w-100">
              Digital Frog is a technology partner for businesses that want to move faster than their
              market. We design and build mobile apps, web platforms and AI-powered automation, combining
              product thinking, engineering and design in one team.
              <br />
              <br />
              We started by building apps. Today we help clients put AI to work: agents that answer
              customers, workflows that run themselves and data that turns into decisions, built on
              software that is secure, scalable and a pleasure to use.
            </p>
            <div className={a.btnRow}>
              <Link href="/contact-us" className={`second-btn text-center ${a.btnLink}`}>
                Start a Project
              </Link>
            </div>
          </div>
          <div className="col-md-4 footerSection">
            <img src="./images/about-middle.png" alt="Digital Frog AI-first product studio" className="w-100" />
          </div>
          <div className="col-md-4 footerSection text-end d-flex align-items-end justify-content-center flex-column">
            <h3 className="subHeading">
              Problem-Solving Pioneers in a <br /> Fast-Moving Digital World
            </h3>
            <p>
              Every project starts with your business goal, not a technology. We find where software and
              AI can save time, cut cost or unlock revenue, then build the simplest solution that gets
              you there.
              <br />
              <br />
              From a first prototype to a platform used by thousands, we stay with you: launching,
              measuring, improving and scaling as your business grows.
            </p>
            <div className={a.btnRow}>
              <Link href="/ai-automation" className={`second-btn text-center ${a.btnLink}`}>
                Explore AI &amp; Automation
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className={`${a.section} ${a.alt}`}>
        <div className="container">
          <div className={a.center}>
            <span className={a.eyebrow}>Why we exist</span>
            <h2 className={a.title}>
              Technology that <span>works for people</span>
            </h2>
            <p className={a.lead}>
              AI is changing how every business operates. We make that change practical, safe and
              profitable for the companies we work with.
            </p>
          </div>
          <div className={a.mvGrid}>
            <div className={a.mvCard}>
              <div className={a.mvIcon}><FiTarget /></div>
              <h3>Our Mission</h3>
              <p>
                To help ambitious businesses grow faster and run smarter by turning AI and modern
                software into products and systems that deliver measurable results.
              </p>
            </div>
            <div className={a.mvCard}>
              <div className={a.mvIcon}><FiEye /></div>
              <h3>Our Vision</h3>
              <p>
                A world where every business, not just the largest, can use AI as easily as it uses
                email, with Digital Frog as the partner that makes it happen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className={a.section}>
        <div className="container">
          <div className={a.center}>
            <span className={a.eyebrow}>How we work</span>
            <h2 className={a.title}>
              Our <span>AI-First</span> Values
            </h2>
            <p className={a.lead}>The principles behind every product we design, build and support.</p>
          </div>
          <div className={a.grid3}>
            {values.map(({ Icon, title, text }) => (
              <div className={a.value} key={title}>
                <div className={a.valueIcon}><Icon /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${a.section} ${a.alt}`}>
        <div className="container">
          <div className={a.center}>
            <span className={a.eyebrow}>What we do</span>
            <h2 className={a.title}>
              One Partner, <span>Every Capability</span>
            </h2>
            <p className={a.lead}>
              Strategy, design, engineering and AI under one roof, so your product never gets lost
              between vendors.
            </p>
          </div>
          <div className={a.capGrid}>
            {capabilities.map(({ Icon, text, href }) => (
              <Link href={href} className={a.cap} key={href}>
                <Icon /> {text}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="name-slide">
        <div className="row">
          <div className="col-md-12">
            <div className="marquee-slider">
              <div className="marquee-content">
                {duplicatedMarqueeItems.map((item, index) => (
                  <div className={`m-2`} key={index}>
                    <img src={item.src} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about-bottom-ban"></div>

      <div className="mt-5 appMobilePaddingSmall">
        <RecentNews />
      </div>
      <div className="mt-5">
        <InnerCta />
      </div>
      <Footer />
    </>
  );
}

export default page;
