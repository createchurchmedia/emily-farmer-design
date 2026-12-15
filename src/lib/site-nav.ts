export const siteNav = [
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/", hash: "about" },
  { label: "Resume", to: "/resume" },
  { label: "Contact", to: "/contact" },
] as const;

export type SiteNavItem = (typeof siteNav)[number];
