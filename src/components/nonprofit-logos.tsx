import { Container } from "@/components/container";

const NAMES: Record<string, string> = {
  "centerpoint-utah": "Centerpoint Church",
  "cornerstone-buzz": "Cornerstone Church",
  "fcc-santa-maria": "First Christian Church Santa Maria",
  "shelby-church": "Shelbyville Community Church",
};

const TOP = [
  "calvary-fort-worth",
  "centerpoint-utah",
  "community-christian-church",
  "cornerstone-buzz",
  "cornerstone-manteca",
  "eastown-church",
  "faith-bible-ok",
  "faith-community-fellowship",
  "fcc-santa-maria",
  "for-the-one-church",
];

const BOTTOM = [
  "ignite-church",
  "lifepoint-church",
  "northpointe-community-church",
  "sanibel-community-church",
  "shelby-church",
  "swg-leadership",
  "the-crossing-church",
  "the-grove-church",
  "central-coast-young-adults",
  "holland-chapel",
];

function nameFor(slug: string) {
  return (
    NAMES[slug] ??
    slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  );
}

function LogoItem({ slug, hidden }: { slug: string; hidden?: boolean }) {
  const name = nameFor(slug);
  return (
    <div
      aria-hidden={hidden || undefined}
      className="group flex w-40 shrink-0 flex-col items-center gap-2.5 rounded-2xl px-4 py-3 ring-1 ring-inset ring-transparent transition hover:bg-white/5 hover:ring-[#eedd47] sm:w-44"
    >
      <span className="relative block h-12 w-full">
        <img
          src={`/logos/${slug}-white.png`}
          alt=""
          className="absolute inset-0 h-full w-full object-contain transition-opacity duration-200 ease-out group-hover:opacity-0"
        />
        <img
          src={`/logos/${slug}-yellow.png`}
          alt=""
          className="absolute inset-0 h-full w-full object-contain opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
        />
      </span>
      <span className="text-center text-[0.7rem] leading-tight font-medium text-neutral-400 group-hover:text-white">
        {name}
      </span>
    </div>
  );
}

function MarqueeRow({ row, direction }: { row: string[]; direction: "ltr" | "rtl" }) {
  const items = [...row, ...row];
  return (
    <div className={`marquee-track ${direction === "ltr" ? "marquee-ltr" : "marquee-rtl"}`}>
      {items.map((slug, index) => (
        <LogoItem key={`${slug}-${index}`} slug={slug} hidden={index >= row.length} />
      ))}
    </div>
  );
}

export function NonprofitLogos() {
  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-24 lg:mt-40">
      <Container>
        <h2 className="text-center font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
          Organizations I&rsquo;ve worked with.
        </h2>
      </Container>
      <div
        className="marquee-band mt-8 flex flex-col gap-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
        aria-label="Organizations Emily has designed for"
      >
        <MarqueeRow row={TOP} direction="ltr" />
        <MarqueeRow row={BOTTOM} direction="rtl" />
      </div>
    </div>
  );
}
