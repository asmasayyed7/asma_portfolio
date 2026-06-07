import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "#home",       label: "Home"       },
  { href: "#about",      label: "About"      },
  { href: "#projects",   label: "Projects"   },
  { href: "#experience", label: "Experience" },
  { href: "#contact",    label: "Contact"    },
];

export function Navbar() {
  const [isOpen, setIsOpen]        = useState(false);
  const [scrolled, setScrolled]    = useState(false);
  const [activeSection, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);

    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.1 }
    );
    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) obs.observe(el);
    });

    return () => { window.removeEventListener("scroll", onScroll); obs.disconnect(); };
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          padding: scrolled ? "14px 32px" : "22px 32px",
          background: scrolled ? "rgba(10,7,16,0.65)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255,143,239,0.08)" : "none",
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.35)" : "none",
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 400,
              fontSize: "1.35rem",
              letterSpacing: "0.04em",
              color: "rgba(255,248,252,0.90)",
              textDecoration: "none",
              transition: "color 0.3s ease, text-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#FF8FEF";
              e.currentTarget.style.textShadow = "0 0 16px rgba(255,143,239,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255,248,252,0.90)";
              e.currentTarget.style.textShadow = "none";
            }}
          >
            Asma Sayyed
          </a>

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map(({ href, label }) => {
              const active = activeSection === href.slice(1);
              return (
                <a
                  key={href}
                  href={href}
                  className="relative py-1"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "0.62rem",
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: active ? "#FF8FEF" : "rgba(255,248,252,0.42)",
                    fontWeight: active ? 600 : 400,
                    textDecoration: "none",
                    transition: "color 0.25s ease",
                  }}
                  onMouseEnter={(e) => !active && (e.currentTarget.style.color = "rgba(255,248,252,0.85)")}
                  onMouseLeave={(e) => !active && (e.currentTarget.style.color = "rgba(255,248,252,0.42)")}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-px"
                      style={{
                        background: "linear-gradient(90deg, #FF4FD8, #FF8FEF)",
                        boxShadow: "0 0 8px rgba(255,79,216,0.6)",
                      }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
            className="flex md:hidden h-9 w-9 flex-col items-center justify-center gap-[5px] transition-colors"
            style={{ color: "rgba(255,248,252,0.7)" }}
          >
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-5 bg-current" />
            <span className="h-px w-3 bg-current self-end" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center"
            style={{ background: "rgba(10,7,16,0.96)", backdropFilter: "blur(24px)" }}
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="absolute right-7 top-7 flex h-10 w-10 items-center justify-center rounded-full"
              style={{ border: "1px solid rgba(255,143,239,0.2)", color: "rgba(255,248,252,0.6)" }}
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <nav className="flex flex-col items-center gap-8">
              {navLinks.map(({ href, label }, i) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontWeight: 300,
                    fontSize: "2.2rem",
                    letterSpacing: "0.06em",
                    color: activeSection === href.slice(1) ? "#FF8FEF" : "rgba(255,248,252,0.65)",
                    textDecoration: "none",
                  }}
                >
                  {label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
