import { createFileRoute } from "@tanstack/react-router";
import about from "../assets/about.jpg";
import g1 from "../assets/g1.jpg";
import g2 from "../assets/g2.jpg";
import g4 from "../assets/g4.jpg";
import { PageBanner, meta } from "../components/site";

export const Route = createFileRoute("/blogs")({
  head: () => meta("Blogs — Iron Pulse Fitness", "Training tips, nutrition advice and fitness stories from our coaches."),
  component: Blogs,
});

const POSTS = [
  { img: g4, date: "Nov 18, 2026", title: "5 squat mistakes holding back your gains", text: "Depth, bracing and foot position — fix these and watch your numbers climb." },
  { img: g1, date: "Nov 04, 2026", title: "Kettlebells for fat loss: a beginner plan", text: "A simple 3-day routine that burns calories and builds real strength." },
  { img: g2, date: "Oct 21, 2026", title: "Why boxing is the ultimate cardio", text: "Footwork, power and endurance in one session." },
  { img: about, date: "Oct 07, 2026", title: "How a personal trainer speeds up progress", text: "Accountability, form checks and tracked data make all the difference." },
];

function Blogs() {
  return (
    <>
      <PageBanner title="Blogs" crumb="Blogs" image={g1} />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-24 md:grid-cols-2">
        {POSTS.map((p) => (
          <article key={p.title} className="overflow-hidden rounded-lg border bg-card shadow-sm">
            <img src={p.img} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-widest text-primary">{p.date}</p>
              <h3 className="mt-2 text-xl font-bold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
