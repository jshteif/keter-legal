export default function HowItWorksPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-14 md:py-20">
      <h1 className="text-4xl font-semibold tracking-tight">How It Works</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">Step 1</p>
          <h2 className="mt-2 text-lg font-semibold">Free Case Review</h2>
          <p className="mt-2 text-sm text-muted-foreground">Tell us what happened. We assess liability, injuries, and deadlines.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">Step 2</p>
          <h2 className="mt-2 text-lg font-semibold">Case Building</h2>
          <p className="mt-2 text-sm text-muted-foreground">We gather records, preserve evidence, and manage insurer communications.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <p className="text-sm font-medium text-muted-foreground">Step 3</p>
          <h2 className="mt-2 text-lg font-semibold">Resolution</h2>
          <p className="mt-2 text-sm text-muted-foreground">We negotiate aggressively and litigate if needed to pursue fair compensation.</p>
        </div>
      </div>
    </div>
  );
}
