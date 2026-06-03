import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { GridScan } from "../components/GridScan";

const GithubIcon = (props) => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);


export function Hero() {
  // Mouse coordinates for interactive parallax spheres
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 200, mass: 1 };
  const parallaxX = useSpring(mouseX, springConfig);
  const parallaxY = useSpring(mouseY, springConfig);

  // Parallax layers mapped to different intensities
  const layer1X = useTransform(parallaxX, [-500, 500], [-30, 30]);
  const layer1Y = useTransform(parallaxY, [-500, 500], [-30, 30]);
  
  const layer2X = useTransform(parallaxX, [-500, 500], [50, -50]);
  const layer2Y = useTransform(parallaxY, [-500, 500], [50, -50]);

  const layer3X = useTransform(parallaxX, [-500, 500], [-15, 15]);
  const layer3Y = useTransform(parallaxY, [-500, 500], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize center as 0,0
      const x = e.clientX - window.innerWidth / 2;
      const y = e.clientY - window.innerHeight / 2;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background"
    >
      {/* 1. Interactive GridScan Background */}
      <div className="absolute inset-0 z-0 opacity-70">
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#2F293A"
          gridScale={0.1}
          scanColor="#FF9FFC"
          scanOpacity={0.4}
          enablePost={true}
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
          lineJitter={0.1}
          scanGlow={0.5}
          scanSoftness={2}
        />
      </div>

      {/* 2. Ambient Lighting Glow Blobs */}
      <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none z-[1]" />
      <div className="absolute bottom-[10%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-purple-accent/5 blur-[140px] pointer-events-none z-[1]" />

      {/* 3. Dark Overlay Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background z-[1] pointer-events-none" />

      {/* 4. Layered 3D-Inspired Parallax Spheres (Removed for cleaner look) */}

      {/* 5. Main Hero Content */}
      <div className="relative z-20 px-6 text-center max-w-5xl mx-auto">
        
        {/* Cinematic Animated Name & Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
          className="space-y-6"
        >
          <h1 className="text-6xl sm:text-8xl lg:text-[10rem] font-light tracking-wide text-foreground font-[family-name:var(--font-display)] leading-none drop-shadow-sm">
            Asma Sayyed
          </h1>
          <h2 className="text-lg sm:text-2xl font-light italic text-muted-foreground/80 tracking-wide font-sans mt-8">
            Intelligent systems. Elegant experiences.
          </h2>
        </motion.div>


        {/* Buttons / CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-accent to-purple-glow px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-purple-glow/35 hover:scale-105"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-8 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-purple-accent hover:shadow-[0_0_15px_rgba(168,85,247,0.15)]"
          >
            Get in Touch
          </a>
          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-purple-accent/60 hover:shadow-[0_0_15px_rgba(168,85,247,0.1)]"
          >
            <Download className="h-4 w-4 text-purple-accent" />
            Resume
          </a>
        </motion.div>

        {/* Social Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 flex items-center justify-center gap-6"
        >
          <a
            href="https://github.com/asmasayyed07"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-white transition-colors hover:scale-110 duration-200"
            aria-label="GitHub"
          >
            <GithubIcon className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/asmadev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-white transition-colors hover:scale-110 duration-200"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-5 w-5" />
          </a>
        </motion.div>
      </div>

      {/* 6. Mouse-Wheel Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <a
          href="#about"
          className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-2 hover:border-purple-accent transition-colors"
        >
          <motion.div
            className="h-2 w-1 rounded-full bg-purple-accent"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </a>
      </motion.div>
    </section>
  );
}
export default Hero;
