import { createFileRoute } from "@tanstack/react-router";
import g1 from "../assets/g1.jpg";
import blogSquat from "../assets/blog-squat.jpg";
import blogDiet from "../assets/blog-diet.jpg";
import blogKettlebell from "../assets/blog-kettlebell.jpg";
import blogBoxing from "../assets/blog-boxing.jpg";
import blogTrainer from "../assets/blog-trainer.jpg";
import { PageBanner, meta } from "../components/site";

export const Route = createFileRoute("/blogs")({
  head: () => meta("Blogs — Iron Pulse Fitness", "Training tips, nutrition advice and fitness stories from our coaches."),
  component: Blogs,
});

const POSTS = [
  { img: blogSquat, date: "Nov 18, 2026", title: "5 squat mistakes holding back your gains", text: "Depth, bracing and foot position — fix these and watch your numbers climb." },
  { img: blogDiet, date: "Nov 11, 2026", title: "Meal prep that works with an Indian diet", text: "Dal, rice, paneer and the portions that keep you lean without feeling starved." },
  { img: blogKettlebell, date: "Nov 04, 2026", title: "Kettlebells for fat loss: a beginner plan", text: "A simple 3-day routine that burns calories and builds real strength." },
  { img: blogBoxing, date: "Oct 21, 2026", title: "Why boxing is the ultimate cardio", text: "Footwork, power and endurance in one session." },
  { img: blogTrainer, date: "Oct 07, 2026", title: "How a personal trainer speeds up progress", text: "Accountability, form checks and tracked data make all the difference." },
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
