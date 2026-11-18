export type NavItem = {
  key: string;
  href: string;
};

export const primaryNav: readonly NavItem[] = [
  { key: "travel", href: "/travel" },
  { key: "sendGoods", href: "/send-goods" },
  { key: "operators", href: "/operators" },
  { key: "businesses", href: "/businesses" },
  { key: "howItWorks", href: "/how-it-works" },
  { key: "safety", href: "/safety" },
  { key: "about", href: "/about" },
] as const;

export const contentPages = [
  { slug: "travel", key: "travel" },
  { slug: "send-goods", key: "sendGoods" },
  { slug: "operators", key: "operators" },
  { slug: "businesses", key: "businesses" },
  { slug: "how-it-works", key: "howItWorks" },
  { slug: "safety", key: "safety" },
  { slug: "about", key: "about" },
  { slug: "faq", key: "faq" },
  { slug: "contact", key: "contact" },
  { slug: "operator-preregistration", key: "operatorRegistration" },
  { slug: "waitlist", key: "waitlist" },
  { slug: "privacy", key: "privacy" },
  { slug: "terms", key: "terms" },
] as const;

export type ContentPageSlug = (typeof contentPages)[number]["slug"];

export const homeSectionLinks = [
  { key: "about", id: "about" },
  { key: "process", id: "process" },
  { key: "offer", id: "offer" },
  { key: "film", id: "film" },
  { key: "seats", id: "seats" },
  { key: "operators", id: "operators" },
  { key: "business", id: "business" },
  { key: "languages", id: "languages" },
  { key: "app", id: "app" },
  { key: "faq", id: "faq" },
  { key: "cta", id: "cta" },
] as const;

export const footerGroups: readonly { titleKey: string; links: readonly NavItem[] }[] = [
  {
    titleKey: "move",
    links: [
      { key: "travel", href: "/travel" },
      { key: "sendGoods", href: "/send-goods" },
      { key: "businesses", href: "/businesses" },
      { key: "howItWorks", href: "/how-it-works" },
    ],
  },
  {
    titleKey: "company",
    links: [
      { key: "operators", href: "/operators" },
      { key: "operatorRegistration", href: "/operator-preregistration" },
      { key: "safety", href: "/safety" },
      { key: "about", href: "/about" },
      { key: "contact", href: "/contact" },
    ],
  },
  {
    titleKey: "legal",
    links: [
      { key: "faq", href: "/faq" },
      { key: "waitlist", href: "/waitlist" },
      { key: "privacy", href: "/privacy" },
      { key: "terms", href: "/terms" },
    ],
  },
] as const;

// The sitemap is emitted only when NEXT_PUBLIC_ALLOW_INDEXING is true.
// Keep this list in step with the public routes that exist at launch.
export const sitemapRoutes: readonly string[] = ["", ...contentPages.map((page) => page.slug)];
