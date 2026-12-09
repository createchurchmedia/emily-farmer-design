export const categories = [
  "All",
  "Branding",
  "Social Media",
  "Pitch Decks",
  "Print and Signage",
  "Real Estate Marketing",
] as const;

export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  description: string;
  categories: Exclude<Category, "All">[];
  image: string;
  alt: string;
};

export const projects: Project[] = [
  {
    slug: "agent-social-kit",
    title: "The Agent Social Kit",
    description: "Six custom Instagram posts for a real estate team, in black and yellow.",
    categories: ["Social Media", "Real Estate Marketing"],
    image: "/work/agent-social-kit-showcase.jpg",
    alt: "Six black and yellow Instagram posts for a real estate team",
  },
  {
    slug: "vesper",
    title: "Vesper",
    description: "A banded setting-sun mark beside a wide-tracked wordmark.",
    categories: ["Branding"],
    image: "/work/vesper-logo.svg",
    alt: "Vesper logo, a red and orange sun mark beside the word Vesper",
  },
  {
    slug: "brand-parties",
    title: "Brand Parties",
    description: "A bright editorial pitch deck for Bloom and Co. Events.",
    categories: ["Pitch Decks"],
    image: "/work/pitch-deck-playful.jpg",
    alt: "Six colorful slides for a Bloom and Co. Events pitch deck",
  },
  {
    slug: "yard-sign",
    title: "Yard Sign",
    description: "A black yard sign for Brittany North Realty, with a monogram and portrait.",
    categories: ["Print and Signage", "Real Estate Marketing"],
    image: "/work/sign-1.jpg",
    alt: "Black for-sale yard sign for Brittany North Realty",
  },
  {
    slug: "new-construction-guide",
    title: "New Construction Guide",
    description: "Cover of the Brittany North Realty New Construction Guide.",
    categories: ["Print and Signage", "Real Estate Marketing"],
    image: "/work/new-construction.jpg",
    alt: "Cover of a new construction guide with a modern white home and pool",
  },
  {
    slug: "listing-suite",
    title: "The Listing Suite",
    description: "Six custom Instagram posts for a property listing, in olive and cream.",
    categories: ["Social Media", "Real Estate Marketing"],
    image: "/work/listing-carousel-showcase.jpg",
    alt: "Six olive and cream Instagram posts for a home listing",
  },
  {
    slug: "yard-sign-cream",
    title: "Yard Sign, Cream",
    description: "A cream yard sign for Brittany North Realty, with a stacked headline and portrait.",
    categories: ["Print and Signage", "Real Estate Marketing"],
    image: "/work/sign-2.jpg",
    alt: "Cream for-sale yard sign for Brittany North Realty",
  },
  {
    slug: "listing-presentation",
    title: "Listing Presentation",
    description: "Cover of a home seller's guide for Brittany North Realty.",
    categories: ["Print and Signage", "Real Estate Marketing"],
    image: "/work/listing-presentation.jpg",
    alt: "Listing presentation cover with a house, a portrait, and a script sold mark",
  },
  {
    slug: "conference-social-kit",
    title: "Conference Social Kit",
    description: "Six posts for Momentum Summit 2027, in black, white, and yellow.",
    categories: ["Social Media"],
    image: "/work/conference-social.jpg",
    alt: "Six black, white, and yellow posts for a business conference",
  },
  {
    slug: "conference-flyer",
    title: "Conference Flyer Package",
    description: "Flyers and social posts for Northbridge Summit 2027, in navy and light blue.",
    categories: ["Print and Signage", "Social Media"],
    image: "/work/business-flyers.jpg",
    alt: "Six navy and light blue flyers and posts for a business conference",
  },
  {
    slug: "festival-sponsors",
    title: "Festival Sponsors",
    description: "A sponsor pitch deck for Sunburst Festival, in olive, sage, and cream.",
    categories: ["Pitch Decks"],
    image: "/work/pitch-deck-sunburst.jpg",
    alt: "Six olive and cream slides for a festival sponsor pitch deck",
  },
  {
    slug: "event-strategy",
    title: "Event Strategy",
    description: "A black and white event strategy deck for Northline Events.",
    categories: ["Pitch Decks"],
    image: "/work/pitch-deck-dark.jpg",
    alt: "Six black and white slides for an event strategy pitch deck",
  },
  {
    slug: "business-cards",
    title: "Business Cards",
    description: "Matte black cards with gold lettering for Marlowe Hart Interior Architecture.",
    categories: ["Branding", "Print and Signage"],
    image: "/work/business-cards.jpg",
    alt: "Black and gold business cards for Marlowe Hart Interior Architecture",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function neighbors(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) return { prev: undefined, next: undefined };
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
