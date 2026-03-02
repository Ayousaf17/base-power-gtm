"use client";

interface Row {
  challenge: string;
  built: string;
  result: string;
}

const rows: Row[] = [
  {
    challenge: "Manual lead routing — team copy-pasting across 3 tools",
    built:
      "Automated CRM-to-production pipeline (n8n webhook → task creation → routing)",
    result: "Supported 94% YoY growth · 40+ hrs/month eliminated",
  },
  {
    challenge: "No pipeline visibility — 500+ accounts, 469 agents",
    built:
      "BI dashboards (Tableau + Power BI) with real-time pipeline by channel + agent",
    result: "Leadership decisions from data, not gut",
  },
  {
    challenge: "Pricing was manual, hours per quote, inconsistent",
    built:
      "Dynamic pricing engine — cost-plus logic, customer classification, editable rate tables",
    result: "Quote turnaround: hours → minutes",
  },
  {
    challenge: "5 disconnected tools for one client",
    built:
      "Phased unified platform: jobs → work orders → scheduling → time tracking → job costing",
    result: "Scaled demand without adding headcount",
  },
  {
    challenge:
      "CS team manually triaging, routing, and reporting on support tickets",
    built:
      "AI ops layer: Slack + Gorgias + LangChain + Postgres, deployed on Vercel",
    result: "17 PRs shipped · 27 automated tests · live in production",
  },
];

export default function TrackRecordTable() {
  return (
    <section
      id="track-record"
      style={{
        background: "var(--bg-base)",
        padding: "5rem 0",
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
        <p className="section-label">WHAT I&apos;VE SHIPPED</p>

        {/* H2 */}
        <h2
          style={{
            color: "var(--text-primary)",
            fontSize: "1.6rem",
            fontWeight: 700,
            margin: "0 0 0.5rem 0",
            letterSpacing: "-0.02em",
          }}
        >
          Track Record
        </h2>

        {/* Subtitle */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            margin: "0",
          }}
        >
          Every item below is a real system. No slide decks.
        </p>

        {/* Table */}
        <div
          style={{
            overflowX: "auto",
            marginTop: "1.5rem",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "rgba(0, 194, 255, 0.06)",
                }}
              >
                {["Challenge", "What I Built", "Result"].map((col) => (
                  <th
                    key={col}
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "0.65rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.12em",
                      padding: "0.6rem 1rem",
                      textAlign: "left",
                      fontWeight: 700,
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: "1px solid var(--border)",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background =
                      "var(--bg-card)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.background =
                      "transparent";
                  }}
                >
                  <td
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.85rem",
                      padding: "0.9rem 1rem",
                      verticalAlign: "top",
                      lineHeight: 1.5,
                    }}
                  >
                    {row.challenge}
                  </td>
                  <td
                    style={{
                      color: "var(--text-primary)",
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      padding: "0.9rem 1rem",
                      verticalAlign: "top",
                      lineHeight: 1.5,
                    }}
                  >
                    {row.built}
                  </td>
                  <td
                    style={{
                      color: "var(--accent)",
                      fontSize: "0.85rem",
                      fontWeight: 500,
                      padding: "0.9rem 1rem",
                      verticalAlign: "top",
                      lineHeight: 1.5,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.result}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Attribution */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.8rem",
            marginTop: "1rem",
          }}
        >
          github.com/Ayousaf17 — the Ironside project is the most recent
          example. Live on Vercel. 17 pull requests.
        </p>
      </div>
    </section>
  );
}
