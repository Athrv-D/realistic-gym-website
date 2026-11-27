import { createFileRoute } from "@tanstack/react-router";
import hero from "../assets/hero.jpg";
import about from "../assets/about.jpg";
import g1 from "../assets/g1.jpg";
import g2 from "../assets/g2.jpg";
import g3 from "../assets/g3.jpg";
import g4 from "../assets/g4.jpg";
import { PageBanner, meta } from "../components/site";

export const Route = createFileRoute("/gallery")({
  head: () => meta("Gallery — Iron Pulse Fitness", "A look inside Iron Pulse Fitness: equipment, members and trainers."),
  component: Gallery,
});

const IMGS = [
  [g3, "Main gym floor"], [g4, "Squat rack"], [g2, "Boxing zone"],
  [about, "Personal training"], [g1, "Functional training"], [hero, "Free weights area"],
] as const;

function Gallery() {
  return (
    <>
      <PageBanner title="Gallery" crumb="Gallery" image={g2} />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-24 sm:grid-cols-2 lg:grid-cols-3">
        {IMGS.map(([src, alt]) => (
          <div key={alt} className="group overflow-hidden rounded-lg">
            <img src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
          </div>
        ))}
      </section>
    </>
  );
}
