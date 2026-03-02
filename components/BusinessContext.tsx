const revenueLines = [
  {
    label: "Grid Services",
    value: "$87–105/mo",
    note: "87% of battery revenue — ADER dispatch fees from ERCOT",
    dominant: true,
  },
  {
    label: "Electricity margin",
    value: "$12–28/mo",
    note: "Spread on kWh consumed",
    dominant: false,
  },
  {
    label: "Subscription",
    value: "$8/mo",
    note: "$19 retail → ~$8 margin",
    dominant: false,
    muted: true,
  },
];

const mathChain = [
  { left: "$115/month avg", right: "$1,380/year per member", highlight: false },
  { left: "$70M target", right: "~50,700 members needed", highlight: false },
  { left: "At 15/day", right: "~$4.7M incremental/year", highlight: false },
  { left: "At 100+/day", right: "$70M target within reach", highlight: true },
];

export default function BusinessContext() {
  return (
    <section style={{ paddingTop: "5rem", paddingBottom: "5rem" }}>
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
        }}
      >
        {/* Main card */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "16px",
            padding: "2rem",
          }}
        >
          {/* Card title row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              marginBottom: "1.75rem",
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                color: "var(--text-primary)",
                fontSize: "1.1rem",
                fontWeight: 600,
                letterSpacing: "-0.01em",
              }}
            >
              Unit Economics &amp; The $70M Math
            </span>
            <span
              style={{
                background: "var(--green-dim)",
                color: "var(--green)",
                fontSize: "0.65rem",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "2px 8px",
                borderRadius: "4px",
                whiteSpace: "nowrap",
              }}
            >
              ADER Phase 3: 160MW headroom
            </span>
          </div>

          {/* Two-column grid */}
          <div
            className="biz-context-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "start",
              gap: "0",
            }}
          >
            {/* Left column: Revenue Per Member */}
            <div style={{ paddingRight: "2rem" }}>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "1rem",
                  marginTop: 0,
                }}
              >
                Revenue Per Member / Month
              </p>

              {/* Revenue line items */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                {revenueLines.map((line) => (
                  <div key={line.label}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        marginBottom: "0.2rem",
                      }}
                    >
                      <span
                        style={{
                          color: line.muted
                            ? "var(--text-muted)"
                            : "var(--text-secondary)",
                          fontSize: "0.8rem",
                        }}
                      >
                        {line.label}
                      </span>
                      <span
                        style={{
                          color: line.dominant
                            ? "var(--accent)"
                            : line.muted
                            ? "var(--text-muted)"
                            : "var(--text-primary)",
                          fontWeight: line.dominant ? 600 : 400,
                          fontSize: "0.9rem",
                          fontVariantNumeric: "tabular-nums",
                        }}
                      >
                        {line.value}
                      </span>
                    </div>
                    <p
                      style={{
                        color: "var(--text-muted)",
                        fontSize: "0.68rem",
                        margin: 0,
                        lineHeight: 1.4,
                      }}
                    >
                      {line.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div
                style={{
                  borderTop: "1px solid var(--border)",
                  margin: "1.25rem 0",
                }}
              />

              {/* Total */}
              <div style={{ marginBottom: "0.5rem" }}>
                <span
                  className="metric-num"
                  style={{ color: "var(--text-primary)", fontSize: "2.5rem" }}
                >
                  $115/mo
                </span>
              </div>
              <p
                className="metric-label"
                style={{ margin: "0 0 0.875rem 0" }}
              >
                Avg Monthly Revenue Per Member
              </p>
              <p
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.72rem",
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                Battery LTV 10–15 years ={" "}
                <span style={{ color: "var(--text-secondary)" }}>
                  $13,800–20,700 per member lifetime
                </span>
              </p>
            </div>

            {/* Vertical divider */}
            <div
              className="biz-context-divider"
              style={{
                width: "1px",
                background: "var(--border)",
                alignSelf: "stretch",
              }}
            />

            {/* Right column: The $70M Math */}
            <div style={{ paddingLeft: "2rem" }}>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  marginBottom: "1rem",
                  marginTop: 0,
                }}
              >
                Path to $70M ARR
              </p>

              {/* Math chain */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                {mathChain.map((row, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto 1fr",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.82rem",
                        textAlign: "right",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {row.left}
                    </span>
                    <span
                      style={{
                        color: "var(--accent)",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        lineHeight: 1,
                      }}
                    >
                      →
                    </span>
                    <span
                      style={{
                        color: row.highlight
                          ? "var(--accent)"
                          : "var(--text-primary)",
                        fontWeight: row.highlight ? 600 : 400,
                        fontSize: "0.82rem",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>

              {/* Callout box */}
              <div
                style={{
                  background: "rgba(0, 194, 255, 0.06)",
                  border: "1px solid var(--border-strong)",
                  borderRadius: "6px",
                  padding: "0.75rem 1rem",
                  marginTop: "1.5rem",
                }}
              >
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.75rem",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  <span style={{ color: "var(--accent)", fontWeight: 600 }}>
                    ADER Phase 3 cap = 160 MW = 8× headroom.
                  </span>{" "}
                  Every new install directly compounds grid services revenue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 768px) {
          .biz-context-grid {
            grid-template-columns: 1fr !important;
          }
          .biz-context-divider {
            width: 100% !important;
            height: 1px !important;
            margin: 1.5rem 0;
          }
          .biz-context-grid > div:first-child {
            padding-right: 0 !important;
          }
          .biz-context-grid > div:last-child {
            padding-left: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
