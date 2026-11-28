import { CircleCheck } from "lucide-react";
import g3 from "../assets/g3.jpg";
import g4 from "../assets/g4.jpg";
import hero from "../assets/hero.jpg";

const AMENITIES = [
  ["Gym", "Yoga", "Judo", "Karate", "Zumba", "Jiu-Jitsu", "Cross Fit", "Boot Camp", "Taekwondo", "Steam Bath", "Weight Gain", "Kick Boxing", "Group Class", "Self Defence", "Core Training", "Kiddo Training", "Diet Consultation"],
  ["Corporate Programs", "Personal Training", "Certified Trainers", "Strength Training", "Parking & Free Wifi", "Functional Training", "Pain Relief Therapy", "Injury Rehabilitation", "International Standard Equipment", "Home Fitness Training", "Wide Range of Equipment", "Lockers (Safety & Shoes)", "Student Offers", "Postnatal Workout Program", "Senior Citizen Fitness Program", "30 Days Intensive Weight Loss"],
];

export function Amenities() {
  return (
    <section aria-labelledby="amenities-title" className="bg-background py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div className="hidden min-h-0 grid-rows-3 gap-3 overflow-hidden lg:grid">
          <img src={g3} alt="Free weights and equipment at Iron Pulse Fitness" loading="lazy" className="h-full min-h-0 w-full object-cover" />
          <img src={hero} alt="Dumbbell training on the gym floor" loading="lazy" className="h-full min-h-0 w-full object-cover" />
          <img src={g4} alt="Strength training area at Iron Pulse Fitness" loading="lazy" className="h-full min-h-0 w-full object-cover" />
        </div>
        <div>
          <h2 id="amenities-title" className="text-3xl font-extrabold md:text-4xl">Full amenities for fitness fans.</h2>
          <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">Explore our range of top-tier facilities tailored to elevate your fitness journey. From state-of-the-art equipment to expert-led classes, we’ve got everything you need to achieve your goals.</p>
          <div className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {AMENITIES.map((column, index) => (
              <ul key={index} className="space-y-3">
                {column.map((amenity) => (
                  <li key={amenity} className="flex items-start gap-3 text-sm font-semibold leading-6 md:text-base">
                    <CircleCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                    <span>{amenity}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}