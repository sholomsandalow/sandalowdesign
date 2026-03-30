export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="font-display text-lg">Sholom Sandalow</p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Sholom Sandalow. All rights reserved.
        </p>
      </div>
    </footer>
  );
}