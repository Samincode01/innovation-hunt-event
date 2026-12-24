// Core site-wide configuration, navigation, branding, contact, and footer content.

export const siteData = {
  brand: "The Innovation Hunt",
  brandFallbackTop: "THE INNOVATION",
  brandFallbackBottom: "HUNT",
  brandMark: "✳",
  logo: "/images/logo/Innovation_Hunt_Profile_Transparent.png",
  logoAlt: "The Innovation Hunt",
  favicon: "/images/logo/Innovation_Hunt_Profile_Transparent.png",
  organizer: "Mekar Lab",
  phone: "01616525154",
  phoneHref: "tel:+8801616525154",
  email: "info.theinnovationhunt@gmail.com",
  emailHref: "mailto:info.theinnovationhunt@gmail.com",
  registrationPlatform: "Festogy",
  socials: {
    facebook: "https://www.facebook.com/theinnovationhunt",
    instagram: "https://www.instagram.com/theinnovationhunt/",
  },
  metadata: {
    title: "The Innovation Hunt | Discovering Tomorrow’s Innovators",
    description:
      "The Innovation Hunt discovers young innovators through competitions, recognition and global opportunities.",
  },
  accessibility: {
    skipToContent: "Skip to content",
    homeAriaLabel: "The Innovation Hunt home",
    openNavAriaLabel: "Open navigation",
  },
  navLinks: [
    { label: "Home", href: "/", routeKey: "home" },
    { label: "About", href: "/about", routeKey: "about" },
    { label: "Competitions", href: "/competitions", routeKey: "competitions" },
    { label: "Innovators", href: "/innovators", routeKey: "innovators" },
    { label: "Opportunities", href: "/opportunities", routeKey: "opportunities" },
    { label: "Get Involved", href: "/involved", routeKey: "involved" },
    { label: "Contact", href: "/contact", routeKey: "contact" },
  ],
  navCta: {
    label: "Registration",
    href: "/registration",
  },
  footer: {
    tagline: "Discovering tomorrow’s innovators.",
    initiative: "An initiative by Mekar Lab.",
    exploreHeading: "Explore",
    exploreLinks: [
      { label: "Competitions", href: "/competitions" },
      { label: "Innovators", href: "/innovators" },
      { label: "Opportunities", href: "/opportunities" },
      { label: "Registration & pricing", href: "/registration" },
      { label: "Updates & Results", href: "/results" },
      { label: "Get Involved", href: "/involved" },
    ],
    contactHeading: "Contact",
    registrationNote: "Registration links coming soon.",
    copyright: "© 2027 The Innovation Hunt · Mekar Lab",
    privacyLink: {
      label: "Privacy & consent",
      href: "/privacy",
    },
  },
};
