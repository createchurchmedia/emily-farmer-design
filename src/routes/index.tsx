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
        lead="Experienced, professional graphic designer based in Indianapolis, Indiana."
        showIntro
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
            <div className="mt-8 max-w-lg space-y-5 text-lg leading-8 text-neutral-600">
              <p>
                Hi, I'm Emily Farmer, a graphic designer based in Indianapolis, Indiana.
              </p>
              <p>
                I've been a professional graphic designer for 15 years. I have a bachelor's degree in graphic design from Huntington University, and I've worked for print shops and nonprofit organizations. For the past 10 years I've run my own design company.
              </p>
              <p>
                I have extensive experience with the Adobe Creative Suite, and with branding, print design, social media and digital design on all platforms. I'm comfortable with customer service, taking direction from creative directors, and leading creative departments. As a creative arts director for a 2,000-member nonprofit, I led a department of more than 20 employees and interns.
              </p>
              <p>
                I'm organized, reliable, self-motivated and creative, and I work well as part of a team or on my own.
              </p>
              <p>
                I love helping people turn their ideas into designs they're proud to share.
              </p>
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
