import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Copy, Check, Send } from "lucide-react";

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

const InstagramIcon = (props) => (
  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);


export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("hello@asma.dev");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormState({ name: "", email: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact" className="relative bg-background py-24 border-b border-border">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-[15%] w-[40vw] h-[40vw] rounded-full bg-purple-glow/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-purple-accent">
            // ESTABLISH COMMS
          </p>
          <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl font-[family-name:var(--font-display)]">
            Get in Touch
          </h2>
        </motion.div>

        {/* Outer Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left panel: Info & socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-light text-foreground tracking-wide">
                Let&apos;s build something exceptional.
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Have a collaboration, project, or inquiry? Feel free to reach out. I am available for opportunities, project leadership, and engineering consultation.
              </p>
            </div>

            {/* Interactive Email Copy Button */}
            <div className="relative">
              <button
                onClick={copyEmail}
                className="group flex items-center justify-between w-full max-w-sm rounded-xl border border-glass-border bg-glass-bg px-5 py-4 text-sm text-foreground font-mono transition-all duration-300 hover:border-purple-accent/40 hover:bg-purple-accent/5 hover:shadow-[0_0_15px_rgba(168,85,247,0.1)] text-left"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-purple-accent" />
                  <span>hello@asma.dev</span>
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-glass-bg transition-colors group-hover:bg-purple-accent/20">
                  {copied ? (
                    <Check className="h-4 w-4 text-purple-accent" />
                  ) : (
                    <Copy className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute left-4 -bottom-6 text-[10px] font-mono text-purple-accent tracking-widest"
                  >
                    // EMAIL COPIED TO CLIPBOARD
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Social Grid */}
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                // EXTERNAL_LINKS
              </span>
              <div className="flex items-center gap-4">
                {[
                  { icon: <GithubIcon className="h-5 w-5" />, label: "GitHub", href: "https://github.com/asmasayyed07" },
                  { icon: <LinkedinIcon className="h-5 w-5" />, label: "LinkedIn", href: "https://linkedin.com/in/asmadev" },
                  { icon: <InstagramIcon className="h-5 w-5" />, label: "Instagram", href: "https://instagram.com" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-glass-border bg-glass-bg text-muted-foreground hover:text-foreground hover:border-purple-accent/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_12px_rgba(168,85,247,0.15)]"
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right panel: Premium Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-glass-border bg-glass-bg p-8 backdrop-blur-md">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Row: Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-glass-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:border-purple-accent/50 focus:ring-1 focus:ring-purple-accent/20 outline-none transition-all duration-200"
                  />
                </div>

                {/* Row: Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="name@gmail.com"
                    className="w-full rounded-xl border border-glass-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:border-purple-accent/50 focus:ring-1 focus:ring-purple-accent/20 outline-none transition-all duration-200"
                  />
                </div>

                {/* Row: Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="block text-xs font-mono text-muted-foreground uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Write a message..."
                    className="w-full rounded-xl border border-glass-border bg-background/50 px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:border-purple-accent/50 focus:ring-1 focus:ring-purple-accent/20 outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitted}
                  className="group relative flex items-center justify-center gap-2 w-full rounded-xl bg-gradient-to-r from-purple-accent to-purple-glow py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:shadow-purple-glow/30 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    {submitted ? (
                      <motion.span
                        key="submitted"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="font-mono text-xs uppercase tracking-widest text-white/90"
                      >
                        // INGESTING MESSAGE SUCCESS
                      </motion.span>
                    ) : (
                      <motion.div
                        key="standard"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <span>Send Message</span>
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
export default Contact;
