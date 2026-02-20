import heroBg from "@/assets/hero-bg.jpg";
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroBg}
          alt="Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
      </div>

      {/* Decorative amber orb */}
      <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-primary/10 blur-3xl pointer-events-none animate-float" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p
          className="text-primary text-sm font-medium tracking-[0.25em] uppercase mb-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Full-Stack Developer & Designer
        </p>

        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-none tracking-tight mb-6 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
        >
          Alex{" "}
          <span className="text-gradient-amber italic">Morgan</span>
        </h1>

        <p
          className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          I craft thoughtful digital experiences — from pixel-perfect interfaces
          to resilient backend systems.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.55s", animationFillMode: "forwards" }}
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 active:scale-95 transition-all glow-amber"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md border border-border text-foreground font-medium hover:border-primary/50 hover:bg-card transition-all"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div
          className="flex items-center justify-center gap-5 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}
        >
          {[
            { icon: Github, href: "#", label: "GitHub" },
            { icon: Linkedin, href: "#", label: "LinkedIn" },
            { icon: Twitter, href: "#", label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors duration-200"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown size={14} />
      </div>
    </section>
  );
}
