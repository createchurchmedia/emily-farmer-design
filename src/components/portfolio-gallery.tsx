import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/container";
import { FadeIn } from "@/components/fade-in";
import { MarkerSwipe } from "@/components/marker-swipe";
import { cn } from "@/lib/cn";
import { categories, projects, type Category, type Project } from "@/lib/work";

const controlClass =
  "rounded-full p-2.5 text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function Lightbox({
  pieces,
  index,
  onClose,
  onNavigate,
}: {
  pieces: Project[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const piece = pieces[index];
  const dialogRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (delta: number) => {
      onNavigate((index + delta + pieces.length) % pieces.length);
    },
    [index, pieces.length, onNavigate],
  );

  useEffect(() => {
    const trigger = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLElement>("button")?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      trigger?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        go(1);
        return;
      }
      if (event.key === "ArrowLeft") {
        go(-1);
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const els = Array.from(
        dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'),
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (active && !dialog.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  if (!piece || typeof document === "undefined") return null;

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={piece.title}
      data-surface="dark"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/90 p-4 backdrop-blur-sm sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      <button type="button" onClick={onClose} aria-label="Close" className={cn("absolute top-4 right-4 z-10", controlClass)}>
        <X className="h-6 w-6" />
      </button>
      <button
        type="button"
        aria-label="Previous"
        className={cn("absolute top-1/2 left-2 z-10 -translate-y-1/2 sm:left-4", controlClass)}
        onClick={(event) => {
          event.stopPropagation();
          go(-1);
        }}
      >
        <ChevronLeft className="h-7 w-7" />
      </button>
      <button
        type="button"
        aria-label="Next"
        className={cn("absolute top-1/2 right-2 z-10 -translate-y-1/2 sm:right-4", controlClass)}
        onClick={(event) => {
          event.stopPropagation();
          go(1);
        }}
      >
        <ChevronRight className="h-7 w-7" />
      </button>
      <motion.figure
        key={piece.slug}
        className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.18 }}
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={piece.image}
          alt={piece.alt}
          className="h-auto max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
        />
        <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-3 text-center text-sm text-white/80">
          <span className="rounded-full bg-white/10 px-3 py-1 font-medium tracking-wider text-white uppercase">
            {piece.categories.join(", ")}
          </span>
          <span className="font-medium text-white">{piece.title}</span>
          <span>{piece.description}</span>
          <span className="text-white/40">
            {index + 1} / {pieces.length}
          </span>
        </figcaption>
      </motion.figure>
    </motion.div>,
    document.body,
  );
}

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Category>("All");
  const [open, setOpen] = useState<number | null>(null);
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  );

  return (
    <Container>
      <div className="mt-16 flex flex-wrap gap-2 sm:mt-24" role="toolbar" aria-label="Filter work">
        {categories.map((category) => {
          const active = filter === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setFilter(category);
                setOpen(null);
              }}
              className={cn(
                "group relative isolate px-4 py-2 text-sm font-medium transition",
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
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <ul role="list" className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {visible.map((project, index) => (
          <FadeIn as="li" scaleIn key={project.slug}>
            <figure className="group flex flex-col">
              <button
                type="button"
                onClick={() => setOpen(index)}
                aria-label={`View ${project.title} full size`}
                className="relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-900/5 transition duration-300 hover:ring-2 hover:ring-cta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="absolute inset-0 h-full w-full object-contain p-3 transition duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center bg-neutral-950/0 opacity-0 transition group-hover:bg-neutral-950/10 group-hover:opacity-100"
                >
                  <span className="rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-neutral-950 shadow-sm">
                    View full size
                  </span>
                </span>
              </button>
              <figcaption className="mt-2.5">
                <span className="block font-display text-base font-semibold text-neutral-950">{project.title}</span>
                <span className="mt-0.5 block text-xs font-medium tracking-wider text-neutral-500 uppercase">
                  {project.categories.join(", ")}
                </span>
              </figcaption>
            </figure>
          </FadeIn>
        ))}
      </ul>

      {open !== null ? (
        <Lightbox pieces={visible} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
      ) : null}
    </Container>
  );
}
