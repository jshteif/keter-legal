import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-20 px-4 py-14 md:py-20">
      <section className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-7">
          <p className="text-sm font-medium text-muted-foreground">Auto Accident Injury Law Firm</p>
          <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Experienced legal support for injured drivers and families, in every state.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Keter Legal Partners helps people injured in auto accidents get treatment, protect evidence,
            and pursue fair compensation. We are responsive, experienced, and built to move quickly when
            timing matters most.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href="/contact">Request Free Consultation</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <h2 className="text-xl font-semibold">Why clients choose us</h2>
          <ul className="mt-5 space-y-4 text-sm leading-6 text-muted-foreground">
            <li>Deep experience with serious auto accident injury claims.</li>
            <li>National coverage through trusted attorney networks in all 50 states.</li>
            <li>Fast case movement and direct communication from day one.</li>
            <li>Guidance on treatment access, insurance communications, and evidence strategy.</li>
          </ul>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <article className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Immediate Response</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            We move quickly on time-sensitive evidence, medical records, and insurer contact.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Clear Communication</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            You get straightforward answers, case updates, and practical next steps at every phase.
          </p>
        </article>
        <article className="rounded-2xl border border-border bg-card p-6">
          <h3 className="text-lg font-semibold">Nationwide Reach</h3>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            We can evaluate and manage accident injury cases in every U.S. state.
          </p>
        </article>
      </section>

      <section className="rounded-2xl border border-border bg-muted/30 p-8 text-center sm:p-10">
        <h2 className="text-2xl font-semibold tracking-tight">Start your case review today</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          There is no obligation to speak with us. We will review your situation, explain your options,
          and help you decide the right path forward.
        </p>
        <div className="mt-6">
          <Button asChild size="lg">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
