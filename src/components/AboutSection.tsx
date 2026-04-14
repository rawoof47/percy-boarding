import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const AboutSection = () => (
  <section id="about" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-soft-peach mb-6">
          <Heart className="text-primary" size={24} />
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-6">
          We Treat Your Cats Like Family
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Percy Boarding was born from a deep love for cats. We understand the anxiety of 
          leaving your furry companion behind — that's why we created a home away from home. 
          Every cat gets their own private space, fresh meals, clean litter, and endless love. 
          No cages. No stress. Just warmth, comfort, and the gentle care your cat deserves.
        </p>
      </motion.div>
    </div>
  </section>
);

export default AboutSection;
