import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-tight sm:text-base">
          Keter Legal Partners
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="/about"
          >
            About
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="/auto-accident-cases"
          >
            Cases
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="/nationwide"
          >
            Nationwide
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="/results"
          >
            Results
          </Link>
          <Link
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            href="/resources"
          >
            Resources
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Free Consultation</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
