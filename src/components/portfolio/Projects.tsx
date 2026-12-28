import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import caseCheckout from "@/assets/case-checkout.png";
import caseShopping from "@/assets/case-shopping.png";

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const projects = [
  {
    title: "AI-Powered Photo Supply Forecasting",
    description:
      "Led UX for an AI-powered photo forecasting system that reduced order downtime at Walgreens stores by 70%.",
    tags: ["AI/ML", "Mobile", "Inventory"],
    href: "/case-study/photo-forecasting",
    image: "/images/photo-hero.png",
    featured: true,
  },
  {
    title: "Shopping Experience Modernization",
    description:
      "Led a redesign of Walgreens' digital shopping experience, contributing to double-digit YoY revenue growth and a 2026 Baymard Top 1% UX ranking.",
    tags: ["UX Strategy", "Redesign", "Analytics"],
    href: "/case-study/shopping-modernization",
    image: "/images/shopping-hero.png",
  },
  {
    title: "Streamlined Checkout",
    description:
      "Optimizing the checkout experience on Walgreens.com and the Walgreens App to increase conversion rates and reduce cart abandonment.",
    tags: ["E-Commerce", "Conversion", "Mobile"],
    href: "/case-study/streamlined-checkout",
    image: caseCheckout,
  },
  {
    title: "Catalog Enrichment Platform",
    description:
      "Empowering Walgreens vendors to deliver rich, detailed product descriptions, enhancing customer experience and driving growth.",
    tags: ["Enterprise", "B2B", "Platform"],
    href: "/case-study/catalog-enrichment",
    image: "/images/catalog-hero.png",
  },
  {
    title: "Haemonetics Blood Donation Software",
    description:
      "Transforming meticulous data entry into a seamless, patient-focused experience, boosting efficiency for staff and donors.",
    tags: ["Healthcare", "Mobile", "UX Research"],
    href: "/case-study/haemonetics",
    image: "/images/haemonetics-cover.png",
  },
  {
    title: "TEG Hemostasis Analyzer",
    description:
      "Designing real-time diagnostic interfaces for a medical device that measures blood clotting in high-pressure clinical environments.",
    tags: ["Healthcare", "Data Visualization", "Medical Devices"],
    href: "/case-study/teg-hemostasis",
    image: "/images/teg-hero.png",
  },
  {
    title: "Spyder by Datacolor",
    description: "Transforming Spyder from a professional tool to an intuitive experience for all photographers.",
    tags: ["Consumer", "Desktop", "Redesign"],
    href: "/case-study/spyder-datacolor",
    image: "/images/spyder-hero.png",
  },
];

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="work" className="pt-16 pb-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-14">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">Selected Work</p>
          <h2 className="font-display text-4xl md:text-5xl">
            Case <span className="text-gradient-accent">Studies.</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg">
            Explore these projects to see how I translate complex problems into intuitive, beautiful experiences.
          </p>
        </div>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <Link
              key={project.title}
              to={project.href}
              className={`group rounded-xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: inView ? `${i * 100}ms` : "0ms",
                transitionProperty: "opacity, transform, border-color",
                transitionDuration: "500ms",
              }}
            >
              {project.image && (
                <div className="aspect-[16/10] overflow-hidden flex items-center justify-center">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-[90%] h-[90%] object-contain group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
              <div className="p-6">
                <h3 className="font-display text-xl mb-2 group-hover:text-gradient-accent transition-all duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="flex items-center gap-1.5 text-xs text-primary font-medium">
                  <ArrowRight size={13} />
                  View Case Study
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
