export default function AutoAccidentCasesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-14 md:py-20">
      <h1 className="text-4xl font-semibold tracking-tight">Auto Accident Cases We Handle</h1>
      <p className="max-w-3xl text-base leading-7 text-muted-foreground">
        We represent clients across a wide range of motor vehicle injury claims, from rear-end collisions
        to catastrophic crashes involving long-term medical care.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-5">Rear-end and intersection collisions</div>
        <div className="rounded-xl border border-border bg-card p-5">Distracted and impaired driving crashes</div>
        <div className="rounded-xl border border-border bg-card p-5">Commercial and rideshare vehicle accidents</div>
        <div className="rounded-xl border border-border bg-card p-5">Hit-and-run and uninsured motorist claims</div>
        <div className="rounded-xl border border-border bg-card p-5">Wrongful death and fatal collision matters</div>
        <div className="rounded-xl border border-border bg-card p-5">Serious injury and permanent impairment cases</div>
      </div>
    </div>
  );
}
