import { ArrowUp } from "lucide-react";

const GithubIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const socials = [
  { href: "https://github.com/asmasayyed07",   label: "GitHub",   Icon: GithubIcon  },
  { href: "https://linkedin.com/in/asmadev",   label: "LinkedIn", Icon: LinkedinIcon },
];

export function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="relative py-10"
      style={{
        borderTop: "1px solid rgba(255,143,239,0.08)",
        background: "var(--background)",
      }}
    >
      {/* Subtle top glow line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: "200px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, rgba(255,79,216,0.3), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-8 sm:px-16">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">

          {/* Logo */}
          <a
            href="#home"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 400,
              fontSize: "1.1rem",
              letterSpacing: "0.06em",
              color: "rgba(255,248,252,0.55)",
              textDecoration: "none",
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#FF8FEF")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,248,252,0.55)")}
          >
            Asma Sayyed
          </a>

          {/* Copyright */}
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              color: "rgba(255,248,252,0.25)",
            }}
          >
            © {new Date().getFullYear()} Asma Sayyed. All rights reserved.
          </p>

          {/* Socials + scroll-to-top */}
          <div className="flex items-center gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,143,239,0.18)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(216,180,254,0.45)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,79,216,0.45)";
                  e.currentTarget.style.color        = "#FF8FEF";
                  e.currentTarget.style.boxShadow    = "0 0 12px rgba(255,79,216,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,143,239,0.18)";
                  e.currentTarget.style.color        = "rgba(216,180,254,0.45)";
                  e.currentTarget.style.boxShadow    = "none";
                }}
              >
                <Icon />
              </a>
            ))}

            <span
              className="inline-block h-4 w-px mx-1"
              style={{ background: "rgba(255,143,239,0.12)" }}
            />

            {/* Back to top */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-9 w-9 items-center justify-center rounded-full"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,143,239,0.18)",
                backdropFilter: "blur(8px)",
                color: "rgba(216,180,254,0.45)",
                transition: "all 0.3s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,79,216,0.45)";
                e.currentTarget.style.color        = "#FF8FEF";
                e.currentTarget.style.boxShadow    = "0 0 12px rgba(255,79,216,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,143,239,0.18)";
                e.currentTarget.style.color        = "rgba(216,180,254,0.45)";
                e.currentTarget.style.boxShadow    = "none";
              }}
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
