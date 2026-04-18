import { motion } from "framer-motion";
import { MessageCircle, Phone, MapPin, Instagram } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919700305050?text=Hi%20Percy%20Boarding!%20I%20would%20like%20to%20inquire%20about%20cat%20boarding.";

const PHONE_URL = "tel:+919700305050";

const INSTAGRAM_URL =
  "https://www.instagram.com/percy_boarding?igsh=OHA4dGpoZG96MGd2";

// ✅ GOOGLE MAP LINKS
const LOCATION_1 =
  "https://www.google.com/maps/search/?api=1&query=The+NEST+Pet+Boarding+Alekhya+Heights+MIGH+Colony+Mehdipatnam+Hyderabad";

const LOCATION_2 =
  "https://www.google.com/maps/search/?api=1&query=Percy+Boarding+Golden+Heights+LIC+Colony+Mehdipatnam+Hyderabad+500028";

const ContactSection = () => (
  <section id="contact" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          Get In Touch
        </h2>

        <p className="text-muted-foreground text-lg mb-2">
          Ready to book? Reach out to us — we're happy to help!
        </p>

        <p className="text-sm text-muted-foreground mb-10">
          Branches: Across Hyderabad
        </p>

        {/* CONTACT BUTTONS */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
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
            +91 9700305050
          </a>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-pink-500 px-8 py-4 text-base font-bold text-white hover:bg-pink-600 transition-colors shadow-lg"
          >
            <Instagram size={20} />
            Instagram
          </a>
        </div>

        {/* LOCATIONS */}
        <div className="flex flex-col gap-4 items-center text-muted-foreground">
          
          {/* LOCATION 1 */}
          <a
            href={LOCATION_1}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-left max-w-md hover:text-primary transition-colors cursor-pointer"
          >
            <MapPin size={20} className="flex-shrink-0 mt-0.5" />
            <p>
              The NEST Pet Boarding, Alekhya Heights, MIGH Colony,
              Mehdipatnam, Hyderabad, Telangana.
            </p>
          </a>

          {/* LOCATION 2 */}
          <a
            href={LOCATION_2}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 text-sm text-left max-w-md hover:text-primary transition-colors cursor-pointer"
          >
            <MapPin size={20} className="flex-shrink-0 mt-0.5" />
            <p>
              Percy Boarding, Golden Heights, LIC Colony,
              Mehdipatnam, Hyderabad, Telangana, 500028.
            </p>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;