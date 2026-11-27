import { createFileRoute } from "@tanstack/react-router";
import g4 from "../assets/g4.jpg";
import { PageBanner, meta } from "../components/site";
import { LeadForm } from "../components/lead-form";

export const Route = createFileRoute("/free-pass")({
  head: () => meta("Free Pass — Iron Pulse Fitness", "Claim your free trial workout at Iron Pulse Fitness."),
  component: FreePass,
});

function FreePass() {
  return (
    <>
      <PageBanner title="Free Pass" crumb="Free Pass" image={g4} />
      <section className="mx-auto grid max-w-6xl gap-14 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">Try us free for a day</h2>
          <p className="mt-5 leading-8 text-muted-foreground">Full gym access, a session with a certified trainer and a body composition check — no commitment.</p>
        </div>
        <LeadForm cta="Claim My Free Pass" withGoal />
      </section>
    </>
  );
}
