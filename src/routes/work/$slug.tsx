import { createFileRoute, Link } from "@tanstack/react-router";
import { getProject, neighbors } from "@/lib/work";

export const Route = createFileRoute("/work/$slug")({
  head: ({ params }) => {
    const project = getProject(params.slug);
    return {
      meta: [
        { title: project ? `${project.title} - Emily Farmer` : "Work - Emily Farmer" },
        { name: "description", content: project?.description ?? "A project by Emily Farmer." },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <main id="main" className="case">
        <p className="missing">This project is not on the site.</p>
        <Link to="/">Back to work</Link>
      </main>
    );
  }

  const { prev, next } = neighbors(slug);

  return (
    <main id="main" className="case">
      <img className="case__image" src={project.image} alt={project.alt} />
      <div className="case__copy">
        <h1>{project.title}</h1>
        <div>
          <p>{project.description}</p>
          <p className="case__tag">{project.categories.join(", ")}</p>
        </div>
      </div>
      <nav className="case__pager" aria-label="More work">
        {prev ? (
          <Link to="/work/$slug" params={{ slug: prev.slug }}>
            <span>Previous</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to="/work/$slug" params={{ slug: next.slug }}>
            <span>Next</span>
            {next.title}
          </Link>
        ) : null}
      </nav>
    </main>
  );
}
