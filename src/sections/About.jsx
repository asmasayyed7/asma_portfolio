import { motion } from "framer-motion";

const aiStack = [
  "Python", "Pandas", "NumPy", "Scikit-learn", 
  "TensorFlow", "Machine Learning", "Data Analysis", "Jupyter"
];

const fullStack = [
  "JavaScript", "TypeScript", "React", "Tailwind CSS", 
  "Node.js", "Express.js", "MongoDB", "Firebase", 
  "REST APIs", "Git/GitHub"
];

// Pre-compute stable animation values outside component to avoid re-render jitter
const aiAnimations = aiStack.map((_, i) => ({ duration: 3.5 + (i % 3) * 0.7, delay: i * 0.15 }));
const fsAnimations = fullStack.map((_, i) => ({ duration: 3.2 + (i % 4) * 0.6, delay: i * 0.12 + 0.5 }));


export function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background py-32 border-y border-border"
    >
      {/* Soft Glow highlight */}
      <div className="absolute top-[20%] right-[0%] w-[50vw] h-[50vw] rounded-full bg-purple-glow/5 blur-[120px] pointer-events-none" />

      <div className="mx-auto w-full max-w-5xl px-6 relative z-10 flex flex-col gap-24">
        
        {/* Top: Typography Panel */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-8 text-center"
        >
          <div>
            <h2 className="text-4xl font-light leading-tight tracking-tight text-foreground sm:text-5xl lg:text-7xl font-[family-name:var(--font-display)]">
              About Me
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground text-base sm:text-lg leading-relaxed font-sans">
            <p>
              I've always been drawn to the idea of creating something from nothing.
            </p>
            <p>
              What started as curiosity became a passion for building things that people can see, use, and connect with. Whether it's a web application or an AI-powered solution, my goal is simple: create experiences that feel meaningful.
            </p>
            <p>
              Today, I focus on full-stack development and AI-powered applications, creating experiences that are both meaningful and memorable.
            </p>
            <p>
              Because the best technology doesn't just work. It connects.
            </p>
          </div>
        </motion.div>

        {/* Bottom: Integrated Tech Stack */}
        <div className="grid gap-8 lg:grid-cols-2">
          
          {/* AI / ML Group */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col h-full rounded-3xl border border-border bg-glass-bg p-8 sm:p-10 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-purple-accent/30 transition-all duration-500"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-2.5 w-2.5 rounded-full bg-purple-accent shadow-[0_0_12px_var(--purple-glow)]" />
              <h3 className="text-sm sm:text-base font-mono font-semibold tracking-widest text-foreground">
                AI/ML
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {aiStack.map((skill, i) => (
                <motion.span
                  key={skill}
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: aiAnimations[i].duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: aiAnimations[i].delay
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full border border-border bg-background/50 px-4 py-2 text-xs sm:text-sm font-mono text-muted-foreground hover:border-purple-accent hover:text-foreground hover:bg-purple-accent/10 transition-colors cursor-default shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Full Stack Group */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col h-full rounded-3xl border border-border bg-glass-bg p-8 sm:p-10 backdrop-blur-lg shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-purple-accent/30 transition-all duration-500"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-2.5 w-2.5 rounded-full bg-purple-accent shadow-[0_0_12px_var(--purple-glow)]" />
              <h3 className="text-sm sm:text-base font-mono font-semibold tracking-widest text-foreground">
                FULL STACK DEVELOPMENT
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {fullStack.map((skill, i) => (
                <motion.span
                  key={skill}
                  animate={{ y: [0, -3, 0] }}
                  transition={{
                    duration: fsAnimations[i].duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: fsAnimations[i].delay
                  }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full border border-border bg-background/50 px-4 py-2 text-xs sm:text-sm font-mono text-muted-foreground hover:border-purple-accent hover:text-foreground hover:bg-purple-accent/10 transition-colors cursor-default shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
