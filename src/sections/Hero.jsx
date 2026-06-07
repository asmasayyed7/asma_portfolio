import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { GridScan } from "../components/GridScan";

/* ─────────────────── Inline SVG icons ─────────────────── */
const GithubIcon = (props) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const MailIcon = (props) => (
  <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);

/* ─────────────────── Animation variants ─────────────────── */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.5 } },
};

const slideUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1, y: 0,
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1.1, ease: "easeOut" } },
};

/* ─────────────────── Component ─────────────────── */
export function Hero() {
  /* Subtle content parallax on mouse move */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spring = { damping: 60, stiffness: 140, mass: 1.4 };
  const px = useSpring(mouseX, spring);
  const py = useSpring(mouseY, spring);
  const textX = useTransform(px, [-600, 600], [-8, 8]);
  const textY = useTransform(py, [-400, 400], [-5, 5]);

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX - window.innerWidth  / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      {/* ── 1. Tunnel ── */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <GridScan
          sensitivity={0.42}
          lineThickness={1.1}
          linesColor="#2A1040"
          gridScale={0.1}
          scanColor="#FF4FD8"
          scanOpacity={0.5}
          enablePost={true}
          bloomIntensity={0.9}
          chromaticAberration={0.003}
          noiseIntensity={0.01}
          lineJitter={0.07}
          scanGlow={0.8}
          scanSoftness={2.5}
        />
      </motion.div>

      {/* ── 2. Depth radial fog ── */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 65% 55% at 55% 50%, transparent 0%, rgba(10,7,16,0.5) 50%, rgba(10,7,16,0.95) 100%)",
        }}
      />

      {/* ── 3. Bottom fade ── */}
      <div className="absolute inset-x-0 bottom-0 h-48 z-[2] pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--background), transparent)" }}
      />



      {/* ── 5. Left-aligned editorial content ── */}
      <motion.div
        style={{ x: textX, y: textY }}
        className="relative z-20 w-full max-w-7xl mx-auto px-8 sm:px-16 lg:px-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start max-w-2xl"
        >

          {/* ── Label row: accent line + PORTFOLIO 2025 ── */}
          <motion.div variants={slideUp} className="flex items-center gap-3 mb-7">
            {/* Gradient accent line */}
            <div
              className="h-[1px] w-10 flex-shrink-0"
              style={{ background: "linear-gradient(90deg, #FF4FD8, #FF8FEF)" }}
            />
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.28em",
                color: "#A78FAF",
                textTransform: "uppercase",
              }}
            >
              Portfolio 2025
            </span>
          </motion.div>

          {/* ── Availability badge ── */}
          <motion.div variants={slideUp} className="mb-9">
            <div
              className="inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
              style={{
                background: "rgba(255,79,216,0.07)",
                border: "1px solid rgba(255,143,239,0.22)",
                backdropFilter: "blur(10px)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.22em",
                color: "#D8B4FE",
                textTransform: "uppercase",
              }}
            >
              <span
                className="badge-dot h-1.5 w-1.5 rounded-full flex-shrink-0"
                style={{
                  background: "#FF4FD8",
                  boxShadow: "0 0 6px rgba(255,79,216,0.8)",
                }}
              />
              Available for Opportunities
            </div>
          </motion.div>

          {/* ── Name: ASMA ── */}
          <motion.div variants={slideUp} className="leading-none">
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300,
                fontSize: "clamp(3.8rem, 9vw, 7.5rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "#FFF8FC",
                display: "block",
                textShadow: "0 0 80px rgba(255,143,239,0.2), 0 2px 8px rgba(0,0,0,0.6)",
              }}
            >
              Asma
            </span>
          </motion.div>

          {/* ── Name: SAYYED ── */}
          <motion.div variants={slideUp} className="leading-none mb-9">
            <span
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontWeight: 300,
                fontStyle: "italic",
                fontSize: "clamp(3.8rem, 9vw, 7.5rem)",
                lineHeight: 0.92,
                letterSpacing: "-0.02em",
                color: "#D8B4FE",
                opacity: 0.62,
                display: "block",
                textShadow: "0 0 60px rgba(192,132,252,0.25), 0 2px 8px rgba(0,0,0,0.5)",
              }}
            >
              Sayyed
            </span>
          </motion.div>

          {/* ── Divider ── */}
          <motion.div variants={fadeIn} className="mb-7">
            <div
              className="h-px"
              style={{
                width: "48px",
                background: "rgba(255,143,239,0.35)",
                boxShadow: "0 0 8px rgba(255,143,239,0.4)",
              }}
            />
          </motion.div>

          {/* ── Tagline ── */}
          <motion.p
            variants={slideUp}
            className="mb-10"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#D8D2E3",
              opacity: 0.62,
              lineHeight: 1.8,
            }}
          >
            Crafted with logic&nbsp;&nbsp;·&nbsp;&nbsp;Designed with elegance
          </motion.p>

          {/* ── Buttons ── */}
          <motion.div
            variants={slideUp}
            className="flex flex-wrap items-center gap-4 mb-12"
          >
            {/* Primary */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-8 py-3 text-white"
              style={{
                background: "linear-gradient(135deg, #FF4FD8 0%, #FF8FEF 100%)",
                boxShadow: "0 0 22px rgba(255,79,216,0.25), 0 4px 14px rgba(0,0,0,0.35)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 40px rgba(255,79,216,0.45), 0 8px 20px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 0 22px rgba(255,79,216,0.25), 0 4px 14px rgba(0,0,0,0.35)";
              }}
            >
              {/* shimmer */}
              <span
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out pointer-events-none"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)" }}
              />
              Enter Portfolio
              <span className="transition-transform group-hover:translate-x-1 duration-300">→</span>
            </motion.a>

            {/* Secondary */}
            <motion.a
              href="/resume.pdf"
              download
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="inline-flex items-center gap-2 rounded-full px-8 py-3"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,143,239,0.35)",
                backdropFilter: "blur(14px)",
                color: "rgba(255,248,252,0.75)",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                fontWeight: 500,
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,79,216,0.55)";
                e.currentTarget.style.boxShadow   = "0 0 18px rgba(255,79,216,0.18)";
                e.currentTarget.style.color        = "#FFF8FC";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,143,239,0.35)";
                e.currentTarget.style.boxShadow   = "none";
                e.currentTarget.style.color        = "rgba(255,248,252,0.75)";
              }}
            >
              ↓&nbsp; Resume
            </motion.a>
          </motion.div>

          {/* ── Social icons ── */}
          <motion.div variants={fadeIn} className="flex items-center gap-4">
            {[
              { href: "https://github.com/asmasayyed07", label: "GitHub",   icon: <GithubIcon   className="h-4 w-4" /> },
              { href: "https://linkedin.com/in/asmadev", label: "LinkedIn", icon: <LinkedinIcon  className="h-4 w-4" /> },
              { href: "mailto:hello@asma.dev",           label: "Email",    icon: <MailIcon      className="h-4 w-4" /> },
            ].map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,143,239,0.18)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(216,180,254,0.55)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,79,216,0.5)";
                  e.currentTarget.style.color        = "#FF8FEF";
                  e.currentTarget.style.boxShadow    = "0 0 14px rgba(255,79,216,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,143,239,0.18)";
                  e.currentTarget.style.color        = "rgba(216,180,254,0.55)";
                  e.currentTarget.style.boxShadow    = "none";
                }}
              >
                {s.icon}
              </motion.a>
            ))}
          </motion.div>

        </motion.div>
      </motion.div>

      {/* ── Page counter "01 / 05" (bottom-right) ── */}
      <motion.div
        className="absolute bottom-10 right-10 z-20 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <span
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "0.95rem",
            letterSpacing: "0.15em",
            color: "#D8B4FE",
            opacity: 0.38,
          }}
        >
          01&nbsp;/&nbsp;05
        </span>
      </motion.div>

      {/* ── Scroll indicator (bottom-center) ── */}
      <motion.a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
        style={{ color: "rgba(216,180,254,0.35)" }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-10 w-6 items-start justify-center rounded-full p-2"
          style={{ border: "1px solid rgba(255,143,239,0.18)", background: "rgba(255,255,255,0.02)" }}
        >
          <motion.div
            className="h-2 w-0.5 rounded-full"
            style={{ background: "#FF8FEF" }}
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </motion.a>
    </section>
  );
}

export default Hero;
