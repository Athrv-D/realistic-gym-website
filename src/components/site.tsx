import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Clock, Mail, Menu, Phone, X, MapPin } from "lucide-react";

export const GYM = {
  name: "Iron Pulse",
  full: "Iron Pulse Fitness",
  since: "2012",
  phone: "+91 98765 43210",
  email: "hello@ironpulsefitness.in",
  hours: ["Mon - Sat : 5:00AM to 10:30PM", "Sun : 7:00AM to 12:00PM"],
};

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/branches", label: "Branches" },
  { to: "/gallery", label: "Gallery" },
  { to: "/blogs", label: "Blogs" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo() {
  return (
    <Link to="/" className="flex flex-col items-center leading-none text-ink-foreground">
      <span className="text-[10px] font-bold tracking-[0.3em]">SINCE {GYM.since}</span>
      <span className="mt-1 font-display text-2xl font-extrabold tracking-[0.15em]">
        IRON<span className="text-primary">PULSE</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="text-[15px] text-ink-foreground transition-colors hover:text-primary" activeProps={{ className: "!text-primary" }} activeOptions={{ exact: true }}>
              {n.label}
            </Link>
          ))}
          <Link to="/free-pass" className="rounded-sm bg-primary px-8 py-3.5 font-semibold text-primary-foreground transition hover:brightness-110">
            Free Pass
          </Link>
        </nav>
        <button aria-label="Menu" className="text-ink-foreground lg:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mx-4 flex flex-col gap-1 rounded-md bg-ink p-4 lg:hidden">
          {[...NAV, { to: "/free-pass", label: "Free Pass" } as const].map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 text-ink-foreground hover:text-primary">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function PageBanner({ title, image, crumb }: { title: string; image: string; crumb: string }) {
  return (
    <section className="relative flex h-[420px] items-end overflow-hidden bg-ink">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" fetchPriority="high" />
      <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-transparent" />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-16">
        <p className="text-sm text-ink-foreground/70">Home / <span className="text-primary">{crumb}</span></p>
        <h1 className="mt-2 text-4xl font-extrabold uppercase text-ink-foreground md:text-6xl">{title}</h1>
      </div>
    </section>
  );
}

export function SectionTitle({ eyebrow, title, light }: { eyebrow: string; title: ReactNode; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">{eyebrow}</p>
      <h2 className={`mt-3 text-3xl font-extrabold md:text-5xl ${light ? "text-ink-foreground" : "text-foreground"}`}>{title}</h2>
    </div>
  );
}

export function InfoStrip() {
  return (
    <div className="relative z-10 mx-auto -mt-24 max-w-5xl px-5">
      <div className="grid gap-8 rounded-lg border-4 border-ink/80 bg-card p-8 shadow-2xl md:grid-cols-3 md:divide-x">
        <div>
          <h3 className="font-bold uppercase">Gym Working Hours:</h3>
          {GYM.hours.map((h) => (
            <p key={h} className="mt-3 flex gap-3 text-sm"><Clock className="size-4 shrink-0 text-primary" />{h}</p>
          ))}
        </div>
        <div className="md:pl-8">
          <h3 className="font-bold uppercase">For Easy Contact:</h3>
          <a href={`tel:${GYM.phone}`} className="mt-3 flex gap-3 text-sm"><Phone className="size-4 text-primary" />{GYM.phone}</a>
          <a href={`mailto:${GYM.email}`} className="mt-3 flex gap-3 text-sm"><Mail className="size-4 text-primary" />{GYM.email}</a>
        </div>
        <div className="flex items-center justify-center md:pl-8">
          <Link to="/contact" className="rounded-full bg-primary px-10 py-4 font-semibold text-primary-foreground hover:brightness-110">Contact Now</Link>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 text-sm text-ink-foreground/70">Building strength, resilience and community — one rep at a time.</p>
        </div>
        <div>
          <h4 className="font-bold uppercase text-primary">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-primary">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-bold uppercase text-primary">Working Hours</h4>
          {GYM.hours.map((h) => <p key={h} className="mt-4 text-sm">{h}</p>)}
        </div>
        <div>
          <h4 className="font-bold uppercase text-primary">Contact</h4>
          <p className="mt-4 flex gap-2 text-sm"><Phone className="size-4 text-primary" />{GYM.phone}</p>
          <p className="mt-2 flex gap-2 text-sm"><Mail className="size-4 text-primary" />{GYM.email}</p>
          <p className="mt-2 flex gap-2 text-sm"><MapPin className="size-4 shrink-0 text-primary" />Anna Nagar, Chennai</p>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-5 text-center text-xs text-ink-foreground/60">© {GYM.since}–2026 {GYM.full}. All rights reserved.</div>
    </footer>
  );
}

export function meta(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
