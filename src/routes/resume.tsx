import { createFileRoute } from "@tanstack/react-router";
import { ContactPanel } from "@/components/contact-panel";
import { BASED_IN, EMAIL, PHONE, PHONE_TEL } from "@/lib/contact";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume - Emily Farmer" },
      {
        name: "description",
        content:
          "Graphic designer with 15 years of experience in print, large-format, branding and digital design for businesses, churches and nonprofits.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;700;800&display=swap",
      },
    ],
  }),
  component: ResumePage,
});

const font = { fontFamily: '"Montserrat", sans-serif' } as const;

const EXPERIENCE = [
  {
    title: "OWNER AND SENIOR DESIGNER",
    name: "Create Church Media",
    rest: " (Graphic design subscription) | Indianapolis, IN",
    bullets: [
      "Provide unlimited graphic design through a subscription for churches, nonprofits and other organizations.",
      "Design sermon series branding, social media graphics, announcement slides, event promotions, signage and print materials.",
      "Manage multiple client accounts and a steady project queue, delivering print-ready PDF and JPG files on a one-week standard turnaround.",
      "Work directly with ministry leaders to turn their ideas into finished designs that stay consistent with each client's brand.",
    ],
  },
  {
    title: "CREATIVE ARTS DIRECTOR",
    name: "Hope Chapel Maui",
    rest: " (2,000 member church) | Maui, Hawaii",
    bullets: [
      "Led the media and production teams, managed other designers and supervised interns.",
      "Designed marketing, social media, signage and digital marketing for the church across all platforms.",
      "Worked as part of the leadership team while directing many people and projects at once.",
    ],
  },
  {
    title: "CREATIVE ARTS LEAD",
    name: "Custom Banner Lab",
    rest: " (Trade show banners and signage) | Carmel, IN",
    bullets: [
      "Handled customer service and all graphic design for custom banners, retractable banner stands, table throws and trade show displays.",
      "Created logos and branding for many companies, and kept each client's branding consistent across trade show booths, banners and signage.",
      "Recreated customer logos as clean vector artwork and prepared large-format, print-ready files for large banners and signage.",
      "Trained other designers on production standards and file preparation.",
      "Kept all client accounts organized and ran many projects at the same time.",
    ],
  },
] as const;

const SKILLS = [
  { title: "Adobe Creative Suite", detail: "Illustrator, Photoshop, InDesign" },
  {
    title: "Design",
    detail: "Logo design, branding and identity systems, typography, layout, color theory",
  },
  {
    title: "Print and Prepress",
    detail:
      "Print-ready files, bleeds and trim, CMYK and RGB color modes, resolution, outlined fonts, large-format and signage",
  },
  {
    title: "Production",
    detail:
      "Vector artwork and logo recreation, photo editing and retouching, social and digital graphics, PDF, JPG, PNG, SVG, EPS and AI file formats",
  },
  {
    title: "Management",
    detail: "Client accounts, project queues, deadlines, team and intern leadership",
  },
] as const;

const STRENGTHS = [
  "Highly organized",
  "Multi-tasking",
  "Leading and working with others",
  "Strong attention to detail",
  "Strong communication",
] as const;

function Heading({ children }: { children: string }) {
  return (
    <h2 className="flex items-center gap-2.5 text-[13px] leading-none font-extrabold tracking-[0.08em] text-[#0a0a0a] uppercase">
      <span aria-hidden="true" className="h-1 w-[18px] shrink-0 bg-[#eedd47]" />
      {children}
    </h2>
  );
}

function SquareList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-2.5 space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2 text-[13.5px] leading-[1.45] font-normal text-[#404040]">
          <span aria-hidden="true" className="mt-[0.45em] size-1.5 shrink-0 bg-[#eedd47]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ResumePage() {
  return (
    <>
      <div className="mx-auto w-full max-w-[900px] px-5 pt-2 pb-16 text-[#0a0a0a] sm:px-8 sm:pb-20" style={font}>
        <div className="mb-5 flex justify-end">
          <a
            href="/resume/Emily-Farmer-Resume.pdf"
            download
            className="inline-flex items-center rounded-full bg-[#eedd47] px-4 py-2 text-[13px] font-bold text-[#0a0a0a]"
          >
            Download resume (PDF)
          </a>
        </div>

        <article className="bg-white">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[48px] leading-none font-extrabold tracking-[-0.045em] text-[#0a0a0a] sm:text-[56px]">
                emily farmer
                <span className="text-[#eedd47]">.</span>
              </h1>
              <p className="mt-2 text-[15px] leading-none font-bold tracking-[0.06em] text-[#0a0a0a] uppercase">
                Graphic Designer
              </p>
            </div>
            <address className="text-left text-[13px] leading-[1.55] font-normal text-[#525252] not-italic sm:pt-2 sm:text-right">
              <span className="block">{BASED_IN}</span>
              <a href={`tel:${PHONE_TEL}`} className="block hover:text-[#0a0a0a]">
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} className="block hover:text-[#0a0a0a]">
                {EMAIL}
              </a>
            </address>
          </header>

          <div className="mt-4 h-[3px] bg-[#eedd47]" />

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-[minmax(0,62%)_minmax(0,38%)]">
            <div className="lg:pr-7">
              <section>
                <Heading>Profile</Heading>
                <p className="mt-2.5 text-[13.5px] leading-[1.5] font-normal text-[#404040]">
                  Graphic designer with 15 years of experience in print, large-format, branding and digital design for
                  businesses, churches and nonprofits. Advanced in Adobe Illustrator, Photoshop and InDesign. Experienced
                  in leading design teams, managing many projects and client accounts at once, and turning ideas into
                  polished, print-ready work.
                </p>
              </section>

              <section className="mt-5">
                <Heading>Experience</Heading>
                <div className="mt-3 space-y-4">
                  {EXPERIENCE.map((role) => (
                    <article key={role.title}>
                      <h3 className="text-[13px] leading-tight font-extrabold tracking-[0.04em] text-[#0a0a0a] uppercase">
                        {role.title}
                      </h3>
                      <p className="mt-0.5 text-[12px] leading-snug text-[#525252]">
                        <span className="font-bold">{role.name}</span>
                        {role.rest}
                      </p>
                      <SquareList items={role.bullets} />
                    </article>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-8 bg-[#fffcdd] px-5 py-5 lg:mt-0">
              <section>
                <Heading>Education</Heading>
                <p className="mt-2.5 text-[13px] leading-snug font-bold text-[#0a0a0a]">Huntington University</p>
                <p className="text-[13px] leading-snug font-normal text-[#404040]">Huntington, IN</p>
                <p className="mt-2 text-[13px] leading-snug font-normal text-[#404040]">
                  Bachelor's Degree
                  <br />
                  in Graphic Design
                </p>
                <p className="mt-1 text-[13px] leading-snug font-normal text-[#404040]">2005 to 2009</p>
              </section>

              <section className="mt-5">
                <Heading>Special Skills</Heading>
                <div className="mt-2.5 space-y-3">
                  {SKILLS.map((skill) => (
                    <div key={skill.title}>
                      <p className="text-[13px] leading-snug font-bold text-[#0a0a0a]">{skill.title}</p>
                      <p className="text-[13px] leading-snug font-normal text-[#404040]">{skill.detail}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-5">
                <Heading>Strengths</Heading>
                <SquareList items={STRENGTHS} />
              </section>
            </div>
          </div>

          <div className="mt-5 h-[3px] bg-[#eedd47]" />
          <p className="mt-2.5 text-[11px] tracking-[0.08em] text-[#0a0a0a] uppercase">
            <span className="font-extrabold">Emily Farmer</span>
            <span className="font-normal"> | </span>
            <span className="font-bold">Graphic Designer</span>
          </p>
        </article>
      </div>
      <ContactPanel />
    </>
  );
}
