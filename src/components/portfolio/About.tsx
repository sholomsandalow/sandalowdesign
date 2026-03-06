import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.15) {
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

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-28 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`grid md:grid-cols-2 gap-16 items-center transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Text side */}
          <div>
            <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
              About Me
            </p>
            <h2 className="font-display text-4xl md:text-5xl mb-6 leading-tight">
              Design leader building{" "}
              <span className="italic text-gradient-accent">human-centered experiences.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a design leader with two decades of experience across diverse industries — 
                from healthcare and retail to fintech and consumer products. I'm known for building 
                Agile UX teams, elevating design operations, and delivering high-impact digital 
                experiences at enterprise scale.
              </p>
              <p>
                Currently at Walgreens, I lead UX across customer-facing and internal platforms, 
                including Same-Day Pickup & Delivery ($120M+ annual revenue) and AI-driven 
                inventory management ($42M cost savings).
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-8">
              {[
                { value: "20+", label: "Years Experience" },
                { value: "$120M+", label: "Revenue Impact" },
                { value: "$42M", label: "Cost Savings" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display text-4xl text-primary">{value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual side - competencies */}
          <div className="relative">
            <div className="rounded-xl border border-border p-8 bg-secondary/40">
              <h3 className="font-display text-2xl mb-6 text-foreground">Core Competencies</h3>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "Design Leadership",
                  "Design Systems",
                  "User Research",
                  "UX Strategy",
                  "Product Discovery",
                  "Cross-Functional Collaboration",
                  "Prototyping & Testing",
                  "Information Architecture",
                  "Agile / Lean UX",
                  "Design Mentoring",
                  "Creative Direction",
                  "Digital Strategy",
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-2 rounded-lg bg-secondary text-sm text-foreground border border-border hover:border-primary/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-card border border-border rounded-xl px-4 py-3 shadow-lg">
              <p className="text-xs text-muted-foreground">Currently at</p>
              <p className="text-sm font-medium text-primary">Walgreens</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
