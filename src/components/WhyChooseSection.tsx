import { motion } from "framer-motion";
import { ShieldCheck, Camera, DoorOpen, Truck } from "lucide-react";

const reasons = [
  { icon: ShieldCheck, title: "Cage-Free Environment", desc: "Your cat roams freely in a safe, home-like space — no cages, ever." },
  { icon: Camera, title: "CCTV Monitored", desc: "Round-the-clock surveillance so you can rest easy knowing your cat is safe." },
  { icon: DoorOpen, title: "Separate Room Per Cat", desc: "Every cat gets their own private room for comfort and privacy." },
  { icon: Truck, title: "Pick-up & Drop Service", desc: "We'll pick up and drop off your cat right at your doorstep." },
];

const WhyChooseSection = () => (
  <section id="why-us" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">Why Choose Percy Boarding?</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Because your cat deserves the very best
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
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
              <h3 className="font-heading text-lg text-foreground mb-1">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseSection;
