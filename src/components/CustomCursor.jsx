import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Setup motion values for high-performance hardware-accelerated tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth trailing spring settings
  const springConfig = { damping: 30, stiffness: 280, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      // Find closest interactive element
      const target = e.target;
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest('[role="button"]') ||
        target.classList.contains("interactive-hover");

      setIsHovered(!!isInteractive);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Glow Ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-9999 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-accent/40 bg-purple-accent/5"
        style={{
          x: cursorX,
          y: cursorY,
          scale: isHovered ? 1.8 : 1,
          borderColor: isHovered ? "var(--purple-glow)" : "rgba(168, 85, 247, 0.4)",
          boxShadow: isHovered ? "0 0 16px var(--purple-glow)" : "none",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      />
      {/* Inner Pinpoint Dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-9999 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-accent"
        style={{
          x: mouseX,
          y: mouseY,
          scale: isHovered ? 0.4 : 1,
          backgroundColor: isHovered ? "var(--purple-glow)" : "var(--purple-accent)",
        }}
      />
    </>
  );
}
