import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917989607521?text=Hi%20Percy%20Boarding!%20I%20would%20like%20to%20inquire%20about%20cat%20boarding.";
const PHONE_URL = "tel:+917989607521";

const ContactSection = () => (
  <section id="contact" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">Get In Touch</h2>
        <p className="text-muted-foreground text-lg mb-10">
          Ready to book? Reach out to us — we're happy to help!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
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
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-border px-8 py-4 text-base font-bold text-foreground hover:bg-muted transition-colors"
          >
            <Phone size={20} />
            +91 79896 07521
          </a>
        </div>

        <div className="flex items-start justify-center gap-3 text-muted-foreground">
          <MapPin size={20} className="flex-shrink-0 mt-0.5" />
          <p className="text-sm text-left">
            Vivekananda Colony, Santosh Nagar, Gudimalkapur,<br />
            Hyderabad, Telangana — 500006
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;
