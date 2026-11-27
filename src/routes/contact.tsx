import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import g3 from "../assets/g3.jpg";
import { GYM, PageBanner, meta } from "../components/site";
import { LeadForm } from "../components/lead-form";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — Iron Pulse Fitness", "Call, email or visit Iron Pulse Fitness. We're open 7 days a week."),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageBanner title="Contact Us" crumb="Contact" image={g3} />
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold md:text-4xl">Get in touch</h2>
          <div className="mt-8 space-y-5">
            <p className="flex gap-3"><Phone className="text-primary" />{GYM.phone}</p>
            <p className="flex gap-3"><Mail className="text-primary" />{GYM.email}</p>
            <p className="flex gap-3"><MapPin className="text-primary" />2nd Avenue, Anna Nagar, Chennai</p>
            {GYM.hours.map((h) => <p key={h} className="flex gap-3"><Clock className="text-primary" />{h}</p>)}
          </div>
        </div>
        <LeadForm cta="Send Message" />
      </section>
    </>
  );
}
