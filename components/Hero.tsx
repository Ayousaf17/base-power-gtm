const metrics = [
  { value: "$12M → $70M", label: "Revenue Target" },
  { value: "15 → 100+", label: "Installs Per Day Needed" },
  { value: "87%", label: "Battery Revenue From Grid Services" },
  { value: "8M Homes", label: "TAM in Deregulated Texas" },
];

export default function Hero() {
  return (
    <section
      id="context"
      style={{
        background: "var(--bg-base)",
        paddingTop: "7rem",
        paddingBottom: "5rem",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* Section label */}
        <p
          className="section-label"
          style={{
            fontFamily: "var(--font-mono), 'JetBrains Mono', monospace",
          }}
        >
          TECHNICAL INTERVIEW · JJ FOSTER · MARCH 3, 2026
        </p>

        {/* H1 */}
        <h1
          style={{
            color: "var(--text-primary)",
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
            fontSize: "clamp(2.5rem, 5vw, 3.8rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            maxWidth: "700px",
            margin: "0 0 1.25rem 0",
          }}
        >
          The constraint isn&apos;t demand. It&apos;s velocity.
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.15rem",
            lineHeight: 1.6,
            maxWidth: "600px",
            margin: "0 0 3rem 0",
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
          }}
        >
          15,000+ homeowners on the waitlist. The GTM system either accelerates
          installation or compounds the bottleneck.
        </p>

        {/* Metric cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "1.25rem",
            marginTop: "3rem",
          }}
          className="metric-grid"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                borderTop: "3px solid var(--accent)",
                borderRadius: "8px",
                padding: "1.5rem 1.75rem",
              }}
            >
              <div
                style={{
                  color: "var(--text-primary)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  lineHeight: 1.1,
                  marginBottom: "0.5rem",
                  fontFamily:
                    "var(--font-space-grotesk), system-ui, sans-serif",
                }}
              >
                {metric.value}
              </div>
              <div
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.7rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginTop: "0.4rem",
                  fontFamily:
                    "var(--font-space-grotesk), system-ui, sans-serif",
                }}
              >
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Responsive grid: 2x2 on small screens */}
      <style>{`
        @media (max-width: 640px) {
          .metric-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
