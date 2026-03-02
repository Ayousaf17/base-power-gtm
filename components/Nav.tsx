"use client";

const navLinks = [
  { label: "Context", href: "#context" },
  { label: "Current State", href: "#current-state" },
  { label: "Target State", href: "#target-state" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "90 Days", href: "#plan" },
  { label: "Track Record", href: "#track-record" },
];

export default function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "rgba(9, 17, 31, 0.95)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          height: "3.5rem",
        }}
      >
        <span
          style={{
            color: "var(--text-primary)",
            fontWeight: 600,
            fontSize: "0.95rem",
            letterSpacing: "-0.01em",
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
          }}
        >
          GTM Engineering @ Base Power
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                fontSize: "0.8rem",
                color: "var(--text-secondary)",
                textDecoration: "none",
                transition: "color 0.15s ease",
                fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--accent)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "var(--text-secondary)";
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
