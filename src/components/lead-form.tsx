import { useState, type FormEvent } from "react";

export function LeadForm({ cta, withGoal }: { cta: string; withGoal?: boolean }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); setSent(true); };
  if (sent) return <p className="rounded-lg bg-accent p-6 font-semibold">Thanks! Our team will call you shortly.</p>;
  const input = "w-full rounded-sm border bg-background px-4 py-3 outline-hidden focus:border-primary";
  return (
    <form onSubmit={submit} className="grid gap-4">
      <input required placeholder="Full name" className={input} />
      <input required type="tel" placeholder="Phone number" className={input} />
      <input type="email" placeholder="Email" className={input} />
      {withGoal ? (
        <select className={input} defaultValue="Weight Loss">
          {["Weight Loss", "Muscle Gain", "Boxing / MMA", "Cross Fit", "Yoga / Zumba"].map((g) => <option key={g}>{g}</option>)}
        </select>
      ) : (
        <textarea rows={4} placeholder="Your message" className={input} />
      )}
      <button className="rounded-sm bg-primary px-8 py-3.5 font-semibold text-primary-foreground hover:brightness-110">{cta}</button>
    </form>
  );
}
