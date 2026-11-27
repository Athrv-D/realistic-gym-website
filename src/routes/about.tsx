import { createFileRoute } from "@tanstack/react-router";
import about from "../assets/about.jpg";
import g3 from "../assets/g3.jpg";
import { GYM, PageBanner, SectionTitle, meta } from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About Us — Iron Pulse Fitness", "Our story, mission and the certified trainers behind Iron Pulse Fitness."),
  component: About,
});

const STATS = [["14+", "Years"], ["3", "Branches"], ["25+", "Trainers"], ["5000+", "Members"]];

function About() {
  return (
    <>
      <PageBanner title="About Us" crumb="About" image={g3} />
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 lg:grid-cols-2">
        <img src={about} alt="Trainer coaching a member" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-primary">Since {GYM.since}</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">More than a gym</h2>
          <p className="mt-6 leading-8 text-muted-foreground">Founded with a mission to fight lifestyle diseases, {GYM.full} combines modern equipment, certified coaches and data-driven programs so every member trains with purpose.</p>
          <p className="mt-4 leading-8 text-muted-foreground">From your first session to your next personal record, our team plans your training and nutrition around your goals.</p>
        </div>
      </section>
      <section className="bg-ink py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-5 text-center md:grid-cols-4">
          {STATS.map(([n, l]) => (
            <div key={l}><p className="font-display text-5xl font-extrabold text-primary">{n}</p><p className="mt-2 uppercase tracking-widest text-ink-foreground">{l}</p></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-5 py-24">
        <SectionTitle eyebrow="Our Mission" title="Health for every body" />
        <p className="mx-auto mt-6 max-w-3xl text-center leading-8 text-muted-foreground">We promote awareness and best health practices so our community lives stronger, longer and better.</p>
      </section>
    </>
  );
}
