import type { ServicePageData } from "@/types/content";

const q = (i: number) => String(i + 1).padStart(2, "0");

export const data = {
  path: "/mobile-app-testing",
  schemaName: "Mobile App Testing",
  shortName: "QA & Testing",
  bannerHeading: "Mobile App Testing",
  visualChips: ["Appium", "XCUITest", "Espresso", "Detox", "BrowserStack", "Real Devices"],
  visualLabel: "Manual · Automated · Real devices",
  hero: {
    eyebrow: "Mobile App Testing Company",
    title: "Mobile App Testing Services <span>for Confident Releases</span>",
    text: "Manual and automated QA on real iOS and Android devices, so bugs, crashes and slow screens are caught before your users and store reviewers find them.",
  },
  intro: {
    heading: "Mobile App Testing <span>Built Into Every Release</span>",
    text:
      "Digital Frog provides mobile app testing services for teams that want to ship often without breaking things. Our QA engineers combine exploratory manual testing with automated suites written in Appium, XCUITest, Espresso and Detox, and run them on real phones and tablets through device clouds such as BrowserStack. We test functionality, performance, security, accessibility and compatibility across OS versions and screen sizes, then wire the automated checks into your CI pipeline so every pull request is verified. You get clear bug reports with steps, logs and recordings, plus a test suite your developers can maintain and extend.",
    more:
      "We can act as your complete QA function, extend an in-house team during a big release, or set up test automation that your engineers then own. Testing works for native Swift and Kotlin apps as well as Flutter and React Native.",
    image: {
      src: "/images/Group1707479828.webp",
      alt: "QA engineer running mobile app tests on iOS and Android devices",
    },
    points: [
      "Real devices across iOS and Android versions",
      "Automated regression suites in your CI",
      "Reproducible bug reports with logs and video",
      "Accessibility checks against WCAG guidelines",
      "Release sign-off before every store submission",
    ],
  },
  services: {
    heading: "Our Mobile App <span>Testing Services</span>",
    text: "Full-coverage QA for iOS and Android, from the first build to every update.",
    items: [
      {
        heading: "Functional & Exploratory Testing",
        icon: "FiCheckCircle",
        description:
          "Structured test cases for every user flow, combined with exploratory sessions that look for the edge cases scripts miss: interrupted payments, poor connectivity, permission changes, backgrounding and unusual user input.",
      },
      {
        heading: "Test Automation & CI Integration",
        icon: "FiGitBranch",
        description:
          "UI and API test suites built with Appium, XCUITest, Espresso or Detox, running automatically in GitHub Actions, Bitrise or your existing pipeline so regressions are caught on each pull request, not in production.",
      },
      {
        heading: "Real Device & Compatibility Testing",
        icon: "FiSmartphone",
        description:
          "Coverage across the phones, tablets, OS versions and screen sizes your audience actually uses, combining physical devices with BrowserStack or Firebase Test Lab to find layout, hardware and fragmentation issues.",
      },
      {
        heading: "Performance & Load Testing",
        icon: "FiActivity",
        description:
          "We measure startup time, frame rate, memory, battery and network behavior on the device, and load test the APIs behind the app so it stays responsive when traffic spikes after a launch or campaign.",
      },
      {
        heading: "Security Testing",
        icon: "FiLock",
        description:
          "Checks based on the OWASP Mobile Top 10: insecure data storage, weak authentication, exposed API keys, certificate handling and unsafe network traffic, with clear, prioritized remediation guidance for your developers on each finding.",
      },
      {
        heading: "Accessibility & Usability Testing",
        icon: "FiEye",
        description:
          "Testing with VoiceOver, TalkBack, dynamic text sizes and color contrast against WCAG guidelines, plus usability reviews that flag confusing flows, so the app works for more people and meets accessibility expectations.",
      },
    ],
  },
  industries: {
    heading: "Where Quality <span>Matters Most</span>",
    text: "QA tuned to the risks and regulations of each sector.",
    items: [
      {
        heading: "Fintech & Banking",
        icon: "FiCreditCard",
        description: "Payment, transfer and authentication flows tested for accuracy, security and resilience under failures and edge cases.",
      },
      {
        heading: "Healthcare",
        icon: "FiHeart",
        description: "Testing that supports HIPAA and GDPR requirements, with careful handling of test data and patient-facing accessibility.",
      },
      {
        heading: "E-commerce & Retail",
        icon: "FiShoppingCart",
        description: "Checkout, search and promotion flows verified across devices and browsers before sales events and seasonal traffic peaks.",
      },
      {
        heading: "Education",
        icon: "FiBookOpen",
        description: "Learning apps tested on shared classroom tablets and older devices, with accessibility features such as screen readers enabled.",
      },
      {
        heading: "Hospitality & Ordering",
        icon: "FiCoffee",
        description: "Ordering, booking and loyalty apps checked end to end, including POS, kitchen and payment integrations under load.",
      },
      {
        heading: "Media & Streaming",
        icon: "FiPlay",
        description: "Playback, offline downloads, casting and subscriptions tested on slow and changing networks, many devices and OS versions.",
      },
    ],
  },
  process: {
    heading: "Our QA <span>Process</span>",
    text: "A repeatable testing cycle that fits your sprints and release schedule.",
    items: [
      {
        heading: "Requirements & Risk Analysis",
        description: "We study the app, users and business risks to decide what to test, how deeply and on which devices.",
      },
      {
        heading: "Test Strategy & Plan",
        description: "A written plan covering scope, device matrix, manual and automated coverage, environments and exit criteria.",
      },
      {
        heading: "Test Case Design",
        description: "Test cases and automation scenarios written for each user flow, edge case and integration point.",
      },
      {
        heading: "Execution & Automation",
        description: "Manual runs on real devices alongside automated suites in CI, covering new features and regression.",
      },
      {
        heading: "Defect Reporting",
        description: "Bugs logged in your tracker with severity, steps to reproduce, device details, logs and screen recordings.",
      },
      {
        heading: "Retest & Release Sign-off",
        description: "Fixes are verified, regression suites rerun and a release readiness summary shared with you before store submission.",
      },
    ],
  },
  stack: {
    text: "Frameworks and device platforms we use to test iOS, Android and cross-platform apps.",
    groups: [
      { name: "UI automation", items: ["Appium", "XCUITest", "Espresso", "Detox", "Maestro", "Flutter integration_test"] },
      { name: "Device clouds", items: ["BrowserStack", "Firebase Test Lab", "Sauce Labs", "AWS Device Farm"] },
      { name: "API & performance", items: ["Postman", "k6", "JMeter", "Xcode Instruments", "Android Profiler"] },
      { name: "CI & test management", items: ["GitHub Actions", "Bitrise", "Fastlane", "Jira", "TestRail"] },
    ],
  },
  why: {
    heading: "Why Teams Choose Our <span>QA Engineers</span>",
    text: "Testing from engineers who understand how mobile apps are built and released.",
    items: [
      {
        heading: "Real Devices, Not Just Emulators",
        icon: "FiSmartphone",
        description: "Physical devices and device clouds reveal the hardware, OS and network issues that simulators miss.",
      },
      {
        heading: "Automation That Lasts",
        icon: "FiRepeat",
        description: "Stable, readable test suites with sensible selectors and data, designed so your developers can maintain them.",
      },
      {
        heading: "Developer-Friendly Bug Reports",
        icon: "FiFileText",
        description: "Every defect arrives with reproduction steps, device details, logs and recordings, so fixes take less back-and-forth.",
      },
      {
        heading: "Fits Your Release Cycle",
        icon: "FiClock",
        description: "QA runs inside your sprints and CI pipeline, so testing speeds releases up instead of slowing them down.",
      },
      {
        heading: "Security and Accessibility Included",
        icon: "FiShield",
        description: "OWASP-based security checks and WCAG accessibility testing are part of our standard coverage, not extras.",
      },
      {
        heading: "Testing for AI Features",
        icon: "FiCpu",
        description: "We test chat, recommendation and vision features for accuracy, fallbacks and safe handling of unexpected input.",
      },
    ],
  },
  work: ["orderpay", "classcalc", "ontapp"],
  related: [
    { href: "/mobile-app-support", text: "App Support & Maintenance" },
    { href: "/devops-mlops", text: "DevOps & MLOps" },
    { href: "/ios-development", text: "iOS Development" },
    { href: "/android-development", text: "Android Development" },
  ],
  cta: {
    heading: "Want fewer bugs in your next release?",
    text: "Tell us about your app, platforms and release schedule. We will scope the right mix of manual and automated testing in a free consultation.",
  },
  faqs: [
    {
      question: "What do your mobile app testing services include?",
      answer:
        "Our mobile app testing services cover functional and exploratory testing, automated regression suites, real device and compatibility testing, performance and load testing, security testing based on OWASP guidance and accessibility testing. We can test a single release, run QA continuously alongside your sprints or set up test automation that your own team takes over.",
    },
    {
      question: "How much does mobile app testing cost?",
      answer:
        "The cost depends on the size of the app, the number of platforms and devices to cover, the mix of manual and automated testing and whether you need one-off or ongoing QA. Building an automation suite is an upfront investment that lowers the cost of every later release. After a free consultation we provide a fixed, milestone-based estimate.",
    },
    {
      question: "Should we use manual or automated mobile testing?",
      answer:
        "Most apps need both. Automated tests are ideal for repetitive regression checks, critical flows such as sign-up and checkout and running on every pull request. Manual and exploratory testing is better for new features, usability, visual details and unusual real-world scenarios. We recommend the balance based on how often you release and how stable the product is.",
    },
    {
      question: "Do you test on real devices or emulators?",
      answer:
        "Both, for different purposes. Emulators and simulators are fast for early checks and automated runs. Real devices, either physical phones in our team or device clouds like BrowserStack and Firebase Test Lab, are essential for catching hardware, performance, camera, push notification and OS-specific issues. We build a device matrix around the devices your users actually own.",
    },
    {
      question: "How long does it take to test a mobile app?",
      answer:
        "A focused test cycle for a release typically takes a few days to two weeks, depending on app size and device coverage. Setting up a test automation suite for core flows usually takes 2 to 6 weeks. Ongoing QA runs alongside each sprint, so testing keeps pace with development instead of becoming a bottleneck before launch.",
    },
    {
      question: "Which test automation tools do you use?",
      answer:
        "We choose tools that fit your codebase. Appium works across iOS and Android, XCUITest and Espresso are the native options for Swift and Kotlin apps, Detox suits React Native and Flutter has its own integration testing framework. Tests run in CI tools such as GitHub Actions or Bitrise, with results reported back on every build.",
    },
    {
      question: "Can you test an app we built in-house or with another vendor?",
      answer:
        "Yes. We regularly test apps built by other teams. We start by understanding the product, getting access to builds and test environments and agreeing how bugs are reported. Our QA engineers can work in your tools, such as Jira and your existing CI, and any test cases or automation we write belong to you.",
    },
  ].map((f, i) => ({ questionId: q(i), ...f })),
} satisfies ServicePageData;
