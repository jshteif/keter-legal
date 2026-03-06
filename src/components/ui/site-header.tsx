import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ui/theme-toggle";


export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-sm font-semibold tracking-tight">
            Keter Legal Partners
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/about">
            About
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/auto-accident-cases">
            Auto Accident Cases
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/nationwide">
            Nationwide
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/results">
            Results
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/how-it-works">
            How It Works
          </Link>
          <Link className="text-sm text-muted-foreground hover:text-foreground transition-colors" href="/resources">
            Resources
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button className="hidden md:inline-flex" asChild>
            <Link href="/contact">Free Consultation</Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}