import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6 py-20 text-foreground">
      <main className="w-full max-w-xl text-center">
        <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-primary">
          Page not found
        </p>
        <h1 className="font-display text-4xl md:text-5xl">This page isn&apos;t here.</h1>
        <p className="mx-auto mb-10 mt-5 max-w-md leading-relaxed text-muted-foreground">
          The address may be old, but the work is still here. Explore my case studies to see how I approach complex product design challenges.
        </p>
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link
            to="/#work"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            View case studies
            <ArrowRight size={15} />
          </Link>
          <Link to="/" className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
};

export default NotFound;
