import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { MarkerSwipe } from "@/components/marker-swipe";
import { SiteFooter } from "@/components/site-footer";
import { cn } from "@/lib/cn";
import { siteNav, type SiteNavItem } from "@/lib/site-nav";

function HashScroller() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });

  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frames = 0;
    let raf = 0;
    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        return;
      }
      if (frames++ < 30) raf = requestAnimationFrame(tryScroll);
    };
    raf = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(raf);
  }, [hash, pathname]);

  return null;
}

function useHomeSection() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [section, setSection] = useState<"about" | "contact" | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setSection(null);
      return;
    }
    const nodes = ["about", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el instanceof HTMLElement);
    if (!nodes.length) return;

    const ratios = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        const about = ratios.get("about") ?? 0;
        const contact = ratios.get("contact") ?? 0;
        if (about <= 0 && contact <= 0) setSection(null);
        else setSection(contact > about ? "contact" : "about");
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.15, 0.4, 0.75, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  return pathname === "/" ? section : null;
}

function isActive(item: SiteNavItem, pathname: string, homeSection: "about" | "contact" | null) {
  if (pathname === "/") {
    if (item.label === "About") return homeSection === "about";
    if (item.label === "Contact") return homeSection === "contact";
    return false;
  }
  if (item.to === "/") return false;
  return pathname === item.to || pathname.startsWith(`${item.to}/`);
}

function NavLink({
  item,
  pathname,
  homeSection,
}: {
  item: SiteNavItem;
  pathname: string;
  homeSection: "about" | "contact" | null;
}) {
  const active = isActive(item, pathname, homeSection);
  const hash = "hash" in item ? item.hash : undefined;
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });

  return (
    <Link
      ref={ref}
      to={item.to}
      hash={hash}
      aria-current={active ? "page" : undefined}
      onClick={(event) => {
        if (event.detail !== 0) event.currentTarget.blur();
      }}
      className={cn(
        "group relative isolate inline-flex items-center px-2 py-2 text-sm font-medium transition sm:px-3 lg:px-4",
        active ? "text-neutral-950" : "text-neutral-700 hover:text-neutral-950",
      )}
    >
      <MarkerSwipe
        className={
          active
            ? "scale-x-100 opacity-100"
            : "scale-x-0 opacity-0 transition-[transform,opacity] duration-[280ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-x-100 group-hover:opacity-70"
        }
      />
      <span className="relative z-10 [text-shadow:0_0_6px_rgba(255,255,255,0.8)]">{item.label}</span>
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const homeSection = useHomeSection();

  return (
    <div className="flex min-h-screen flex-col font-sans text-neutral-950">
      <HashScroller />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-neutral-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <header className="absolute top-0 right-0 left-0 z-40 pt-6 sm:pt-10">
        <Container>
          <div className="flex items-center justify-between gap-3">
            <Link
              to="/"
              aria-label="Emily Farmer home"
              className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
            >
              <Logo className="block h-[41.75px] w-auto text-neutral-950 md:h-[50px]" />
              <span className="mt-1.5 block text-xs tracking-wide text-neutral-600 uppercase">Graphic Designer</span>
            </Link>
            <nav aria-label="Primary" className="flex flex-wrap items-center justify-end">
              {siteNav.map((item) => (
                <NavLink key={item.label} item={item} pathname={pathname} homeSection={homeSection} />
              ))}
            </nav>
          </div>
        </Container>
      </header>
      <main id="main" className="flex-auto pt-28 sm:pt-32">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
