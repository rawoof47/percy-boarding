import { motion } from "framer-motion";

import gallery1 from "@/assets/gallery-1.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import gallery4 from "@/assets/gallery-4.jpg";
import gallery5 from "@/assets/gallery-5.jpg";
import gallery6 from "@/assets/gallery-6.jpg";
import gallery7 from "@/assets/gallery-7.jpg";
import gallery8 from "@/assets/gallery-8.jpg";

const images = [
  { src: gallery1, alt: "Cozy cat boarding room with soft bedding" },
  { src: gallery2, alt: "Cats playing together in a safe indoor environment" },
  { src: gallery3, alt: "A cat sleeping peacefully on a warm blanket" },
  { src: gallery4, alt: "A cat being lovingly cared for" },
  { src: gallery5, alt: "Cats relaxing in a calm home environment" },
  { src: gallery6, alt: "Play area for cats in boarding facility" },
  { src: gallery7, alt: "Clean and hygienic cat boarding space" },
  { src: gallery8, alt: "Happy cats enjoying their stay" },
];

const GallerySection = () => (
  <section id="gallery" className="py-20 bg-card">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          A Peek Inside
        </h2>
        <p className="text-muted-foreground text-lg">
          Where your pet will feel right at home
        </p>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="overflow-hidden rounded-2xl aspect-square"
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default GallerySection;