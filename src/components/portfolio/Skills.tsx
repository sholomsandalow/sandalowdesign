import { useEffect, useRef, useState } from "react";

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

const skillGroups = [
  {
    category: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "GraphQL"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis", "REST APIs"],
  },
  {
    category: "Infrastructure",
    skills: ["AWS", "Docker", "CI/CD", "Vercel", "Supabase", "Linux"],
  },
  {
    category: "Design",
    skills: ["Figma", "UX Research", "Design Systems", "Prototyping", "Accessibility"],
  },
];

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Expertise
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            Tools of the{" "}
            <span className="italic text-gradient-amber">trade.</span>
          </h2>
        </div>

        <div
          ref={ref}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`card-surface rounded-xl border border-border p-6 transition-all duration-500 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: inView ? `${i * 100}ms` : "0ms" }}
            >
              <h3 className="font-display text-lg mb-4 text-primary">
                {group.category}
              </h3>
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
