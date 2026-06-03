import { motion } from "framer-motion";
import { Users, Award, Shield, User, Gamepad2, GraduationCap } from "lucide-react";

const experienceTimeline = [
  {
    role: "NGO Lead & Managing Director",
    duration: "2024 - Present",
    company: "Social Impact NGO",
    description: "Oversee operational structures, orchestrate fundraising initiatives, and lead strategic planning for regional programs. Directed public outreach campaigns and managed a network of over 100 active community members.",
    icon: <Shield className="h-4 w-4 text-purple-accent" />,
  },
  {
    role: "Community Leader",
    duration: "2023 - Present",
    company: "Tech Learning Community",
    description: "Orchestrated local developer meetups, workshops, and study groups. Created inclusive technical environments, curated learning paths for junior developers, and organized collaborative workspace events.",
    icon: <Users className="h-4 w-4 text-purple-accent" />,
  },
  {
    role: "National Level Hackathon Participant",
    duration: "2023",
    company: "National Tech Hackathon",
    description: "Engineered scalable server-side solutions and AI pipelines under intense 36-hour timelines. Cooperated with cross-functional developers to build, test, and pitch fully interactive software prototypes.",
    icon: <Award className="h-4 w-4 text-purple-accent" />,
  },
  {
    role: "Technical Member",
    duration: "2022 - 2023",
    company: "Development Society",
    description: "Assisted in code refactoring, full-stack website deployments, and test automations. Wrote clean modular code components, optimized database queries, and participated in regular peer code reviews.",
    icon: <User className="h-4 w-4 text-purple-accent" />,
  },
  {
    role: "Volunteer - Xbox Community",
    duration: "2022",
    company: "Xbox Forums / Local Events",
    description: "Moderated community spaces, assisted users with system troubleshooting, and helped coordinate local digital gaming tournaments. Promoted positive communication and user support standards.",
    icon: <Gamepad2 className="h-4 w-4 text-purple-accent" />,
  },
  {
    role: "Classroom Project Leader",
    duration: "Academic",
    company: "University Software Lab",
    description: "Managed academic project teams, coordinated git workflows, and assigned coding tasks. Led development on database schema structures and web applications, delivering high-grade group deliverables.",
    icon: <GraduationCap className="h-4 w-4 text-purple-accent" />,
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative bg-background py-24 border-b border-border">
      {/* Background glow highlighting experience */}
      <div className="absolute top-[30%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-purple-glow/5 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-5xl px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <p className="mb-3 font-mono text-sm tracking-widest text-purple-accent">
            // JOURNEY &amp; ACTIVITIES
          </p>
          <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl lg:text-5xl font-[family-name:var(--font-display)]">
            My Experience
          </h2>
        </motion.div>

        {/* Vertical Timeline container */}
        <div className="relative border-l border-border ml-4 md:ml-32 py-2">
          {experienceTimeline.map((exp, idx) => (
            <div key={idx} className="mb-12 relative pl-8 md:pl-10">
              
              {/* Timeline dot & icon */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                viewport={{ once: true, margin: "-100px" }}
                className="absolute left-0 -translate-x-1/2 top-1.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-background border border-purple-accent shadow-[0_0_10px_rgba(168,85,247,0.2)]"
              >
                {exp.icon}
              </motion.div>

              {/* Side Date Label for desktops */}
              <div className="hidden md:block absolute right-full top-2 mr-10 w-24 text-right">
                <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  {exp.duration}
                </span>
              </div>

              {/* Timeline Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="rounded-2xl border border-glass-border bg-glass-bg p-6 backdrop-blur-md transition-all hover:border-purple-accent/20 hover:bg-glass-bg/80 hover:shadow-[0_10px_25px_-5px_rgba(0,0,0,0.3)]"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between mb-3">
                  <h3 className="text-lg font-medium text-foreground tracking-wide">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-purple-accent font-mono">
                      {exp.company}
                    </span>
                    <span className="block md:hidden text-[10px] text-muted-foreground font-mono bg-glass-bg px-2 py-0.5 rounded">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
export default Experience;
