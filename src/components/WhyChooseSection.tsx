import { motion } from "framer-motion";
import {
  ShieldCheck,
  Camera,
  DoorOpen,
  Truck,
  Scissors,
  Store,
  Cat,
  Dog,
  Bird,
  Rabbit,
  Fish,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Cage-Free Environment",
    desc: "Your pet roams freely in a safe, home-like space — no cages, ever.",
  },
  {
    icon: Camera,
    title: "CCTV Monitored",
    desc: "Round-the-clock surveillance so you can rest easy knowing your pet is safe.",
  },
  {
    icon: DoorOpen,
    title: "Separate Room For Every Pet",
    desc: "Every pet (Cats, Dogs, Birds & Fishes) gets their own private room for comfort and privacy.",
  },
  {
    icon: Truck,
    title: "Pick-up & Drop Service",
    desc: "We'll pick up and drop off your pet right at your doorstep.",
  },
  {
    icon: Scissors,
    title: "In-House Grooming",
    desc: "Professional grooming services available inside the facility for your pet’s hygiene and comfort.",
  },
  {
    icon: Store,
    title: "In-House Store",
    desc: "All essential pet supplies and food items available on-site for convenience.",
  },
];

const pets = [
  { icon: Cat, title: "Cats" },
  { icon: Dog, title: "Dogs" },
  { icon: Bird, title: "Birds" },
  { icon: Rabbit, title: "Rabbits" },
  { icon: Fish, title: "Fishes" },
];

const WhyChooseSection = () => (
  <section id="why-us" className="py-20 bg-background">
    <div className="container mx-auto px-4">

      {/* MAIN SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          Why Choose Percy Boarding?
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Because your pet deserves the very best
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex gap-5 items-start"
          >
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-soft-peach flex items-center justify-center">
              <r.icon className="text-primary" size={24} />
            </div>
            <div>
              <h3 className="font-heading text-lg text-foreground mb-1">
                {r.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {r.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* NEW PETS SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          Pets We Take Care Of
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Loving care for all kinds of companions
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 max-w-4xl mx-auto">
        {pets.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl border border-border hover:shadow-md transition"
          >
            <p.icon className="text-primary mb-2" size={28} />
            <p className="text-foreground font-medium">{p.title}</p>
          </motion.div>
        ))}
      </div>

    </div>
  </section>
);

export default WhyChooseSection;