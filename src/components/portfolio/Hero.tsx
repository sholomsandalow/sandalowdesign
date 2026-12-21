export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Decorative orb */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none animate-float" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p
          className="text-primary text-xs font-medium tracking-[0.3em] uppercase mb-8 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Product Design Leader & UX Strategist
        </p>

        <h1
          className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-8 opacity-0 animate-fade-up"
          style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
        >
          Sholom{" "}
          <span className="text-gradient-accent">Sandalow</span>
        </h1>

        <p
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          Two decades of translating complex problems into intuitive, beautiful
          experiences — from enterprise platforms to consumer products.
        </p>
      </div>
    </section>
  );
}
