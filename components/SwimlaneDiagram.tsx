// SwimlaneDiagram.tsx
// Renders either the "Current State" or "Target State" swimlane diagram.
// Uses a CSS grid layout: 1 label column + 5 milestone columns, 4 rows (header + 3 team lanes).
// Gap/connector rows span all 5 milestone columns between team lanes.

export default function SwimlaneDiagram({
  mode,
}: {
  mode: "current" | "target";
}) {
  const isCurrent = mode === "current";

  // ─── Shared cell dimensions ──────────────────────────────────────────────────

  const ACTIVE_HEIGHT = 60;
  const EMPTY_HEIGHT = 68;
  const LABEL_WIDTH = 140;

  // ─── Active cell styles ───────────────────────────────────────────────────────

  const activeCell: React.CSSProperties = isCurrent
    ? {
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: 6,
        margin: 4,
        padding: "0.5rem 0.75rem",
        fontSize: "0.8rem",
        color: "var(--text-primary)",
        fontWeight: 500,
        height: ACTIVE_HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1.35,
      }
    : {
        background: "rgba(0,194,255,0.08)",
        border: "1px solid rgba(0,194,255,0.3)",
        borderRadius: 6,
        margin: 4,
        padding: "0.5rem 0.75rem",
        fontSize: "0.8rem",
        color: "var(--accent)",
        fontWeight: 500,
        height: ACTIVE_HEIGHT,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        lineHeight: 1.35,
      };

  const emptyCell: React.CSSProperties = {
    height: EMPTY_HEIGHT,
    margin: 4,
  };

  // ─── Lane label cell style ────────────────────────────────────────────────────

  const laneLabel: React.CSSProperties = {
    width: LABEL_WIDTH,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    paddingRight: "1rem",
    fontSize: "0.7rem",
    color: "var(--text-secondary)",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    fontWeight: 700,
  };

  // ─── Milestone header cell style ──────────────────────────────────────────────

  const milestoneHeader: React.CSSProperties = {
    fontSize: "0.65rem",
    color: "var(--text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    textAlign: "center",
    paddingBottom: "0.5rem",
    borderBottom: "1px solid var(--border)",
  };

  // ─── Grid container ───────────────────────────────────────────────────────────

  const gridStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: `${LABEL_WIDTH}px repeat(5, 1fr)`,
    alignItems: "stretch",
  };

  // ─── Gap marker (current) / Connector (target) ────────────────────────────────

  const GapMarker = ({ text }: { text: string }) => (
    <>
      {/* Empty label column cell to keep alignment */}
      <div style={{ height: 36 }} />
      {/* Spanning marker across all 5 milestone columns */}
      <div
        style={{
          gridColumn: "2 / 7",
          background: "rgba(255,68,68,0.08)",
          border: "1px dashed rgba(255,68,68,0.4)",
          borderRadius: 4,
          padding: "0.5rem 1rem",
          margin: "2px 4px",
          fontSize: "0.75rem",
          color: "#ff8080",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </>
  );

  const Connector = ({ text }: { text: string }) => (
    <>
      <div style={{ height: 36 }} />
      <div
        style={{
          gridColumn: "2 / 7",
          background: "rgba(0,194,255,0.06)",
          borderLeft: "3px solid var(--accent)",
          padding: "0.4rem 1rem",
          margin: "2px 4px",
          fontSize: "0.75rem",
          color: "var(--accent)",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          lineHeight: 1.4,
        }}
      >
        {text}
      </div>
    </>
  );

  // ─── Render ───────────────────────────────────────────────────────────────────

  return (
    <section
      id={isCurrent ? "current-state" : "target-state"}
      style={{
        background: isCurrent
          ? "rgba(255,68,68,0.02)"
          : "rgba(0,194,255,0.02)",
        paddingTop: "5rem",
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
        <p className="section-label">
          {isCurrent ? "WHERE WE ARE TODAY" : "WHERE WE NEED TO BE"}
        </p>

        {/* H2 */}
        <h2
          style={{
            color: "var(--text-primary)",
            fontSize: "2rem",
            fontWeight: 700,
            margin: "0 0 0.5rem 0",
          }}
        >
          {isCurrent ? "The Broken System" : "The Connected System"}
        </h2>

        {/* Subtitle */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            marginBottom: "2rem",
            marginTop: 0,
          }}
        >
          {isCurrent
            ? "Three teams. Three systems. Three sources of truth. Data dies at every handoff."
            : "One pipeline. Every handoff automated. Sales sees capacity before committing."}
        </p>

        {/* Capacity ribbon — target only */}
        {!isCurrent && (
          <div
            style={{
              background: "rgba(0,194,255,0.08)",
              border: "1px solid var(--border-strong)",
              borderRadius: 6,
              padding: "0.6rem 1rem",
              marginBottom: "1rem",
              fontSize: "0.8rem",
              color: "var(--accent)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            📊{"  "}Capacity Planning View — install slots available by metro,
            by week, visible to Sales before committing
          </div>
        )}

        {/* Grid diagram */}
        <div style={gridStyle}>
          {/* ── Row 1: Milestone headers ── */}

          {/* Empty corner above lane labels */}
          <div />

          {/* 5 milestone column headers */}
          {["Lead In", "Site Qual", "Agreement", "Install", "Member Live"].map(
            (m) => (
              <div key={m} style={milestoneHeader}>
                {m}
              </div>
            )
          )}

          {/* ── Row 2: Sales lane ── */}

          <div style={laneLabel}>Sales</div>

          {/* Lead In — active */}
          <div style={activeCell}>Lead In</div>

          {/* Site Qual — active */}
          <div style={activeCell}>Site Qual</div>

          {/* Agreement — active */}
          <div style={activeCell}>Agreement</div>

          {/* Install — empty */}
          <div style={emptyCell} />

          {/* Member Live — empty */}
          <div style={emptyCell} />

          {/* ── Gap / Connector row 1 (Sales → Eng) ── */}

          {isCurrent ? (
            <GapMarker text="✗  Manual re-entry — qualification data re-entered or lost between Sales and Engineering" />
          ) : (
            <Connector text="⚡  Auto-transfer to Engineering on signature — no manual re-entry" />
          )}

          {/* ── Row 3: Engineering / Ops lane ── */}

          <div style={laneLabel}>Eng / Ops</div>

          {/* Lead In — empty */}
          <div style={emptyCell} />

          {/* Site Qual — active */}
          <div style={activeCell}>Site Qual</div>

          {/* Agreement — active */}
          <div style={activeCell}>Agreement</div>

          {/* Install — active */}
          <div style={activeCell}>Install</div>

          {/* Member Live — empty */}
          <div style={emptyCell} />

          {/* ── Gap / Connector row 2 (Eng → Member) ── */}

          {isCurrent ? (
            <GapMarker text="✗  Unclear handoff owner — days of delay between signed agreement and scheduled install" />
          ) : (
            <Connector text="⚡  Install confirmed → member notified 48h before → onboarding triggered automatically" />
          )}

          {/* ── Row 4: Member Experience lane ── */}

          <div style={laneLabel}>Member</div>

          {/* Lead In — empty */}
          <div style={emptyCell} />

          {/* Site Qual — empty */}
          <div style={emptyCell} />

          {/* Agreement — empty */}
          <div style={emptyCell} />

          {/* Install — active */}
          <div style={activeCell}>
            {isCurrent ? "No Notice" : "Notified 48h Before"}
          </div>

          {/* Member Live — active */}
          <div style={activeCell}>
            {isCurrent ? "Manual Welcome" : "Auto Onboarding"}
          </div>
        </div>

        {/* Bottom callout */}
        {isCurrent ? (
          <div
            style={{
              marginTop: "1.5rem",
              background: "rgba(255,68,68,0.06)",
              border: "1px solid rgba(255,68,68,0.25)",
              borderRadius: 8,
              padding: "1rem 1.25rem",
              fontSize: "0.85rem",
              color: "#ff8080",
            }}
          >
            ⚠{"  "}No capacity view. Sales doesn&apos;t know how many installs
            Deployments can absorb this week. Pipeline can oversell into a
            bottleneck.
          </div>
        ) : (
          <div
            style={{
              marginTop: "1.5rem",
              background: "var(--accent-dim2)",
              border: "1px solid var(--border-strong)",
              borderRadius: 8,
              padding: "1rem 1.25rem",
              fontSize: "0.85rem",
              color: "var(--accent)",
            }}
          >
            ✦{"  "}Pipeline ↔ Capacity connected. Sales, Engineering, and
            Deployments work from one system.
          </div>
        )}
      </div>
    </section>
  );
}
