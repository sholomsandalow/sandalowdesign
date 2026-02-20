import { useEffect, useRef, useState } from "react";
import { ExternalLink, Github } from "lucide-react";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const projects = [
  {
    title: "Horizon Dashboard",
    description:
      "A real-time analytics dashboard with WebSocket data streams, interactive charts, and role-based access control.",
    tags: ["React", "TypeScript", "Node.js", "WebSockets"],
    featured: true,
    emoji: "📊",
  },
  {
    title: "Shopify Sync",
    description:
      "An automated inventory sync tool connecting Shopify stores to third-party warehouses via a custom REST API.",
    tags: ["Next.js", "REST API", "PostgreSQL"],
    emoji: "🛒",
  },
  {
    title: "Palette AI",
    description:
      "AI-powered color palette generator that extracts harmonious colors from any image using machine learning.",
    tags: ["Python", "React", "TensorFlow", "FastAPI"],
    emoji: "🎨",
  },
  {
    title: "Nomad Notes",
    description:
      "A beautifully designed travel journaling app with offline support, maps, and collaborative trip planning.",
    tags: ["React Native", "Supabase", "MapboxGL"],
    emoji: "✈️",
  },
  {
    title: "DevPulse CLI",
    description:
      "A terminal productivity tool for developers — track time, manage tasks, and generate daily standups via CLI.",
    tags: ["Rust", "CLI", "SQLite"],
    emoji: "⚡",
  },
  {
    title: "Open Threads",
    description:
      "A minimal, open-source forum platform built for developer communities, with Markdown and code highlighting.",
    tags: ["Next.js", "Prisma", "TailwindCSS"],
    emoji: "💬",
  },
];

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="py-28 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Selected Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            Projects I'm{" "}
            <span className="italic text-gradient-amber">proud of.</span>
          </h2>
        </div>

        <div
          ref={ref}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group card-surface rounded-xl border border-border p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: inView ? `${i * 80}ms` : "0ms",
                transitionProperty: "opacity, transform, border-color",
                transitionDuration: "500ms",
              }}
            >
              <div className="text-3xl mb-4">{project.emoji}</div>

              {project.featured && (
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded mb-3">
                  Featured
                </span>
              )}

              <h3 className="font-display text-xl mb-2 group-hover:text-gradient-amber transition-all duration-300">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-muted-foreground">
                <button className="flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
                  <Github size={13} />
                  Code
                </button>
                <button className="flex items-center gap-1.5 text-xs hover:text-foreground transition-colors">
                  <ExternalLink size={13} />
                  Live
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
