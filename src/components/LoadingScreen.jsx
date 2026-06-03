import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BOOT_LOGS = [
  "INITIALIZING QUANTUM NODE LAYER...",
  "ESTABLISHING SECURE PROTOCOLS...",
  "COMPILING GLOW SHADERS...",
  "PARSING BENTO GRID ARCHITECTURE...",
  "LOADING WEBGL SCENE RENDERERS...",
  "DECRYPTING PORTFOLIO STRUCTURE...",
  "SYSTEM STABLE. REDIRECTING..."
];

export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    // Log increments
    const logInterval = setInterval(() => {
      setLogIndex((prev) => (prev < BOOT_LOGS.length - 1 ? prev + 1 : prev));
    }, 450);

    // Progress percentage increments
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          clearInterval(logInterval);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(() => onComplete?.(), 600); // Wait for transition
          }, 400);
          return 100;
        }
        // Random progressive jumps
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 80);

    return () => {
      clearInterval(timer);
      clearInterval(logInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 z-9999 flex flex-col items-center justify-center bg-black overflow-hidden"
          exit={{
            y: "-100vh",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
          }}
        >
          {/* Cyberpunk Scanlines */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,_rgba(0,0,0,0.25)_50%),_linear-gradient(90deg,_rgba(255,0,0,0.06),_rgba(0,255,0,0.02),_rgba(0,0,255,0.06))] bg-[size:100%_4px,_6px_100%]" />

          {/* Loading Container */}
          <div className="relative z-10 w-full max-w-md px-6">
            {/* Header branding */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 text-center font-mono text-xs tracking-[0.4em] text-purple-accent/60"
            >
              [ ASMA.DEV // INTRUSION_DETECTOR ]
            </motion.div>

            {/* Main Percentage Counter */}
            <div className="flex items-baseline justify-between font-mono mb-2">
              <span className="text-sm font-semibold tracking-wider text-muted-foreground">BOOT_SEQUENCE</span>
              <span className="text-3xl font-extralight tracking-tighter text-purple-accent">{progress}%</span>
            </div>

            {/* Futuristic progress bar wrapper */}
            <div className="relative h-[2px] w-full bg-white/5 rounded-full overflow-hidden mb-6">
              <motion.div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-purple-accent to-purple-glow shadow-[0_0_12px_var(--purple-glow)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            {/* Terminal bootscreen logs */}
            <div className="h-16 font-mono text-[10px] text-left leading-relaxed text-muted-foreground/80 overflow-hidden">
              {BOOT_LOGS.slice(0, logIndex + 1).map((log, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-purple-accent">&gt;</span>
                  <span className={index === logIndex ? "text-foreground font-semibold" : ""}>{log}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Glowing bottom accent */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60%] h-[150px] bg-purple-glow/5 rounded-full blur-[100px] pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
