import { Link } from "@tanstack/react-router";
import { LogoMark, Wordmark } from "./Logo";

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <LogoMark className="h-12 w-12 transition-transform group-hover:rotate-[-6deg]" />
          <Wordmark className="text-xl" />
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <Link to="/services" className="hover:text-foreground transition-colors">Services</Link>
          <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
          <Link to="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden sm:inline-flex h-9 items-center px-4 text-sm font-medium text-foreground hover:text-primary transition-colors">
            Talk to us
          </Link>
          <Link
            to="/contact"
            className="inline-flex h-9 items-center px-4 rounded-full bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Book a QA audit
          </Link>
        </div>
      </div>
    </header>
  );
}
