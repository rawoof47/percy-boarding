import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Reddy",
    text: "I was so nervous leaving my cat Mimi for the first time, but Percy Boarding made it so easy. She was happy, well-fed, and calm when I picked her up. Highly recommend!",
    rating: 5,
  },
  {
    name: "Arjun Sharma",
    text: "The separate room for each cat is a game changer. My cat Whiskers is very territorial and they handled him perfectly. The CCTV updates were reassuring too.",
    rating: 5,
  },
  {
    name: "Fatima Khan",
    text: "Best cat boarding in Hyderabad! The home environment is exactly what they promise. My two cats stayed for 2 weeks and came back relaxed and happy. Thank you Percy!",
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">What Cat Parents Say</h2>
        <p className="text-muted-foreground text-lg">Real stories from happy families</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={16} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <p className="font-semibold text-foreground text-sm">{t.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
