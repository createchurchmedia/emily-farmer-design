import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { categories, projects, type Category } from "@/lib/work";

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
  component: HomePage,
});

function HomePage() {
  const [filter, setFilter] = useState<Category>("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.categories.includes(filter))),
    [filter],
  );

  return (
    <main id="main">
      <div className="filters" role="toolbar" aria-label="Filter work">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={filter === category ? "is-active" : undefined}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <section className="work-grid" aria-label="Selected work">
        {visible.map((project) => (
          <article key={project.slug} className="work-card">
            <Link to="/work/$slug" params={{ slug: project.slug }}>
              <span className="work-card__media">
                <img src={project.image} alt={project.alt} />
              </span>
              <h2>{project.title}</h2>
              <p>
                {project.description}
                <span className="work-card__tag">{project.categories.join(", ")}</span>
              </p>
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
