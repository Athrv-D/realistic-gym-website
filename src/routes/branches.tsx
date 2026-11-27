import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone } from "lucide-react";
import g1 from "../assets/g1.jpg";
import g3 from "../assets/g3.jpg";
import g4 from "../assets/g4.jpg";
import { GYM, PageBanner, meta } from "../components/site";

export const Route = createFileRoute("/branches")({
  head: () => meta("Branches — Iron Pulse Fitness", "Find an Iron Pulse Fitness branch near you."),
  component: Branches,
});

const BRANCHES = [
  { name: "Anna Nagar", addr: "2nd Avenue, Anna Nagar, Chennai", img: g3 },
  { name: "Velachery", addr: "100 Feet Road, Velachery, Chennai", img: g4 },
  { name: "T. Nagar", addr: "Usman Road, T. Nagar, Chennai", img: g1 },
];

function Branches() {
  return (
    <>
      <PageBanner title="Our Branches" crumb="Branches" image={g4} />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-24 md:grid-cols-3">
        {BRANCHES.map((b) => (
          <article key={b.name} className="overflow-hidden rounded-lg border bg-card shadow-sm">
            <img src={b.img} alt={`${b.name} branch`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="p-6">
              <h3 className="text-xl font-bold">{GYM.name} — {b.name}</h3>
              <p className="mt-3 flex gap-2 text-sm text-muted-foreground"><MapPin className="size-4 shrink-0 text-primary" />{b.addr}</p>
              <p className="mt-2 flex gap-2 text-sm text-muted-foreground"><Phone className="size-4 text-primary" />{GYM.phone}</p>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
