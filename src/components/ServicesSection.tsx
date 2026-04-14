import { motion } from "framer-motion";
import { Moon, Home, DoorOpen, Camera, UtensilsCrossed, Truck } from "lucide-react";

const services = [
  { icon: Moon, title: "Overnight Boarding", desc: "Comfortable stays from 1 day up to 1 month" },
  { icon: Home, title: "Cage-Free Living", desc: "No cages — just a cozy, stress-free home environment" },
  { icon: DoorOpen, title: "Private Rooms", desc: "Each cat gets their own separate, clean room" },
  { icon: Camera, title: "CCTV Monitoring", desc: "24/7 surveillance for complete peace of mind" },
  { icon: UtensilsCrossed, title: "Feeding & Daily Care", desc: "Fresh meals, clean litter, and regular grooming" },
  { icon: Truck, title: "Pick-up & Drop-off", desc: "Convenient transport service for your cat" },
];

const ServicesSection = () => (
  <section id="services" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">Our Services</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Everything your cat needs for a happy, safe stay
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-background rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-border"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-soft-peach mb-5">
              <s.icon className="text-primary" size={22} />
            </div>
            <h3 className="font-heading text-xl text-foreground mb-2">{s.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
