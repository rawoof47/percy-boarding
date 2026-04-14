import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import heroCat from "@/assets/hero-cat.jpg";

const WHATSAPP_URL = "https://wa.me/917989607521?text=Hi%20Percy%20Boarding!%20I%20would%20like%20to%20inquire%20about%20cat%20boarding.";
const PHONE_URL = "tel:+917989607521";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center pt-20">
    <div className="absolute inset-0 z-0">
      <img
        src={heroCat}
        alt="A happy cat relaxing in a cozy home environment at Percy Boarding"
        width={1920}
        height={1080}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
    </div>

    <div className="container mx-auto px-4 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <span className="inline-block rounded-full bg-accent/20 px-4 py-1.5 text-sm font-medium text-warm-cream mb-6 backdrop-blur-sm border border-accent/30">
          🐱 Hyderabad's Trusted Cat Boarding
        </span>
        <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-warm-cream leading-tight mb-6">
          Safe & Loving Home for Your Cat While You're Away
        </h1>
        <p className="text-lg text-warm-cream/80 mb-8 max-w-lg font-body">
          A calm, cage-free, home-style retreat where your cat gets individual attention, 
          separate rooms, and 24/7 CCTV monitoring. Your peace of mind, guaranteed.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[hsl(142,60%,40%)] px-8 py-4 text-base font-bold text-primary-foreground hover:bg-[hsl(142,60%,35%)] transition-colors shadow-lg"
          >
            <MessageCircle size={20} />
            WhatsApp Us Now
          </a>
          <a
            href={PHONE_URL}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-warm-cream/40 px-8 py-4 text-base font-bold text-warm-cream hover:bg-warm-cream/10 transition-colors backdrop-blur-sm"
          >
            <Phone size={20} />
            Call Now
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;
