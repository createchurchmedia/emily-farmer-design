import { createFileRoute } from "@tanstack/react-router";
import { ContactPanel } from "@/components/contact-panel";
import { Hero } from "@/components/hero-mosaic";
import { PortfolioGallery } from "@/components/portfolio-gallery";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio - Emily Farmer" },
      {
        name: "description",
        content:
          "Portfolio of Emily Farmer, a graphic designer working in branding, social media, pitch decks, print, and real estate marketing.",
      },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <>
      <Hero
        eyebrow="Portfolio"
        title="Selected work"
        lead="Branding, social media, pitch decks, print and signage, and real estate marketing."
      />
      <PortfolioGallery />
      <ContactPanel />
    </>
  );
}
