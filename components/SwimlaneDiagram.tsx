// SwimlaneDiagram.tsx
// Exports a single component that renders either the "Current State" or
// "Target State" swimlane diagram depending on the `mode` prop.

const FUNNEL_STAGES = [
  "Website Visit",
  "Address Qual",
  "Photo Submission",
  "Engineering Review",
  "Plan Selection",
  "Agreement Signed",
  "Permitting",
  "Installation",
  "Member Onboarded",
];

// ─── Current-state lane data ──────────────────────────────────────────────────

const CURRENT_SALES = [
  { label: "Qualify leads", broken: true },
  { label: "Manual address check", broken: true },
  { label: "Collect photos manually", broken: true },
  { label: "—", empty: true },
  { label: "Present plan options", broken: false },
  { label: "Collect signature", broken: false },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
];

const CURRENT_ENG = [
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "Review site & design", broken: true },
  { label: "Generate plan", broken: true },
  { label: "—", empty: true },
  { label: "Pull permits", broken: true },
  { label: "Schedule & install", broken: false },
  { label: "—", empty: true },
];

const CURRENT_MX = [
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "Member waits", broken: true },
  { label: "No notice", broken: true },
  { label: "Manual welcome", broken: true },
];

// ─── Target-state lane data ───────────────────────────────────────────────────

const TARGET_SALES = [
  { label: "Qualify leads" },
  { label: "Auto address check" },
  { label: "Photo upload portal" },
  { label: "—", empty: true },
  { label: "Present plan options" },
  { label: "Collect signature" },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
];

const TARGET_ENG = [
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "Review site & design" },
  { label: "Generate plan" },
  { label: "—", empty: true },
  { label: "Pull permits" },
  { label: "Schedule & install" },
  { label: "—", empty: true },
];

const TARGET_MX = [
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "—", empty: true },
  { label: "Member waits" },
  { label: "Auto-notified 48h before" },
  { label: "Auto onboarding triggered" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

type BoxItem = {
  label: string;
  broken?: boolean;
  empty?: boolean;
};

function LaneBox({
  item,
  target = false,
}: {
  item: BoxItem;
  target?: boolean;
}) {
  if (item.empty) {
    return (
      <div
        style={{
          minWidth: 100,
          height: "2.4rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-muted)",
          fontSize: "0.75rem",
          flexShrink: 0,
        }}
      >
        —
      </div>
    );
  }

  const extraClass = target
    ? "swimlane-box swimlane-box-target"
    : item.broken
    ? "swimlane-box swimlane-box-broken"
    : "swimlane-box";

  return (
    <div
      className={extraClass}
      style={{
        flexShrink: 0,
        color: target
          ? "var(--text-primary)"
          : item.broken
          ? "#ff8a8a"
          : "var(--text-secondary)",
        lineHeight: 1.35,
      }}
    >
      {item.label}
    </div>
  );
}

function Arrow() {
  return (
    <span
      style={{
        color: "var(--text-muted)",
        fontSize: "0.7rem",
        alignSelf: "center",
        flexShrink: 0,
        margin: "0 0.1rem",
      }}
    >
      →
    </span>
  );
}

function LaneRow({
  label,
  items,
  target = false,
}: {
  label: string;
  items: BoxItem[];
  target?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "0",
        borderBottom: "1px solid var(--border)",
        padding: "0.75rem 0",
      }}
    >
      {/* Lane label */}
      <div
        style={{
          width: 120,
          minWidth: 120,
          paddingRight: "1rem",
          paddingTop: "0.55rem",
          color: "var(--text-secondary)",
          fontSize: "0.65rem",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          lineHeight: 1.4,
          flexShrink: 0,
        }}
      >
        {label}
      </div>

      {/* Boxes with arrows */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.25rem",
          flex: 1,
          minWidth: 0,
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
          >
            {i > 0 && <Arrow />}
            <LaneBox item={item} target={target} />
          </div>
        ))}
      </div>
    </div>
  );
}

function GapMarker({ text }: { text: string }) {
  return (
    <div
      className="gap-marker"
      style={{
        marginLeft: 120,
        marginTop: "0.35rem",
        marginBottom: "0.35rem",
      }}
    >
      {text}
    </div>
  );
}

function TargetConnector({ text }: { text: string }) {
  return (
    <div
      style={{
        marginLeft: 120,
        marginTop: "0.35rem",
        marginBottom: "0.35rem",
        borderLeft: "3px solid rgba(0, 194, 255, 0.45)",
        paddingLeft: "0.75rem",
        fontSize: "0.7rem",
        color: "var(--accent)",
        letterSpacing: "0.02em",
      }}
    >
      {text}
    </div>
  );
}

function FunnelHeader() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        paddingBottom: "0.75rem",
        borderBottom: "1px solid var(--border-strong)",
        marginBottom: "0.25rem",
      }}
    >
      {/* Spacer matching lane label width */}
      <div style={{ width: 120, minWidth: 120, flexShrink: 0 }} />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.25rem",
          flex: 1,
          minWidth: 0,
        }}
      >
        {FUNNEL_STAGES.map((stage, i) => (
          <div
            key={stage}
            style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}
          >
            {i > 0 && (
              <span
                style={{
                  color: "var(--text-muted)",
                  fontSize: "0.65rem",
                  flexShrink: 0,
                }}
              >
                →
              </span>
            )}
            <div
              style={{
                background: "rgba(0,194,255,0.06)",
                border: "1px solid rgba(0,194,255,0.18)",
                borderRadius: 4,
                padding: "0.3rem 0.55rem",
                fontSize: "0.65rem",
                color: "var(--text-secondary)",
                letterSpacing: "0.03em",
                textAlign: "center",
                minWidth: 90,
                flexShrink: 0,
                lineHeight: 1.3,
              }}
            >
              {stage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CapacityRibbon() {
  return (
    <div
      style={{
        background: "rgba(0,194,255,0.06)",
        border: "1px solid rgba(0,194,255,0.3)",
        borderRadius: 6,
        padding: "0.6rem 1rem",
        marginBottom: "1.5rem",
        fontSize: "0.75rem",
        color: "var(--text-secondary)",
        display: "flex",
        alignItems: "center",
        gap: "0.5rem",
      }}
    >
      <span style={{ fontSize: "0.85rem" }}>📊</span>
      <span>
        <span style={{ color: "var(--accent)", fontWeight: 600 }}>
          Capacity Planning View:
        </span>{" "}
        Install slots available by metro, by week — visible to Sales before
        committing
      </span>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function SwimlaneDiagram({
  mode,
}: {
  mode: "current" | "target";
}) {
  const isCurrent = mode === "current";

  return (
    <section
      id={isCurrent ? "current-state" : "target-state"}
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
        {/* Header */}
        <p
          className="section-label"
          style={{ fontFamily: "var(--font-mono), 'JetBrains Mono', monospace" }}
        >
          {isCurrent ? "WHERE WE ARE TODAY" : "WHERE WE NEED TO BE"}
        </p>
        <h2
          style={{
            color: "var(--text-primary)",
            fontSize: "1.6rem",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            margin: "0 0 2rem 0",
            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
          }}
        >
          {isCurrent ? "The Broken System" : "The Connected System"}
        </h2>

        {/* Capacity ribbon — target only */}
        {!isCurrent && <CapacityRibbon />}

        {/* Diagram container */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: 8,
            padding: "1.25rem 1.5rem",
            overflowX: "auto",
          }}
        >
          {/* Funnel stage headers */}
          <FunnelHeader />

          {/* Row 1: Sales */}
          <LaneRow
            label="Sales"
            items={isCurrent ? CURRENT_SALES : TARGET_SALES}
            target={!isCurrent}
          />

          {/* Gap / connector between Sales → Engineering */}
          {isCurrent ? (
            <GapMarker text="Manual re-entry. Qualification data re-entered or lost." />
          ) : (
            <TargetConnector text="⚡ Auto-transfer to Engineering on signature" />
          )}

          {/* Row 2: Engineering / Deployments */}
          <LaneRow
            label="Engineering / Deployments"
            items={isCurrent ? CURRENT_ENG : TARGET_ENG}
            target={!isCurrent}
          />

          {/* Gap / connector between Engineering → Member Experience */}
          {isCurrent ? (
            <GapMarker text="Signed agreement → install: unclear owner. Days of delay." />
          ) : (
            <TargetConnector text="⚡ Install trigger → member notification → onboarding flow" />
          )}

          {/* Row 3: Member Experience */}
          <LaneRow
            label="Member Experience"
            items={isCurrent ? CURRENT_MX : TARGET_MX}
            target={!isCurrent}
          />
        </div>

        {/* Bottom callout */}
        {isCurrent ? (
          <div
            style={{
              marginTop: "1.25rem",
              background: "var(--red-dim)",
              border: "1px dashed rgba(255,68,68,0.4)",
              borderRadius: 6,
              padding: "0.75rem 1rem",
              fontSize: "0.8rem",
              color: "#ff8a8a",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ fontSize: "1rem" }}>⚠</span>
            <span>
              <strong>No capacity view.</strong> Sales doesn&apos;t know how
              many installs Deployments can absorb next week.
            </span>
          </div>
        ) : (
          <div
            style={{
              marginTop: "1.25rem",
              background: "var(--accent-dim)",
              border: "1px solid rgba(0,194,255,0.3)",
              borderRadius: 6,
              padding: "0.75rem 1rem",
              fontSize: "0.8rem",
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            <span style={{ fontSize: "1rem", color: "var(--accent)" }}>✦</span>
            <span>
              <strong style={{ color: "var(--accent)" }}>One pipeline.</strong>{" "}
              Sales, Engineering, and Deployments working from a single source
              of truth.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
