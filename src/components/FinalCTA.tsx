import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/919700305050?text=Hi%20Percy%20Boarding!%20I%20would%20like%20to%20book%20cat%20boarding.";
const PHONE_URL = "tel:+919700305050";

const FinalCTA = () => (
  <section className="py-20 bg-primary">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-primary-foreground mb-4">
          Book a Safe Stay for Your pet Today
        </h2>
        <p className="text-primary-foreground/80 text-lg mb-8">
          Don't wait — give your pet the loving, home-style care they deserve while you're away.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-foreground px-8 py-4 text-base font-bold text-primary hover:opacity-90 transition-opacity shadow-lg"
          >
            <MessageCircle size={20} />
            WhatsApp Us Now
          </a>
          <a
            href={PHONE_URL}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-primary-foreground/40 px-8 py-4 text-base font-bold text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
          >
            <Phone size={20} />
            Call Now
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FinalCTA;
