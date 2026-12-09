/** Flip to false when Music, Tour, Videos, and Store should appear. */
export const launch = true;

export const site = {
  name: "Emily Elyse Farmer",
  url: "https://emilyelysefarmer.com",
  email: "emily@emilyelysemusic.com",
  tagline: "Worship pastor · Songwriter · Musician",
  description:
    "Emily Elyse Farmer is a worship pastor, songwriter, and musician. New music is on the way. Join the list to hear it first.",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/emilyelysemusic/" },
    { label: "TikTok", href: "https://www.tiktok.com/@emilyelysemusic" },
    { label: "YouTube", href: "https://www.youtube.com/@EmilyElyseMusic" },
    { label: "Facebook", href: "https://www.facebook.com/emilyelysemusic" },
  ],
} as const;

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Emily Elyse Farmer",
  jobTitle: "Worship pastor, songwriter, and musician",
  email: site.email,
  url: site.url,
  sameAs: site.socials.map((s) => s.href),
};
