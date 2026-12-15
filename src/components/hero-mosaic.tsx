import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Container } from "@/components/container";

const FILES = [
  "agent-social-kit-showcase",
  "pitch-deck-playful",
  "sign-1",
  "new-construction",
  "listing-carousel-showcase",
  "sign-2",
  "listing-presentation",
  "conference-social",
  "business-flyers",
  "pitch-deck-sunburst",
  "pitch-deck-dark",
  "business-cards",
] as const;

/** Row-major, 3 × 10. Right-hand columns 4–9 include every design, with no neighbor repeats. */
const ORDER = [
  2, 7, 4, 9, 0, 5, 10, 3, 8, 1, 0, 5, 10, 3, 6, 11, 4, 9, 2, 7, 7, 2, 9, 4, 3, 8, 1, 6, 0, 5,
];

const TILES = ORDER.map((index) => `/work/${FILES[index]}.jpg`);

const HERO_GLOW = "[text-shadow:0_0_6px_rgba(255,255,255,0.8)]";

function hoverSaturation(col: number) {
  if (col <= 5) return 0.55;
  if (col <= 7) return 0.75;
  return 1;
}

function hoverBrightness(col: number) {
  if (col <= 5) return 1;
  if (col <= 7) return 1.05;
  return 1.1;
}

export function HeroMosaicBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="grid h-full w-full auto-rows-fr grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-10">
        {TILES.map((src, i) => {
          const col = i % 10;
          const inText = col <= 3;
          return (
            <div
              key={`${src}-${i}`}
              className={cn(
                "relative overflow-hidden rounded-sm",
                inText
                  ? "pointer-events-none"
                  : "group pointer-events-auto cursor-pointer transition duration-[480ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:z-10 hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)]",
              )}
              style={
                inText
                  ? undefined
                  : ({
                      "--hover-saturation": hoverSaturation(col),
                      "--hover-brightness": hoverBrightness(col),
                    } as CSSProperties)
              }
            >
              <img
                src={src}
                alt=""
                loading={i < 10 ? "eager" : "lazy"}
                className="mosaic-tile-img absolute inset-0 h-full w-full object-cover"
              />
            </div>
          );
        })}
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, rgba(255,255,255,1) 0%, rgba(255,255,255,1) 35%, rgba(255,255,255,0.8) 50%, rgba(255,255,255,0.3) 75%, rgba(255,255,255,0) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,1) 100%)",
        }}
      />
    </div>
  );
}

export function Hero({
  eyebrow,
  title,
  tagline,
  lead,
}: {
  eyebrow: string;
  title: string;
  tagline?: string;
  lead: string;
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="hidden md:block">
        <HeroMosaicBackground />
      </div>
      <Container className="pointer-events-none mt-8 pb-12 sm:mt-12 sm:pb-20 lg:mt-16 lg:pb-28">
        <div className="relative z-10 max-w-2xl lg:max-w-3xl">
          <p className={cn("mb-5 block font-display text-sm font-semibold tracking-wider text-neutral-600 uppercase", HERO_GLOW)}>
            {eyebrow}
          </p>
          <h1
            className={cn(
              "font-display text-[2.75rem] leading-[1.05] font-medium tracking-tight text-balance text-neutral-950 sm:text-6xl lg:text-[4rem] lg:leading-[1.1]",
              HERO_GLOW,
            )}
          >
            {title}
          </h1>
          {tagline ? <p className={cn("mt-6 max-w-2xl text-xl text-neutral-600", HERO_GLOW)}>{tagline}</p> : null}
          <p className={cn(tagline ? "mt-4" : "mt-6", "max-w-2xl text-xl text-neutral-600", HERO_GLOW)}>{lead}</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:hidden">
          {TILES.slice(0, 6).map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-square overflow-hidden rounded-xl ring-1 ring-neutral-900/5"
              style={{ filter: "grayscale(0.4)" }}
            >
              <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
