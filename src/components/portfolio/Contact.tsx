import { Mail, MapPin, Send } from "lucide-react";

const RECIPIENT = "sholomsandalow@gmail.com";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <div className="mb-14 text-center">
          <p className="text-primary text-xs font-medium tracking-[0.2em] uppercase mb-4">
            Contact
          </p>
          <h2 className="font-display text-4xl md:text-5xl mb-4">
            Let's work{" "}
            <span className="italic text-gradient-accent">together.</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Have a project in mind or looking for a design leader? I'd love to hear from you.
          </p>
        </div>

        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail size={16} className="text-primary" />
              </div>
              <a href={`mailto:${RECIPIENT}`} className="text-sm hover:text-primary transition-colors">
                {RECIPIENT}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin size={16} className="text-primary" />
              </div>
              <p className="text-sm">Chicago, IL</p>
            </div>
          </div>

          <a
            href={`mailto:${RECIPIENT}?subject=${encodeURIComponent("Portfolio inquiry")}`}
            className="inline-flex items-center justify-center gap-2 px-8 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 active:scale-[0.98] transition-all glow-accent"
          >
            <Send size={15} />
            Send me an email
          </a>
        </div>
      </div>
    </section>
  );
}
