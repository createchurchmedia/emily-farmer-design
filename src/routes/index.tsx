import { createFileRoute } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { FadeIn } from "@/components/fade-in";
import { Hero } from "@/components/hero-mosaic";
import { ContactPanel } from "@/components/contact-panel";
import { NonprofitLogos } from "@/components/nonprofit-logos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emily Farmer, Graphic Designer" },
      {
        name: "description",
        content:
          "Portfolio of Emily Farmer, a graphic designer working in branding, social media, pitch decks, print, and real estate marketing.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Hero
        eyebrow="Graphic Designer"
        title="Emily Farmer"
        tagline="Experienced, professional graphic designer based in Indianapolis, Indiana."
        lead="I'm a graphic designer working in branding, social media, pitch decks, print, and real estate marketing."
      />
      <NonprofitLogos />
      <Container id="about" className="mt-24 scroll-mt-24 sm:mt-32 lg:mt-40">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="max-w-xl lg:max-w-none lg:pr-4">
            <h2>
              <span className="mb-6 block font-display text-sm font-semibold tracking-wider text-neutral-500 uppercase">
                About
              </span>
              <span className="block font-display text-4xl font-medium tracking-tight text-balance text-neutral-950 sm:text-5xl lg:text-6xl lg:leading-[1.05]">
                Emily Farmer
              </span>
            </h2>
            <div className="mt-8 max-w-lg text-xl leading-8 text-neutral-600">
              <p>[BIO PLACEHOLDER: Emily will write this. Replace this paragraph with her bio.]</p>
            </div>
          </FadeIn>
          <FadeIn scaleIn className="mx-auto w-full max-w-[460px] lg:mx-0 lg:ml-auto lg:justify-self-end">
            <img
              src="/about/emily-farmer.webp"
              width={460}
              height={558}
              alt="Emily Farmer, graphic designer"
              className="h-auto w-full rounded-3xl object-cover"
            />
          </FadeIn>
        </div>
      </Container>
      <ContactPanel />
    </>
  );
}
