import headshot from "@/assets/Headshot_portfolio-2.png.asset.json";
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
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <p
          className="mx-auto mb-8 max-w-4xl text-center text-[10px] font-medium uppercase leading-relaxed tracking-[0.22em] text-primary opacity-0 animate-fade-up sm:text-xs sm:tracking-[0.3em]"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Product Design Leader & UX Strategist
        </p>

        <div className="mx-auto flex w-fit max-w-full flex-col items-center gap-8 md:flex-row md:items-start md:gap-[clamp(1.5rem,2.5vw,2.5rem)]">
          <div
            className="w-[200px] shrink-0 opacity-0 animate-fade-in md:w-[clamp(180px,21vw,250px)]"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            <img
              src={headshot.url}
              alt="Sholom Sandalow"
              width={260}
              height={262}
              className="h-auto w-full"
            />
          </div>

          <div className="text-center md:w-[clamp(270px,28vw,540px)] md:text-left">
            <h1
              id="hero-heading"
              className="font-display text-[clamp(2.75rem,5vw,5rem)] leading-[1.07] tracking-[-0.055em] text-foreground opacity-0 animate-fade-up"
              style={{ animationDelay: "0.25s", animationFillMode: "forwards" }}
            >
              <span className="block font-normal">Hi, I’m</span>
              <span className="block font-bold">Sholom</span>
              <span className="block font-bold">Sandalow</span>
            </h1>

            <p
              className="mx-auto mt-4 max-w-[420px] text-[clamp(1.0625rem,1.7vw,1.75rem)] leading-[1.45] tracking-[-0.01em] text-foreground opacity-0 animate-fade-up md:mx-0 md:mt-5 md:max-w-none"
              style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
            >
              I translate complex problems into intuitive, beautiful experiences, from enterprise platforms to consumer
              products.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-muted-foreground md:mt-10 md:text-lg">
          <p>
            Most recently, at Caterpillar, I solved a top dealer pain point, launched dark mode, rebuilt core components
            for a scalable design system, and introduced AI-assisted workflows.
          </p>
          <p>
            Before that, I led e-commerce UX at Walgreens, including pickup and same-day delivery ($120M+ annually),
            recognized by Baymard as a top 1% UX performer.
          </p>
        </div>

        <section
          aria-label="Company logos"
          className="mx-auto mt-16 grid w-fit grid-cols-[repeat(3,auto)] items-center gap-x-4 gap-y-4 md:mt-20 md:grid-cols-[repeat(6,auto)] md:gap-x-8 lg:gap-x-10"
        >
          {companyLogos.map(({ name, image }) => (
            <div key={name} className="flex h-14 items-center justify-center">
              <img
                src={image.url}
                alt={name}
                className="h-[clamp(32px,9vw,48px)] w-auto max-w-none object-contain md:h-12 lg:h-14"
              />
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}
