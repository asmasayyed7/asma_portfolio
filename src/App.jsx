import { useState } from "react";
import { ReactLenis } from "lenis/react";
import { motion, useScroll, useSpring } from "framer-motion";
import "lenis/dist/lenis.css";

// Components
import { LoadingScreen } from "./components/LoadingScreen";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";

// Sections
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Projects } from "./sections/Projects";
import { Experience } from "./sections/Experience";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <ReactLenis root options={{ lerp: 0.08, duration: 1.2 }}>
      {/* 1. Custom Futuristic Cursor */}
      <CustomCursor />

      {/* 2. Cinematic Boot Loader */}
      <LoadingScreen onComplete={() => setLoading(false)} />

      {/* 3. Scroll Progress Bar */}
      {!loading && (
        <motion.div
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-accent to-purple-glow origin-left z-[9998] shadow-[0_0_8px_var(--purple-glow)]"
          style={{ scaleX }}
        />
      )}

      {/* 4. Core Application Layout */}
      <div
        className={`min-h-screen bg-background transition-opacity duration-1000 ${
          loading ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        {/* Grain overlay */}
        <div className="noise-overlay" />

        {/* Global Navigation */}
        <Navbar />

        {/* Portfolio Sections */}
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;
export { App };
