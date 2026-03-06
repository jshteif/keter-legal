import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-14 md:py-20">
      <h1 className="text-4xl font-semibold tracking-tight">Free Consultation</h1>
      <p className="text-base leading-7 text-muted-foreground">
        Share the basics of your auto accident case and our team will follow up promptly.
      </p>

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
        <p className="text-sm text-muted-foreground">Ready to begin?</p>
        <p className="mt-2 text-lg font-semibold">Call (800) 555-0199</p>
        <p className="mt-1 text-sm text-muted-foreground">Monday-Friday, 8:00 AM to 7:00 PM ET</p>
        <div className="mt-5">
          <Button asChild>
            <Link href="tel:+18005550199">Call Now</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
