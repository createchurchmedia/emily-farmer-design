import { Border } from "@/components/border";
import { Container } from "@/components/container";
import { BASED_IN, EMAIL, PHONE, PHONE_TEL } from "@/lib/contact";

export function ContactPanel() {
  return (
    <Container id="contact" className="mt-24 scroll-mt-24 sm:mt-32 lg:mt-40">
      <div className="-mx-6 rounded-4xl bg-neutral-950 px-6 py-20 sm:mx-0 sm:py-32 md:px-12">
        <div className="mx-auto max-w-4xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-16">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-medium tracking-tight text-balance text-white sm:text-4xl">
                Contact Emily.
              </h2>
              <p className="mt-6 max-w-sm font-sans text-base font-normal leading-relaxed text-neutral-300">
                Experienced, professional graphic designer based in Indianapolis, Indiana.
              </p>
              <div className="mt-10">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center justify-center gap-1.5 rounded-md bg-[#eedd47] px-6 py-3 text-sm font-semibold text-neutral-950 shadow-sm transition hover:bg-[#e3cf2a] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 focus-visible:outline-none"
                >
                  <span>Contact Emily</span>
                  <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </a>
              </div>
            </div>
            <div className="hidden lg:block lg:justify-self-end">
              <img
                src="/about/emily-farmer.webp"
                alt="Emily Farmer, graphic designer"
                width={300}
                height={300}
                className="inline-block h-[300px] w-[300px] shrink-0 rounded-full object-cover ring-2 ring-white/15"
              />
            </div>
          </div>
          <Border invert className="mt-16 pt-10">
            <dl className="grid grid-cols-1 gap-x-10 gap-y-8 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-display font-semibold tracking-wider text-white/70 uppercase">Email</dt>
                <dd className="mt-3">
                  <a href={`mailto:${EMAIL}`} className="text-white hover:text-[#eedd47]">
                    {EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-display font-semibold tracking-wider text-white/70 uppercase">Phone</dt>
                <dd className="mt-3">
                  <a href={`tel:${PHONE_TEL}`} className="text-white hover:text-[#eedd47]">
                    {PHONE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-display font-semibold tracking-wider text-white/70 uppercase">Based in</dt>
                <dd className="mt-3 text-white">{BASED_IN}</dd>
              </div>
            </dl>
          </Border>
        </div>
      </div>
    </Container>
  );
}
