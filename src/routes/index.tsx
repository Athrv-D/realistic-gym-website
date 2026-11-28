import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Dumbbell, Salad, LineChart, UserCheck, Star } from "lucide-react";
import hero from "../assets/hero.jpg";
import about from "../assets/about.jpg";
import g1 from "../assets/g1.jpg";
import g2 from "../assets/g2.jpg";
import g3 from "../assets/g3.jpg";
import g4 from "../assets/g4.jpg";
import { GYM, InfoStrip, SectionTitle, meta } from "../components/site";
import { Amenities } from "../components/amenities";

export const Route = createFileRoute("/")({
  head: () => meta("Iron Pulse Fitness — Feel the Burn", "Premium gym with certified trainers, specialized programs, nutrition guidance and data-driven training."),
  component: Index,
});

const FEATURES = [
  { icon: Dumbbell, title: "Specialized Programs", text: "Weight Loss, Muscle Gain, Steam Bath, Boxing, Yoga and more crafted for your goals." },
  { icon: Salad, title: "Nutritional Guidance", text: "Optimize health and fitness with personalized nutrition plans for holistic well-being." },
  { icon: LineChart, title: "Data Driven", text: "Tracking data, making informed decisions and achieving personalized goals." },
  { icon: UserCheck, title: "Expert Trainers", text: "Certified trainers ensure safe, effective workouts for your fitness success." },
];

const PROGRAMS = [
  { img: g4, title: "Body Building" },
  { img: g2, title: "Boxing & MMA" },
  { img: g1, title: "Cross Fit" },
  { img: g3, title: "Weight Loss" },
];

const REVIEWS = [
  { name: "Vikram R.", text: "Great trainers and well-maintained equipment. The coaches actually track your progress." },
  { name: "Ananya S.", text: "Clean, cool atmosphere and highly motivating staff. Lost 9 kg in four months!" },
  { name: "Karthik M.", text: "Best boxing sessions in the area. Friendly crowd and affordable plans." },
];

function Index() {
  return (
    <>
      <section className="relative flex min-h-[780px] items-center justify-center overflow-hidden bg-ink">
        <img src={hero} alt="Members training with dumbbells inside Iron Pulse gym" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--ink)_0%,transparent_75%)] opacity-80" />
        <div className="relative px-5 pt-24 text-center">
          <p className="font-display text-4xl font-extrabold text-primary md:text-6xl">FEEL THE BURN</p>
          <h1 className="mt-2 text-4xl font-extrabold text-ink-foreground md:text-6xl">A testament to your</h1>
          <p className="mt-3 font-display text-4xl font-extrabold italic text-ink-foreground md:text-6xl">FITNESS PROGRESS</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-ink-foreground/90">
            {GYM.name} is committed to eradicating prevalent lifestyle diseases by promoting awareness and implementing best health practices.
          </p>
          <Link to="/free-pass" className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-12 py-3.5 text-lg text-primary-foreground hover:brightness-110">
            Get Started <ArrowRight className="size-5" />
          </Link>
        </div>
      </section>
      <div className="bg-muted pb-4"><InfoStrip /></div>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold md:text-5xl">{GYM.full}</h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            We promote premium health and stand as one of the finest fitness centres. With top-notch training programs, we're a sought-after destination embodying a strong commitment to a healthy lifestyle.
          </p>
          <Link to="/about" className="mt-8 inline-block rounded-sm bg-primary px-8 py-3 font-semibold text-primary-foreground">About Us</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-lg border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <f.icon className="size-10 text-primary" />
              <h5 className="mt-4 text-lg font-bold">{f.title}</h5>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">
          <img src={about} alt="Trainer spotting a member on the bench press" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">Welcome to {GYM.name}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-ink-foreground md:text-5xl">We have a Great Desire for Fitness</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {FEATURES.map((f) => (
                <div key={f.title}>
                  <h5 className="flex items-center gap-2 font-bold text-ink-foreground"><f.icon className="size-5 text-primary" />{f.title}</h5>
                  <p className="mt-2 text-sm text-ink-foreground/70">{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <SectionTitle eyebrow="Our Programs" title="Train the way you want" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map((p) => (
            <div key={p.title} className="group relative overflow-hidden rounded-lg">
              <img src={p.img} alt={p.title} loading="lazy" className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-ink/90 to-transparent" />
              <h3 className="absolute bottom-5 left-5 text-xl font-bold text-ink-foreground">{p.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <Amenities />

      <section className="bg-muted py-24">
        <SectionTitle eyebrow="Our Google Reviews" title="Beyond sweat, we build strength, resilience and community" />
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <figure key={r.name} className="rounded-lg bg-card p-7 shadow-sm">
              <div className="flex gap-1 text-primary">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
              <blockquote className="mt-4 text-muted-foreground">"{r.text}"</blockquote>
              <figcaption className="mt-4 font-bold">{r.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 text-center text-primary-foreground">
        <h2 className="px-5 text-3xl font-extrabold md:text-4xl">Your first workout is on us</h2>
        <Link to="/free-pass" className="mt-6 inline-block rounded-sm bg-ink px-10 py-4 font-semibold text-ink-foreground">Claim Free Pass</Link>
      </section>
    </>
  );
}
