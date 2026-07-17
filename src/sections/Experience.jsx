import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Tilt } from "../components/Tilt";

/* ─── Row geometry ──────────────────────────────────────────── */
const ROW_H    = 240;
const MILESTONES = [
  {
    id: 1,
    role: "NGO Lead & Managing Director",
    company: "Social Impact NGO",
    duration: "2024 – Present",
    type: "Leadership",
    description:
      "Oversee operational structures, fundraising initiatives, and strategic planning for regional programmes. Directed outreach campaigns and managed a network of 100+ active community members.",
    tags: ["Leadership", "Strategy", "NGO"],
    isCurrent: true,
  },
  {
    id: 2,
    role: "Community Leader",
    company: "Tech Learning Community",
    duration: "2024 – Present",
    type: "Community",
    description:
      "Orchestrated developer meetups, workshops, and study groups. Curated learning paths and built inclusive environments for developers at every level.",
    tags: ["Events", "Mentorship"],
  },
  {
    id: 3,
    role: "Hackathon Participant",
    company: "National Tech Hackathon",
    duration: "2025",
    type: "Achievement",
    description:
      "Built scalable AI pipelines under 36-hour sprints alongside cross-functional teams. Pitched fully interactive software prototypes to industry judges.",
    tags: ["AI", "Full Stack"],
  },
  {
    id: 4,
    role: "Technical Member",
    company: "Development Society",
    duration: "2025 – Present",
    type: "Technical",
    description:
      "Code refactoring, full-stack deployments, and test automation. Delivered modular components and participated in regular peer code reviews.",
    tags: ["Development", "Collaboration"],
  },
  {
    id: 5,
    role: "Volunteer",
    company: "Xbox Community",
    duration: "2022",
    type: "Community",
    description:
      "Moderated community spaces, supported user troubleshooting, and coordinated local digital gaming tournaments.",
    tags: ["Moderation", "Support"],
  },
  {
    id: 6,
    role: "Classroom Project Leader",
    company: "University Software Lab",
    duration: "Academic",
    type: "Academic",
    description:
      "Led academic project teams, coordinated git workflows, and delivered high-grade group software deliverables on time.",
    tags: ["Leadership", "Academia"],
  },
];

const TOTAL_H = MILESTONES.length * ROW_H;
const nodeY   = (i) => i * ROW_H + ROW_H / 2;

/* ─── Build SVG path ─── */
function buildPath(isMobile) {
  const ys = MILESTONES.map((_, i) => nodeY(i) / TOTAL_H);
  // Center is 0.5 on desktop, on mobile we put the line at 0.1 (10% from left)
  const xPos = isMobile ? 0.05 : 0.5;
  
  let d = `M ${xPos},0 L ${xPos},${ys[0]} `;
  for (let i = 0; i < ys.length - 1; i++) {
    const y1  = ys[i];
    const y2  = ys[i + 1];
    const dy  = y2 - y1;
    // Less curve amplitude on mobile so it doesn't clip
    const amp = isMobile ? 0 : (i % 2 === 0 ? 0.025 : -0.025);
    
    if (isMobile) {
      d += `L ${xPos},${y2} `;
    } else {
      d += `C ${xPos + amp},${y1 + dy * 0.35} ${xPos - amp},${y1 + dy * 0.65} ${xPos},${y2} `;
    }
  }
  d += `L ${xPos},1`;
  return d;
}

/* ─── Glass card ────────────────────────────────────────────── */
function Card({ m, inView, index, hovered, setHovered, isMobile }) {
  const isRight = index % 2 === 0;
  const isHov   = hovered === m.id;
  const topPct  = (nodeY(index) / TOTAL_H) * 100;
  
  // Responsive positioning
  const leftPos = isMobile ? "12%" : (isRight ? "calc(50% + 44px)" : "auto");
  const rightPos = isMobile ? "auto" : (isRight ? "auto" : "calc(50% + 44px)");
  const cardWidth = isMobile ? "85%" : "calc(45% - 44px)";
  const slideX = isMobile ? 28 : (isRight ? 28 : -28);

  const cardContent = (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      style={{
        background: "rgba(10,7,16,0.85)", // Hero-aligned dark base
        border: `1px solid ${
          m.isCurrent
            ? "rgba(244,143,177,0.3)"  // Soft Pink
            : isHov
            ? "rgba(216,180,254,0.25)" // Primary Lavender
            : "rgba(216,180,254,0.08)"
        }`,
        borderRadius: 14,
        backdropFilter: "blur(18px)",
        padding: "18px 20px",
        boxShadow: m.isCurrent
          ? "0 0 36px rgba(244,143,177,0.08), 0 8px 32px rgba(0,0,0,0.55)"
          : isHov
          ? "0 0 20px rgba(216,180,254,0.08), 0 8px 28px rgba(0,0,0,0.5)"
          : "0 4px 22px rgba(0,0,0,0.45)",
        transition: "border-color 0.35s ease, box-shadow 0.35s ease",
        height: "100%",
      }}
    >
      {/* Type / current badge */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
        {m.isCurrent && (
          <span
            style={{
              display: "inline-block",
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#F48FB1", // Soft Pink
              boxShadow: "0 0 8px rgba(244,143,177,0.8)",
              flexShrink: 0,
            }}
          />
        )}
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.52rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: m.isCurrent ? "#F48FB1" : "#B39DDB", // Soft Pink vs Secondary Lavender
          }}
        >
          {m.isCurrent ? `Current · ${m.type}` : m.type}
        </span>
      </div>

      {/* Duration */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.55rem",
          letterSpacing: "0.12em",
          color: "#B8A8C9",
          opacity: 0.7,
          marginBottom: 5,
        }}
      >
        {m.duration}
      </div>

      {/* Role */}
      <h3
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontWeight: 500,
          fontSize: "clamp(0.95rem, 1.4vw, 1.15rem)",
          color: "#FFF8FC",
          lineHeight: 1.25,
          margin: "0 0 3px",
          letterSpacing: "-0.01em",
        }}
      >
        {m.role}
      </h3>

      {/* Company */}
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "0.55rem",
          letterSpacing: "0.1em",
          color: "#B8A8C9",
          opacity: 0.85,
          marginBottom: 11,
        }}
      >
        {m.company}
      </div>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.7rem",
          lineHeight: 1.65,
          color: "#B8A8C9",
          opacity: 0.9,
          margin: "0 0 13px",
        }}
      >
        {m.description}
      </p>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {m.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "2px 9px",
              borderRadius: 999,
              background: "rgba(179,157,219,0.06)", // Secondary Lavender base
              border: "1px solid rgba(179,157,219,0.15)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.5rem",
              letterSpacing: "0.12em",
              color: "#B39DDB", // Secondary Lavender
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: slideX }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.45 + index * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(m.id)}
      onMouseLeave={() => setHovered(null)}
      style={{
        position: "absolute",
        top: `${topPct}%`,
        transform: "translateY(-50%)",
        left: leftPos,
        right: rightPos,
        width: cardWidth,
        zIndex: 6,
        minWidth: 220,
      }}
    >
      {/* Conditionally wrap with Tilt on desktop for extra interaction, but disable on mobile to prevent scrolling issues */}
      {isMobile ? (
        cardContent
      ) : (
        <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} scale={1.02} transitionSpeed={2500}>
          {cardContent}
        </Tilt>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════ MAIN COMPONENT ════════════════════════════ */
export function Experience() {
  const sectionRef = useRef(null);
  const inView     = useInView(sectionRef, { once: true, margin: "-80px" });
  const [hovered, setHovered] = useState(null);
  
  // Responsive state
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Init
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const PATH_D = buildPath(isMobile);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        background: "#0A0710", // Harmonized global background
        padding: "7rem 0 9rem",
        position: "relative",
        overflow: "hidden",
        borderTop:    "1px solid rgba(216,180,254,0.06)", // Lavender border
        borderBottom: "1px solid rgba(216,180,254,0.06)",
      }}
    >
      {/* ── Section header ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85 }}
        style={{ textAlign: "center", marginBottom: "5.5rem", padding: "0 2rem" }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.58rem",
            letterSpacing: "0.3em",
            color: "#B39DDB", // Secondary Lavender
            textTransform: "uppercase",
            marginBottom: "0.9rem",
          }}
        >
          Journey So Far
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: "clamp(2.6rem, 5vw, 4.2rem)",
            letterSpacing: "-0.025em",
            color: "#FFF8FC",
            lineHeight: 1,
            margin: "0 0 1.2rem",
          }}
        >
          Experience
        </h2>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.88rem",
            color: "#B8A8C9",
            maxWidth: 460,
            margin: "0 auto",
            lineHeight: 1.65,
          }}
        >
          The experiences, projects, and lessons that continue shaping how I build.
        </p>
      </motion.div>

      {/* ── Timeline container ── */}
      <div
        style={{
          position: "relative",
          maxWidth: 900,
          margin: "0 auto",
          padding: isMobile ? "0 1rem" : "0 2.5rem",
          height: TOTAL_H,
        }}
      >
        {/* ─ SVG: curved glowing path ─ */}
        <svg
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: 2,
            overflow: "visible",
          }}
        >
          {/* Soft glow duplicate */}
          <path
            d={PATH_D}
            fill="none"
            stroke="rgba(216,180,254,0.22)" // Lavender
            strokeWidth="12"
            vectorEffect="non-scaling-stroke"
            style={{ filter: "blur(10px)" }}
          />

          {/* Main animated path */}
          <motion.path
            d={PATH_D}
            fill="none"
            stroke="rgba(216,180,254,0.55)" // Lavender
            strokeWidth="1.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: "drop-shadow(0 0 6px rgba(216,180,254,0.45))" }}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : {}}
            transition={{ duration: 2.6, ease: "easeInOut", delay: 0.25 }}
          />

          {/* Faint secondary glow path */}
          <path
            d={PATH_D}
            fill="none"
            stroke="rgba(216,180,254,0.06)" // Lavender faint
            strokeWidth="32"
            vectorEffect="non-scaling-stroke"
            style={{ filter: "blur(18px)" }}
          />
        </svg>

        {/* ─ Milestone nodes (HTML, absolute) ─ */}
        {MILESTONES.map((m, i) => {
          const topPct  = (nodeY(i) / TOTAL_H) * 100;
          const isHov   = hovered === m.id;

          return (
            <div
              key={`node-${m.id}`}
              style={{
                position: "absolute",
                left: isMobile ? "5%" : "50%",
                top: `${topPct}%`,
                transform: "translate(-50%, -50%)",
                zIndex: 10,
              }}
              onMouseEnter={() => setHovered(m.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <motion.div
                style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 0.35 + i * 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Pulse ring (Current or Hover) */}
                {(m.isCurrent || isHov) && (
                  <motion.div
                    style={{
                      position: "absolute",
                      inset: -12,
                      borderRadius: "50%",
                      border: `1px solid ${
                        m.isCurrent ? "rgba(244,143,177,0.35)" : "rgba(216,180,254,0.35)"
                      }`,
                      pointerEvents: "none",
                    }}
                    animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}

                {/* Outer ring */}
                <div
                  style={{
                    position: "absolute",
                    inset: -5,
                    borderRadius: "50%",
                    border: `1px solid ${
                      m.isCurrent
                        ? "rgba(244,143,177,0.55)" // Soft Pink
                        : isHov
                        ? "rgba(216,180,254,0.45)" // Lavender
                        : "rgba(216,180,254,0.2)"
                    }`,
                    transition: "border-color 0.4s ease",
                  }}
                />

                {/* Core dot */}
                <div
                  style={{
                    width:  m.isCurrent ? 16 : 12,
                    height: m.isCurrent ? 16 : 12,
                    borderRadius: "50%",
                    background: m.isCurrent
                      ? "#F48FB1" // Soft Pink
                      : isHov
                      ? "rgba(216,180,254,0.75)" // Lavender
                      : "rgba(216,180,254,0.3)",
                    boxShadow: m.isCurrent
                      ? "0 0 16px rgba(244,143,177,0.6), 0 0 32px rgba(244,143,177,0.3)"
                      : isHov
                      ? "0 0 12px rgba(216,180,254,0.5)"
                      : "0 0 6px rgba(216,180,254,0.15)",
                    transition: "all 0.4s ease",
                    flexShrink: 0,
                  }}
                />
              </motion.div>
            </div>
          );
        })}

        {/* ─ Connector ticks ─ */}
        {MILESTONES.map((m, i) => {
          const topPct  = (nodeY(i) / TOTAL_H) * 100;
          const isRight = i % 2 === 0;
          
          return (
            <div
              key={`tick-${m.id}`}
              style={{
                position: "absolute",
                top: `${topPct}%`,
                left: isMobile ? "5%" : "50%",
                transform: isMobile 
                  ? "translateY(-50%)" 
                  : `translateY(-50%) translateX(${isRight ? "0" : "-100%"})`,
                width: isMobile ? 30 : 40,
                height: 1,
                background: `linear-gradient(${
                  isMobile || isRight ? "to right" : "to left"
                }, rgba(216,180,254,0.35), rgba(216,180,254,0.05))`,
                zIndex: 3,
                pointerEvents: "none",
              }}
            />
          );
        })}

        {/* ─ Glass cards ─ */}
        {MILESTONES.map((m, i) => (
          <Card
            key={`card-${m.id}`}
            m={m}
            index={i}
            inView={inView}
            hovered={hovered}
            setHovered={setHovered}
            isMobile={isMobile}
          />
        ))}
      </div>
    </section>
  );
}

export default Experience;

