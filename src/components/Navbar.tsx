import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import logo from "../assets/e77ccde1-d8e8-4832-ab7d-c6d19fb36a6a.png";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Why Us", href: "#why-us" },
  { name: "Gallery", href: "#gallery" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

const PHONE = "+919700305050";
const WHATSAPP = "https://wa.me/919700305050";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#about");

  // Shrink/elevate on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the link for the section currently in view
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry with highest intersection ratio that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(`#${visible.target.id}`);
      },
      {
        // Trigger when section is roughly in the middle of the viewport
        rootMargin: "-40% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-[0_4px_20px_-8px_hsl(var(--primary)/0.2)] border-b border-border/60"
          : "bg-background/90 backdrop-blur-sm border-b border-border/40"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo — no circle/ring */}
          <a href="#" className="flex items-center gap-3 group">
            <img
              src={logo}
              alt="Percy Boarding"
              className={`transition-all duration-300 ${
                scrolled ? "h-10 w-10" : "h-12 w-12"
              } object-contain`}
            />
            <span className="font-serif text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Percy Boarding
              <span className="ml-2 text-accent">🐾</span>
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => setActive(link.href)}
                    className={`relative py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-primary"
                        : "text-foreground/80 hover:text-primary"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                    {/* hover underline */}
                    <span
                      aria-hidden
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-300 ${
                        isActive ? "w-0" : "w-0 hover:w-full"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-secondary/70 border border-border text-foreground hover:bg-secondary transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4" />
              Call
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-[0_6px_20px_-6px_hsl(var(--primary)/0.6)] hover:shadow-[0_8px_24px_-6px_hsl(var(--primary)/0.7)] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-border/60"
            >
              <ul className="py-4 flex flex-col gap-1">
                {navLinks.map((link, i) => {
                  const isActive = active === link.href;
                  return (
                    <motion.li
                      key={link.name}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => {
                          setActive(link.href);
                          setOpen(false);
                        }}
                        className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-secondary text-primary"
                            : "text-foreground/80 hover:bg-secondary hover:text-primary"
                        }`}
                      >
                        {link.name}
                      </a>
                    </motion.li>
                  );
                })}
                <li className="flex gap-2 pt-3 px-3">
                  <a
                    href={`tel:${PHONE}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-secondary/70 border border-border text-foreground"
                  >
                    <Phone className="w-4 h-4" /> Call
                  </a>
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r from-primary to-accent text-primary-foreground"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;
