import caterpillarLogo from "@/assets/company-logos/Caterpillar.png.asset.json";
import cstLogo from "@/assets/company-logos/CST.png.asset.json";
import geLogo from "@/assets/company-logos/GE.png.asset.json";
import sapientLogo from "@/assets/company-logos/Sapient.png.asset.json";
import targetLogo from "@/assets/company-logos/Target.png.asset.json";
import walgreensLogo from "@/assets/company-logos/Walgreens.png.asset.json";

const companyLogos = [
  { name: "Caterpillar", image: caterpillarLogo },
  { name: "Target", image: targetLogo },
  { name: "Walgreens", image: walgreensLogo },
  { name: "GE", image: geLogo },
  { name: "Sapient", image: sapientLogo },
  { name: "Chicago Sun-Times", image: cstLogo },
];

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center overflow-hidden pt-32 md:pt-36">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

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
          Sholom <span className="text-gradient-accent">Sandalow</span>
        </h1>

        <p
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed opacity-0 animate-fade-up"
          style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
        >
          Two decades of translating complex problems into intuitive, beautiful experiences — from enterprise platforms
          to consumer products.
        </p>

        <section
          aria-label="Company logos"
          className="grid w-fit mx-auto grid-cols-[repeat(3,auto)] md:grid-cols-[repeat(6,auto)] items-center gap-x-4 gap-y-4 md:gap-x-8 lg:gap-x-10"
        >
          {companyLogos.map(({ name, image }) => (
            <div key={name} className="flex h-14 items-center justify-center">
              <img
                src={image.url}
                alt={name}
                className="h-[clamp(32px,9vw,48px)] md:h-12 lg:h-14 w-auto max-w-none object-contain"
              />
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}
