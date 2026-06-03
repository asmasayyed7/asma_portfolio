import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const GithubIcon = (props) => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const projects = [
  {
    id: 1,
    title: "AI Chatbot with NLP Pipeline",
    category: "AI & Machine Learning",
    year: "2025",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=2070&auto=format&fit=crop",
    tags: ["Python", "TensorFlow", "FastAPI", "NLP"],
    link: "https://github.com/asmasayyed07",
  },
  {
    id: 2,
    title: "Full-Stack E-Commerce Platform",
    category: "Full Stack Development",
    year: "2024",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop",
    tags: ["React", "Node.js", "MongoDB", "Express.js"],
    link: "https://github.com/asmasayyed07",
  },
  {
    id: 3,
    title: "Real-time Data Dashboard",
    category: "Data Engineering",
    year: "2024",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    tags: ["Python", "Pandas", "React", "REST APIs"],
    link: "https://github.com/asmasayyed07",
  },
  {
    id: 4,
    title: "ML Sentiment Analyzer",
    category: "Machine Learning",
    year: "2023",
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop",
    tags: ["Scikit-learn", "Python", "Jupyter", "NumPy"],
    link: "https://github.com/asmasayyed07",
  },
  {
    id: 5,
    title: "Community Platform Portal",
    category: "Full Stack",
    year: "2024",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    tags: ["React", "Firebase", "Tailwind CSS"],
    link: "https://github.com/asmasayyed07",
  },
  {
    id: 6,
    title: "Portfolio & Design System",
    category: "Frontend UI/UX",
    year: "2025",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1964&auto=format&fit=crop",
    tags: ["React", "Vite", "Framer Motion", "Three.js"],
    link: "https://github.com/asmasayyed07",
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative bg-background py-32 border-b border-border">
      {/* Background glow highlighting projects */}
      <div className="absolute bottom-[10%] left-[-5%] w-[40vw] h-[40vw] rounded-full bg-purple-glow/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* ScrollVelocity Marquee Banner */}
        <div className="relative w-full overflow-hidden py-4 border-y border-purple-accent/20 mb-20 -mx-6 px-6 sm:mx-0 sm:px-0">
          <div className="flex whitespace-nowrap opacity-80 shadow-[0_0_15px_rgba(255,79,216,0.1)]">
             <motion.div
                initial={{ x: "0%" }}
                animate={{ x: "-50%" }}
                transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
                className="flex items-center gap-8 text-xs sm:text-sm font-mono tracking-[0.3em] text-purple-accent drop-shadow-[0_0_8px_var(--purple-glow)]"
             >
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex items-center gap-8">
                    <span>FEATURED PROJECTS</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-glow"></span>
                    <span>BUILT WITH INTENTION</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-glow"></span>
                    <span>MODERN • SCALABLE • IMMERSIVE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-glow"></span>
                  </div>
                ))}
             </motion.div>
          </div>
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-4 font-mono text-sm tracking-widest text-purple-accent">
            // PORTFOLIO WORK
          </p>
          <h2 className="text-4xl font-light tracking-tight text-foreground sm:text-5xl lg:text-6xl font-[family-name:var(--font-display)]">
            Featured Projects
          </h2>
          <p className="mt-4 text-sm text-muted-foreground font-mono max-w-lg mx-auto">
            A selection of work spanning AI/ML, full-stack development, and data engineering.
          </p>
        </motion.div>

        {/* Cinematic Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((proj, index) => (
            <motion.a
              key={proj.id}
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
              whileHover="hover"
              whileTap={{ scale: 0.98 }}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-border bg-muted/20 shadow-lg"
            >
              {/* Project Image Background */}
              <motion.img
                src={proj.image}
                alt={proj.title}
                className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-luminosity transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100 group-hover:mix-blend-normal"
              />
              
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

              {/* Top Meta Data */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span className="rounded-full bg-black/50 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-mono font-medium text-white border border-white/10">
                    {proj.year}
                  </span>
                  <span className="rounded-full bg-purple-accent/20 backdrop-blur-md px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-xs font-mono font-medium text-purple-accent border border-purple-accent/20">
                    {proj.category}
                  </span>
                </div>
                <div className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 -translate-x-2 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-x-0 group-hover:bg-purple-accent group-hover:border-purple-accent">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-2 sm:translate-y-4 transition-transform duration-500 ease-out group-hover:translate-y-0">
                <h3 className="mb-3 sm:mb-4 text-xl sm:text-2xl md:text-3xl font-light text-white tracking-wide">
                  {proj.title}
                </h3>
                
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 backdrop-blur-md border border-white/10 px-2.5 py-1 sm:px-3 sm:py-1 text-[10px] sm:text-xs font-mono text-gray-300 transition-colors duration-300 group-hover:border-purple-accent/40 group-hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a
            href="https://github.com/asmasayyed07"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-border bg-white/5 px-8 py-3.5 text-sm font-mono text-muted-foreground hover:text-white hover:border-purple-accent/40 hover:bg-purple-accent/5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.1)]"
          >
            <GithubIcon className="text-purple-accent" />
            View All Projects on GitHub
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;

