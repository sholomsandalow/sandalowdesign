import { ArrowLeft, ChevronLeft, ChevronRight, Pause, Play, RotateCcw, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState, useCallback } from "react";

interface CaseStudySection {
  type: "text" | "image" | "heading" | "subheading" | "caption" | "stats" | "image-grid" | "image-text" | "carousel" | "callout" | "video";
  className?: string;
  anchorId?: string;
  content?: string;
  src?: string;
  alt?: string;
  items?: { value: string; label: string }[];
  images?: { src: string; alt: string }[];
  gridTemplate?: string;
}

function ImageLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors z-10"
        aria-label="Close"
      >
        <X size={28} />
      </button>
      <img
        src={src}
        alt={alt}
        className="max-w-full max-h-full object-contain"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}

interface CaseStudyLayoutProps {
  title: string;
  subtitle: string;
  heroImage: string;
  role: string;
  team?: string;
  platform?: string;
  timeline?: string;
  impact?: string;
  jumpToLabel?: string;
  jumpToAnchor?: string;
  sections: CaseStudySection[];
}

function ImageCarousel({ images, className }: { images: { src: string; alt: string }[]; className?: string }) {
  const [current, setCurrent] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);
  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
    }
    setTouchStart(null);
  };

  return (
    <>
      {lightbox && (
        <ImageLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
      <figure className={`my-10 relative ${className || ''}`}>
        <div
          className="overflow-hidden rounded-lg border border-border cursor-pointer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => setLightbox(images[current])}
        >
          <img
            src={images[current].src}
            alt={images[current].alt || ""}
            className="w-full transition-opacity duration-300"
            loading="lazy"
          />
        </div>
        {images[current].alt && (
          <figcaption className="text-xs text-muted-foreground mt-3 text-center italic">
            {images[current].alt}
          </figcaption>
        )}
        <div className="flex items-center justify-center gap-4 mt-3">
          <button
            onClick={prev}
            className="p-2 rounded-full border border-border hover:bg-muted transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-muted-foreground">
            {current + 1} / {images.length}
          </span>
          <button
            onClick={next}
            className="p-2 rounded-full border border-border hover:bg-muted transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </figure>
    </>
  );
}

function ImageGrid({ section }: { section: CaseStudySection }) {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      {lightbox && (
        <ImageLightbox src={lightbox.src} alt={lightbox.alt} onClose={() => setLightbox(null)} />
      )}
      <div
        className={`grid ${section.className || `grid-cols-1 ${section.gridTemplate ? '' : 'md:grid-cols-2'}`} gap-6 my-10`}
        style={section.gridTemplate ? { gridTemplateColumns: section.gridTemplate } : undefined}
      >
        {section.images?.map((img, j) => (
          <figure key={j} className="cursor-pointer" onClick={() => setLightbox(img)}>
            <img
              src={img.src}
              alt={img.alt || ""}
              className="w-full"
              loading="lazy"
            />
            {img.alt && (
              <figcaption className="text-xs text-muted-foreground mt-3 text-center italic">
                {img.alt}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </>
  );
}


function HoverVideo({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    void video.play().catch(() => setIsPlaying(false));
  };

  const pause = () => videoRef.current?.pause();

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      play();
    } else {
      pause();
    }
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    play();
  };

  return (
    <figure className={`my-10 ${className || ''}`}>
      <div
        className="bg-accent p-4 md:p-6"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) play();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) pause();
        }}
      >
        <video
          ref={videoRef}
          className="w-full"
          muted
          playsInline
          preload="metadata"
          aria-label={alt}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        >
          <source src={src} type="video/mp4" />
        </video>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={replay}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            aria-label="Replay video"
          >
            <RotateCcw size={16} />
            Replay
          </button>
          <button
            type="button"
            onClick={togglePlayback}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            {isPlaying ? "Pause" : "Play"}
          </button>
        </div>
      </div>
      {alt && (
        <figcaption className="text-xs text-muted-foreground mt-3 text-center italic">
          {alt}
        </figcaption>
      )}
    </figure>
  );
}

export default function CaseStudyLayout({
  title,
  subtitle,
  heroImage,
  role,
  team,
  platform,
  timeline,
  impact,
  jumpToLabel,
  jumpToAnchor,
  sections,
}: CaseStudyLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = descriptionTag?.content;

    document.title = `${title} — Sholom Sandalow`;
    if (descriptionTag) descriptionTag.content = subtitle;

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription) descriptionTag.content = previousDescription;
    };
  }, [title, subtitle]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Portfolio
          </Link>
          <Link to="/" className="font-display text-xl tracking-tight text-foreground">
            Sholom Sandalow
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="pt-16">
        <div className="w-full">
          <img
            src={heroImage}
            alt={title}
            className="w-full max-h-[450px] object-contain mx-auto"
          />
        </div>
      </section>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
          {title}
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed mb-4">
          {subtitle}
        </p>
        {jumpToLabel && jumpToAnchor && (
          <a
            href={`#${jumpToAnchor}`}
            className="inline-block text-sm text-primary hover:underline font-medium mb-10"
          >
            {jumpToLabel}
          </a>
        )}

        {/* Meta */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-border mb-12">
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Role</p>
            <p className="text-sm font-medium text-foreground">{role}</p>
          </div>
          {team && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Team</p>
              <p className="text-sm font-medium text-foreground">{team}</p>
            </div>
          )}
          {platform && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Platform</p>
              <p className="text-sm font-medium text-foreground">{platform}</p>
            </div>
          )}
          {timeline && (
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Timeline</p>
              <p className="text-sm font-medium text-foreground">{timeline}</p>
            </div>
          )}
          {impact && (
            <div className="col-span-2 md:col-span-4">
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Impact</p>
              <p className="text-sm font-medium text-primary">{impact}</p>
            </div>
          )}
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section, i) => {
            switch (section.type) {
              case "heading":
                return (
                  <h2 key={i} id={section.anchorId} className="font-display text-3xl md:text-4xl mt-12 mb-2 text-primary">
                    {section.content}
                  </h2>
                );
              case "subheading":
                return (
                  <h3 key={i} className="font-display text-2xl mt-8 mb-2 text-foreground">
                    {section.content}
                  </h3>
                );
              case "text":
                return (
                  <p key={i} className="text-muted-foreground leading-relaxed text-base"
                     dangerouslySetInnerHTML={{ __html: section.content || '' }}
                  />
                );
              case "image":
                return (
                  <figure key={i} className={`my-10 ${section.className || ''}`}>
                    <img
                      src={section.src}
                      alt={section.alt || ""}
                      className="w-full rounded-lg border border-border mx-auto"
                      loading="lazy"
                    />
                    {section.alt && (
                      <figcaption className="text-xs text-muted-foreground mt-3 text-center italic">
                        {section.alt}
                      </figcaption>
                    )}
                  </figure>
                );
              case "caption":
                return (
                  <p key={i} className="text-sm text-muted-foreground italic">
                    {section.content}
                  </p>
                );
              case "callout":
                return (
                  <div key={i} className={`bg-muted/40 border border-border rounded-xl px-8 py-8 my-4 ${section.className || ''}`}>
                    <p
                      className="text-muted-foreground leading-relaxed text-base"
                      dangerouslySetInnerHTML={{ __html: section.content || '' }}
                    />
                  </div>
                );
              case "stats":
                return (
                  <div key={i} className="grid grid-cols-2 md:grid-cols-3 gap-6 py-8 my-4 bg-muted/30 rounded-xl px-6">
                    {section.items?.map((item, j) => (
                      <div key={j}>
                        <p className="font-display text-3xl text-primary">{item.value}</p>
                        <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
                      </div>
                    ))}
                  </div>
                );
              case "image-text":
                return (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-8 my-10 items-center">
                    <figure className="flex justify-center">
                      <img
                        src={section.src}
                        alt={section.alt || ""}
                        className="w-1/2 md:w-full rounded-lg border border-border"
                        loading="lazy"
                      />
                    </figure>
                    <div>
                      {section.alt && (
                        <h3 className="font-display text-xl md:text-2xl mb-3 text-foreground">{section.alt}</h3>
                      )}
                      <p className="text-muted-foreground leading-relaxed text-base">
                        {section.content}
                      </p>
                    </div>
                  </div>
                );
              case "video":
                return <HoverVideo key={i} src={section.src || ''} alt={section.alt || ''} className={section.className} />;
              case "image-grid":
                return <ImageGrid key={i} section={section} />;
              case "carousel":
                return <ImageCarousel key={i} images={section.images || []} className={section.className} />;
              default:
                return null;
            }
          })}
        </div>

        {/* Back link */}
        <div className="mt-20 pt-10 border-t border-border">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-medium"
          >
            <ArrowLeft size={16} />
            Back to all case studies
          </Link>
        </div>
      </article>
    </div>
  );
}
