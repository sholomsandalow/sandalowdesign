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
    <section id="about" className="py-28 px-6">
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
              Building the web,{" "}
              <span className="italic text-gradient-amber">one layer at a time.</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a full-stack developer with 5+ years of experience building
                scalable web applications that people love to use. I care deeply
                about performance, accessibility, and elegant code.
              </p>
              <p>
                When I'm not shipping code, I'm likely hiking, reading design
                books, or experimenting with generative art. I believe great
                software starts with empathy for the user.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-8">
              {[
                { value: "50+", label: "Projects Shipped" },
                { value: "5+", label: "Years Experience" },
                { value: "20+", label: "Happy Clients" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display text-4xl text-primary">{value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual side */}
          <div className="relative">
            <div className="aspect-square max-w-sm mx-auto relative">
              {/* Decorative frame */}
              <div className="absolute -inset-3 rounded-2xl border border-primary/20" />
              <div className="absolute -inset-6 rounded-3xl border border-border/30" />

              {/* Avatar placeholder */}
              <div className="w-full h-full rounded-xl card-surface border border-border flex flex-col items-center justify-center gap-4">
                <div className="w-24 h-24 rounded-full bg-primary/15 flex items-center justify-center">
                  <span className="font-display text-4xl text-gradient-amber">AM</span>
                </div>
                <p className="text-sm text-muted-foreground text-center px-6">
                  Add your photo here ✦
                </p>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 bg-card border border-border rounded-xl px-4 py-3 shadow-lg">
                <p className="text-xs text-muted-foreground">Available for</p>
                <p className="text-sm font-medium text-primary">Freelance work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
