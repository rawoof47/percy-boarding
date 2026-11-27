import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// IMPORT YOUR LOCAL IMAGES
import blog1image from "@/assets/blog1image.png";
import blog2image from "@/assets/blog2image.png";
import blog3image from "@/assets/blog3image.png";
import blog4image from "@/assets/blog4image.jpeg";

const blogs = [
  {
    slug: "blog4",
    title: "Cat Care 101: The Complete Guide to Cat Care and Cat Boarding",
    category: "Cat Care",
    date: "November 27, 2026",
    excerpt:
      "Food, litter, grooming, vet visits and how to choose the right cat boarding in Hyderabad, all in one simple guide.",
    image: blog4image,
  },
  {
    slug: "blog1",
    title: "Preparing Your Pet for Overnight Boarding",
    category: "Boarding Tips",
    date: "March 12, 2025",
    excerpt:
      "A simple checklist to help your pet feel calm, safe, and at home from the very first night away.",
    image: blog1image,
  },
  {
    slug: "blog2",
    title: "Tips for Stress-Free Pet Travel",
    category: "Travel",
    date: "February 28, 2025",
    excerpt:
      "From carrier training to travel-day routines — small steps that make every journey easier for your companion.",
    image: blog2image,
  },
  {
    slug: "blog3",
    title: "Why Socialization Matters for Pets",
    category: "Behavior",
    date: "February 10, 2025",
    excerpt:
      "Well-socialized pets are happier, healthier, and more confident. Here's how to start at any age.",
    image: blog3image,
  },
] as const;

const BlogSection = () => (
  <section id="blog" className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">
          From Our Blog
        </h2>

        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Pet care tips, boarding insights, and stories to help you give your
          companion the best life.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {blogs.map((b, i) => (
          <motion.article
            key={b.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group bg-card rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
          >
            <div className="overflow-hidden">
              <Link to={`/blog/${b.slug}`} className="block">
                <img
                  src={b.image}
                  alt={b.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
            </div>

            <div className="p-6 space-y-4 flex flex-col flex-1">
              <span className="inline-block self-start px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold tracking-wide">
                {b.category}
              </span>

              <h3 className="font-heading text-xl text-foreground leading-snug">
                <Link
                  to={`/blog/${b.slug}`}
                  className="hover:text-primary transition-colors duration-300"
                >
                  {b.title}
                </Link>
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {b.excerpt}
              </p>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">
                  {b.date}
                </span>

                <Link
                  to={`/blog/${b.slug}`}
                  className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:gap-2 transition-all duration-300"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;