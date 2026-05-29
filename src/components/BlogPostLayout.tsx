import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock, Calendar } from "lucide-react";

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "conclusion"; text: string };

export interface BlogPostLayoutProps {
  title: string;
  category: string;
  date: string;
  image: string;
  content: BlogBlock[];
  readTime?: string;
}

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const estimateReadTime = (content: BlogBlock[]) => {
  const words = content
    .map((b) => b.text)
    .join(" ")
    .trim()
    .split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
};

const BlogPostLayout = ({
  title,
  category,
  date,
  image,
  content,
  readTime,
}: BlogPostLayoutProps) => {
  const minutes = readTime ?? estimateReadTime(content);
  const paragraphs = content.filter((b) => b.type === "p" || b.type === "h2");
  const conclusion = content.find((b) => b.type === "conclusion");

  return (
    <article className="relative bg-background">
      {/* Ambient gradient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,_hsl(var(--accent)/0.18),transparent_60%)]"
      />

      <div className="relative container mx-auto px-4 pt-10 pb-24 sm:pt-14 sm:pb-32">
        {/* Back link */}
        <div className="max-w-3xl mx-auto">
          <Link
            to="/#blog"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
          >
            <span className="grid place-items-center w-8 h-8 rounded-full border border-border bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:bg-primary/10">
              <ArrowLeft className="w-4 h-4" />
            </span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <motion.header
          {...fadeUp}
          className="max-w-3xl mx-auto mt-10 text-center"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {category}
          </span>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.1] tracking-tight mt-6 text-balance">
            {title}
          </h1>

          <div className="mt-6 flex items-center justify-center gap-5 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {date}
            </span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {minutes}
            </span>
          </div>
        </motion.header>

        {/* Hero image */}
        <motion.div
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="max-w-5xl mx-auto mt-12 sm:mt-16"
        >
          <div className="group relative overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_hsl(var(--foreground)/0.25)] ring-1 ring-border/60">
            <img
              src={image}
              alt={title}
              className="aspect-[16/9] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent" />
          </div>
        </motion.div>

        {/* Body */}
        <div className="max-w-3xl mx-auto mt-16 sm:mt-20 grid grid-cols-1 lg:grid-cols-[1fr] gap-12">
          <motion.div {...fadeUp} className="space-y-7">
            {paragraphs.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={i}
                    className="font-heading text-2xl sm:text-3xl text-foreground tracking-tight pt-6 scroll-mt-24"
                  >
                    <span className="inline-block relative">
                      {block.text}
                      <span className="absolute -left-5 top-1/2 -translate-y-1/2 hidden sm:block w-1.5 h-6 rounded-full bg-gradient-to-b from-primary to-accent" />
                    </span>
                  </h2>
                );
              }

              const isLead = i === 0;
              return (
                <p
                  key={i}
                  className={
                    isLead
                      ? "text-foreground/90 text-lg sm:text-xl leading-relaxed font-medium first-letter:font-heading first-letter:text-5xl first-letter:font-bold first-letter:text-primary first-letter:mr-2 first-letter:float-left first-letter:leading-none first-letter:mt-1"
                      : "text-muted-foreground text-base sm:text-lg leading-relaxed"
                  }
                >
                  {block.text}
                </p>
              );
            })}

            {conclusion && conclusion.type === "conclusion" && (
              <motion.div
                {...fadeUp}
                className="relative mt-12 overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-card via-card to-secondary/40 p-8 sm:p-10 shadow-sm"
              >
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-accent/30 blur-3xl"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
                    <span className="w-6 h-px bg-primary" />
                    In Closing
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl text-foreground mt-3">
                    Conclusion
                  </h3>
                  <p className="text-muted-foreground text-base sm:text-lg leading-relaxed mt-4">
                    {conclusion.text}
                  </p>
                </div>
              </motion.div>
            )}

            {/* Footer CTA */}
            <motion.div
              {...fadeUp}
              className="mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-10 border-t border-border/70"
            >
              <p className="text-sm text-muted-foreground">
                Enjoyed this read? Explore more stories from our blog.
              </p>
              <Link
                to="/#blog"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-sm hover:shadow-md hover:translate-y-[-1px] transition-all"
              >
                More articles
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </article>
  );
};

export default BlogPostLayout;
