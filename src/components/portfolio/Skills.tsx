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

const experience = [
  {
    role: "Senior Product Designer (Contract)",
    company: "Caterpillar",
    period: "May 2026 – Present",
    highlights: [
      "Redesigned workspace saving to reduce clicks and keep dealer data in view",
      "Launched dark mode and modernized the Cat Foresight design system",
      "Championed AI-assisted workflows to streamline repetitive design tasks",
    ],
  },
  {
    role: "Manager, User Experience",
    company: "Walgreens",
    period: "Jan 2018 – Feb 2026",
    highlights: [
      "Redesigned digital shopping for faster discovery, comparison and purchase—driving double-digit YoY revenue growth and earning Walgreens a 2026 Baymard Institute UX Award (Top 1% UX performance)",
      "Recruited, hired and mentored UX teams across customer-facing and internal platforms",
      "Owned UI/UX for Same-Day Pickup & Delivery ($120M+ annual revenue)",
      "Led UI/UX for AI-driven mobile inventory and order fulfillment apps ($42M cost savings)",
      "Scaled Walgreens' design system across multiple platforms",
    ],
  },
  {
    role: "Principal & Senior UX Designer",
    company: "Walgreens",
    period: "2010 – 2017",
    highlights: [
      "Redesigned Walgreens.com taxonomy, improving product discoverability",
      "Created e-commerce experiences generating $100M+ annually",
      "Designed iteratively within Agile and Lean environments",
    ],
  },
  {
    role: "Manager, Information Architecture",
    company: "Sapient / Target.com",
    period: "2010",
    highlights: [
      "Designed navigation, search, and store-finder systems for Target.com relaunch",
      "Led workshops, created journey maps, user flows, and wireframes",
    ],
  },
  {
    role: "Senior UI Designer",
    company: "Pathfinder Development",
    period: "2004 – 2009",
    highlights: [
      "Designed UX across healthcare, finance, education, media, and energy",
      "Built interfaces for surgical tools, educational portals, and enterprise platforms",
    ],
  },
];

const resumeLink = (
  <a
    href="/Resume_Sandalow.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-2 mt-4 text-sm font-medium text-primary hover:text-primary/80 transition-colors underline underline-offset-4"
  >
    View Full Resume (PDF)
  </a>
);

const tools = [
  "Figma", "Figma Make", "Miro", "Axure", "Jira", "ADO",
  "GitHub", "Claude Code", "VS Code", "Google Antigravity", "Cursor", "HTML/CSS/JS",
  "React.js", "Gen AI", "Analytics", "User-Centered Design", "Wireframing",
  "Prototyping", "Journey Maps", "Usability Testing", "Requirements Gathering",
  "Mobile Design", "Azure DevOps", "AI", "Web Analytics", "Visual Design",
  "Accessibility", "Inclusive Design", "Storyboarding", "User Journeys",
  "Mobile App Design", "Adobe XD", "Sketch",
];

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Career
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            Experience &{" "}
            <span className="text-gradient-accent">Tools.</span>
          </h2>
        </div>

        <div ref={ref} className="grid lg:grid-cols-3 gap-10">
          {/* Timeline */}
          <div className="lg:col-span-2 space-y-0">
            {experience.map((exp, i) => (
              <div
                key={i}
                className={`relative pl-8 pb-10 border-l border-border last:pb-0 transition-all duration-500 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: inView ? `${i * 120}ms` : "0ms" }}
              >
                {/* Dot */}
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary" />

                <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 mb-2">
                  <h3 className="font-display text-xl text-foreground">{exp.role}</h3>
                  <span className="text-primary text-sm font-medium">— {exp.company}</span>
                </div>
                <p className="text-xs text-muted-foreground tracking-wider uppercase mb-3">{exp.period}</p>
                <ul className="space-y-1.5">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0 mt-2" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {resumeLink}
          </div>

          {/* Tools */}
          <div
            className={`transition-all duration-500 ${
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: inView ? "400ms" : "0ms" }}
          >
            <div className="rounded-xl border border-border p-6 sticky top-24 bg-secondary/40">
              <h3 className="font-display text-lg mb-4 text-primary">
                Design & Technology
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs px-3 py-1.5 rounded-lg bg-secondary text-foreground border border-border"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <h4 className="font-display text-lg mb-3 text-primary">Education</h4>
                <p className="text-sm text-foreground">Stony Brook University</p>
                <p className="text-xs text-muted-foreground">B.A. Economics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
