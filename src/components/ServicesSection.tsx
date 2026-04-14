import { motion } from "framer-motion";
import {
  Moon,
  Home,
  DoorOpen,
  Camera,
  UtensilsCrossed,
  Truck,
  Heart,
  CalendarDays,
  Users,
  Stethoscope,
  Sparkles,
  PawPrint,
} from "lucide-react";

const services = [
  {
    icon: Moon,
    title: "Overnight Boarding",
    desc: "Comfortable stays from 1 day up to 1 month",
  },
  {
    icon: CalendarDays,
    title: "Short & Long-Term Pet Boarding",
    desc: "Flexible booking options for all durations",
  },
  {
    icon: Users,
    title: "Pet Sitting Services",
    desc: "At-home care when your pet needs familiar surroundings",
  },
  {
    icon: Home,
    title: "Daycare Services for Pets",
    desc: "Safe and engaging daytime care for your pets",
  },
  {
    icon: Sparkles,
    title: "Professional Grooming Services",
    desc: "Complete grooming to keep your pet clean and healthy",
  },
  {
    icon: Stethoscope,
    title: "Vet Consultation Support",
    desc: "On-call and scheduled veterinary assistance",
  },
  {
    icon: PawPrint,
    title: "Litter Training Assistance",
    desc: "Help your pet build proper litter habits",
  },
  {
    icon: PawPrint,
    title: "Potty Training Guidance",
    desc: "Training support for better hygiene habits",
  },
  {
    icon: Truck,
    title: "Pickup & Drop Service",
    desc: "Convenient transport service for your pet",
  },
  {
    icon: Heart,
    title: "Personalized Pet Care",
    desc: "Care based on each pet’s behavior and needs",
  },
  {
    icon: Camera,
    title: "Daily Updates",
    desc: "Photos and videos sent to pet parents regularly",
  },
  {
    icon: Home,
    title: "Stress-Free Home Environment",
    desc: "Cage-free, calm and comfortable living space",
  },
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
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          Our Services
        </h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Complete care solutions for your pets — safe, loving, and professional.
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
            <h3 className="font-heading text-xl text-foreground mb-2">
              {s.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {s.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;