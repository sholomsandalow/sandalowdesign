import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import caseCheckout from "@/assets/case-checkout.png";
import caseShopping from "@/assets/case-shopping.png";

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
    title: "Streamlined Checkout",
    description:
      "Optimizing the checkout experience on Walgreens.com to increase conversion rates and reduce cart abandonment.",
    tags: ["E-Commerce", "Conversion", "Mobile"],
    href: "https://sandalow.com/streamlined-checkout",
    image: caseCheckout,
    featured: true,
  },
  {
    title: "Shopping Experience Modernization",
    description:
      "Enhancing critical and underperforming pages to maximize clarity, efficiency, and conversion throughout the shopping flow.",
    tags: ["UX Strategy", "Redesign", "Analytics"],
    href: "https://sandalow.com/shopping-experience-modernization",
    image: caseShopping,
  },
  {
    title: "AI-Powered Photo Supply Forecasting",
    description:
      "AI-driven forecasting workflow that transformed photo inventory management, reducing photo downtime by 70%.",
    tags: ["AI/ML", "Mobile", "Inventory"],
    href: "https://sandalow.com/ai-powered-photo-supply-forecasting",
  },
  {
    title: "Catalog Enrichment Platform",
    description:
      "Empowering Walgreens vendors to deliver rich, detailed product descriptions, enhancing customer experience and driving growth.",
    tags: ["Enterprise", "B2B", "Platform"],
    href: "https://sandalow.com/merchandising-planning-portal",
  },
  {
    title: "Haemonetics Blood Donation Software",
    description:
      "Transforming meticulous data entry into a seamless, patient-focused experience, boosting efficiency for staff and donors.",
    tags: ["Healthcare", "Mobile", "UX Research"],
    href: "https://sandalow.com/idm",
  },
  {
    title: "Spyder by Datacolor",
    description:
      "Transforming Spyder from a professional tool to an intuitive experience for all photographers.",
    tags: ["Consumer", "Desktop", "Redesign"],
    href: "https://sandalow.com/spyder3-by-datacolor",
  },
];

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="work" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Selected Work
          </p>
          <h2 className="font-display text-4xl md:text-5xl">
            Case{" "}
            <span className="italic text-gradient-accent">Studies.</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg">
            Explore these projects to see how I translate complex problems into intuitive, beautiful experiences.
          </p>
        </div>

        <div ref={ref} className="space-y-5">
          {/* Featured project - full width */}
          {projects.filter(p => p.featured).map((project, i) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block card-surface rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="grid md:grid-cols-2 gap-0">
                {project.image && (
                  <div className="aspect-[16/10] md:aspect-auto overflow-hidden bg-secondary">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded w-fit mb-4">
                    Featured
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl mb-3 group-hover:text-gradient-accent transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1.5 text-sm text-primary font-medium">
                    <ExternalLink size={14} />
                    View Case Study
                  </span>
                </div>
              </div>
            </a>
          ))}

          {/* Grid of remaining projects */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.filter(p => !p.featured).map((project, i) => (
              <a
                key={project.title}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group card-surface rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{
                  transitionDelay: inView ? `${(i + 1) * 100}ms` : "0ms",
                  transitionProperty: "opacity, transform, border-color",
                  transitionDuration: "500ms",
                }}
              >
                {project.image && (
                  <div className="aspect-[16/10] overflow-hidden bg-secondary">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-display text-xl mb-2 group-hover:text-gradient-accent transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="flex items-center gap-1.5 text-xs text-primary font-medium">
                    <ExternalLink size={13} />
                    View Case Study
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
