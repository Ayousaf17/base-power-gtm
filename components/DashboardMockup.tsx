"use client";

import { useEffect, useState } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

interface ConversionStage {
  stage: string;
  count: number;
  pct: number;
}

interface CacChannel {
  channel: string;
  cac: number;
  leads: number;
}

interface MetroCapacity {
  waitlist: number;
  weeklySlots: number;
}

interface DashboardData {
  installVelocity: {
    current: number;
    target: number;
    trend: number[];
  };
  pipelineRatio: {
    activeLeads: number;
    weeklyInstallCapacity: number;
    backlogWeeks: number;
  };
  conversionByStage: ConversionStage[];
  cacByChannel: CacChannel[];
  revenuePerMember: {
    current: number;
    gridServices: number;
    electricity: number;
    subscription: number;
    trend: number[];
  };
  waitlistVsCapacity: {
    austin: MetroCapacity;
    dallas: MetroCapacity;
    houston: MetroCapacity;
  };
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function CardBadge({ label }: { label: string }) {
  return (
    <span
      style={{
        position: "absolute",
        top: "1rem",
        right: "1rem",
        fontSize: "0.55rem",
        fontWeight: 700,
        letterSpacing: "0.16em",
        color: "var(--accent)",
        textTransform: "uppercase" as const,
        opacity: 0.75,
      }}
    >
      {label}
    </span>
  );
}

function CardLabel({ text }: { text: string }) {
  return (
    <div
      className="metric-label"
      style={{ marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" }}
    >
      {text}
    </div>
  );
}

// Renders a row of thin sparkline bars from a number array
function Sparkline({ values, height = 28 }: { values: number[]; height?: number }) {
  const max = Math.max(...values);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: "2px",
        height: `${height}px`,
        marginTop: "0.75rem",
      }}
    >
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            flex: "0 0 6px",
            height: `${Math.max(15, (v / max) * 100)}%`,
            background:
              i === values.length - 1
                ? "var(--accent)"
                : "linear-gradient(180deg, rgba(0,194,255,0.55), rgba(0,194,255,0.25))",
            borderRadius: "2px 2px 0 0",
          }}
        />
      ))}
    </div>
  );
}

// ── Card 1: Install Velocity ───────────────────────────────────────────────────

function InstallVelocityCard({ data }: { data: DashboardData["installVelocity"] }) {
  const pct = Math.round((data.current / data.target) * 100);
  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="VELOCITY" />

      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
        <span className="metric-num" style={{ color: "var(--text-primary)" }}>
          {data.current}/day
        </span>
      </div>
      <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
        <span style={{ color: "var(--accent)", marginRight: "0.25rem" }}>↑</span>
        target: {data.target}+/day
      </div>

      {/* Progress toward target */}
      <div style={{ marginTop: "0.75rem" }}>
        <div
          style={{
            height: "6px",
            background: "var(--accent-dim)",
            borderRadius: "3px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${pct}%`,
              background: "linear-gradient(90deg, rgba(0,194,255,0.4), var(--accent))",
              borderRadius: "3px",
              transition: "width 0.8s ease",
            }}
          />
        </div>
        <div
          style={{
            fontSize: "0.65rem",
            color: "var(--text-muted)",
            marginTop: "0.3rem",
          }}
        >
          {pct}% of target
        </div>
      </div>

      <Sparkline values={data.trend} />

      <div
        style={{
          marginTop: "0.5rem",
          fontSize: "0.7rem",
          color: "var(--red)",
          fontWeight: 600,
        }}
      >
        Gap: {data.target - data.current} installs/day to close
      </div>

      <CardLabel text="INSTALL VELOCITY" />
    </div>
  );
}

// ── Card 2: Pipeline Backlog ───────────────────────────────────────────────────

function PipelineBacklogCard({ data }: { data: DashboardData["pipelineRatio"] }) {
  const isBottleneck = data.backlogWeeks > 12;
  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="PIPELINE" />

      <div className="metric-num" style={{ color: "var(--text-primary)" }}>
        {data.backlogWeeks} wks
      </div>
      <div
        style={{
          fontSize: "0.72rem",
          color: "var(--text-secondary)",
          marginTop: "0.2rem",
          lineHeight: 1.5,
        }}
      >
        Active pipeline ÷ weekly install capacity
      </div>

      <div
        style={{
          marginTop: "0.75rem",
          padding: "0.6rem 0.75rem",
          background: "rgba(255,255,255,0.03)",
          borderRadius: "6px",
          border: "1px solid var(--border)",
          fontSize: "0.72rem",
          color: "var(--text-secondary)",
          lineHeight: 1.6,
        }}
      >
        {data.activeLeads.toLocaleString()} leads ÷ {data.weeklyInstallCapacity} slots/week
        <br />
        <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>
          = {data.backlogWeeks} weeks of backlog
        </span>
      </div>

      {isBottleneck && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            marginTop: "0.75rem",
            fontSize: "0.72rem",
            color: "var(--yellow)",
            fontWeight: 600,
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: "var(--yellow)",
              flexShrink: 0,
            }}
          />
          Bottleneck forming
        </div>
      )}

      <CardLabel text="PIPELINE BACKLOG" />
    </div>
  );
}

// ── Card 3: Funnel Conversion ──────────────────────────────────────────────────

function FunnelConversionCard({ data }: { data: ConversionStage[] }) {
  const top5 = data.slice(0, 5);
  const labels: Record<string, string> = {
    "Website Visit": "Website",
    "Address Qual": "Addr Qual",
    "Photo Submission": "Photo Sub",
    "Engineering Review": "Eng Rev",
    "Plan Selection": "Plan Sel",
  };
  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="FUNNEL" />

      <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginTop: "0.25rem" }}>
        {top5.map((stage, i) => {
          const opacity = 1 - i * 0.12;
          return (
            <div
              key={stage.stage}
              style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
            >
              <div
                style={{
                  width: "58px",
                  flexShrink: 0,
                  fontSize: "0.62rem",
                  color: "var(--text-secondary)",
                  textAlign: "right" as const,
                  lineHeight: 1.2,
                }}
              >
                {labels[stage.stage] ?? stage.stage}
              </div>
              <div
                style={{
                  flex: 1,
                  height: "18px",
                  background: "var(--accent-dim)",
                  borderRadius: "2px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${stage.pct}%`,
                    background: `linear-gradient(90deg, rgba(0,194,255,${0.3 + opacity * 0.4}), rgba(0,194,255,${opacity * 0.9}))`,
                    borderRadius: "2px",
                    transition: "width 0.8s ease",
                  }}
                />
              </div>
              <div
                style={{
                  width: "36px",
                  flexShrink: 0,
                  fontSize: "0.65rem",
                  color: i === 0 ? "var(--accent)" : "var(--text-secondary)",
                  textAlign: "right" as const,
                  fontWeight: i === 0 ? 700 : 400,
                }}
              >
                {stage.pct}%
              </div>
            </div>
          );
        })}
      </div>

      <CardLabel text="FUNNEL CONVERSION" />
    </div>
  );
}

// ── Card 4: CAC by Channel ─────────────────────────────────────────────────────

function CacByChannelCard({ data }: { data: CacChannel[] }) {
  const maxCac = Math.max(...data.map((d) => d.cac));

  function cacColor(cac: number): string {
    if (cac < 300) return "var(--green)";
    if (cac <= 700) return "var(--yellow)";
    return "var(--red)";
  }

  function cacBarBg(cac: number): string {
    if (cac < 300) return "linear-gradient(90deg, var(--green-dim), var(--green))";
    if (cac <= 700) return "linear-gradient(90deg, rgba(255,214,0,0.15), var(--yellow))";
    return "linear-gradient(90deg, var(--red-dim), var(--red))";
  }

  // Sort cheapest first so Organic appears at top
  const sorted = [...data].sort((a, b) => a.cac - b.cac);

  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="ACQUISITION" />

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", marginTop: "0.25rem" }}>
        {sorted.map((row) => (
          <div key={row.channel} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: "72px",
                flexShrink: 0,
                fontSize: "0.65rem",
                color: "var(--text-secondary)",
              }}
            >
              {row.channel}
            </div>
            <div
              style={{
                flex: 1,
                height: "16px",
                background: "var(--accent-dim)",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${(row.cac / maxCac) * 100}%`,
                  background: cacBarBg(row.cac),
                  borderRadius: "2px",
                  transition: "width 0.8s ease",
                }}
              />
            </div>
            <div
              style={{
                width: "40px",
                flexShrink: 0,
                fontSize: "0.65rem",
                color: cacColor(row.cac),
                fontWeight: 700,
                textAlign: "right" as const,
              }}
            >
              ${row.cac}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "0.75rem",
          display: "flex",
          gap: "0.75rem",
          fontSize: "0.6rem",
          color: "var(--text-muted)",
        }}
      >
        <span style={{ color: "var(--green)" }}>● &lt;$300 best</span>
        <span style={{ color: "var(--yellow)" }}>● $300–$700 mid</span>
        <span style={{ color: "var(--red)" }}>● &gt;$700 costly</span>
      </div>

      <CardLabel text="CAC BY CHANNEL" />
    </div>
  );
}

// ── Card 5: Revenue Per Member ─────────────────────────────────────────────────

function RevenuePerMemberCard({ data }: { data: DashboardData["revenuePerMember"] }) {
  const total = data.gridServices + data.electricity + data.subscription;

  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="REVENUE" />

      <div className="metric-num" style={{ color: "var(--text-primary)" }}>
        ${data.current}/mo
      </div>
      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)", marginTop: "0.2rem" }}>
        per member
      </div>

      <div
        style={{
          marginTop: "0.75rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.4rem",
        }}
      >
        {[
          { label: "Grid Services", value: data.gridServices, color: "var(--accent)" },
          { label: "Electricity", value: data.electricity, color: "var(--text-secondary)" },
          { label: "Subscription", value: data.subscription, color: "var(--text-muted)" },
        ].map((item) => (
          <div
            key={item.label}
            style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
          >
            <span
              style={{
                display: "inline-block",
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: item.color,
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", flex: 1 }}>
              {item.label}
            </span>
            <span
              style={{
                fontSize: "0.75rem",
                color: item.color,
                fontWeight: 600,
              }}
            >
              ${item.value}
            </span>
            <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", width: "28px", textAlign: "right" as const }}>
              {Math.round((item.value / total) * 100)}%
            </span>
          </div>
        ))}
      </div>

      <Sparkline values={data.trend} height={24} />

      <CardLabel text="REVENUE PER MEMBER" />
    </div>
  );
}

// ── Card 6: Waitlist vs Capacity ───────────────────────────────────────────────

function WaitlistCapacityCard({ data }: { data: DashboardData["waitlistVsCapacity"] }) {
  const metros = [
    { name: "Austin", key: "austin" as const },
    { name: "Dallas", key: "dallas" as const },
    { name: "Houston", key: "houston" as const },
  ];

  const maxWaitlist = Math.max(...metros.map((m) => data[m.key].waitlist));

  function weeksToClose(metro: MetroCapacity): number {
    return Math.round(metro.waitlist / metro.weeklySlots);
  }

  function statusColor(weeks: number): string {
    if (weeks > 100) return "var(--red)";
    if (weeks > 50) return "var(--yellow)";
    return "var(--green)";
  }

  return (
    <div className="card" style={{ position: "relative" }}>
      <CardBadge label="WAITLIST" />

      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.25rem" }}>
        {metros.map((metro) => {
          const d = data[metro.key];
          const weeks = weeksToClose(d);
          const color = statusColor(weeks);
          return (
            <div key={metro.key}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: "0.3rem",
                }}
              >
                <span
                  style={{ fontSize: "0.72rem", color: "var(--text-primary)", fontWeight: 600 }}
                >
                  {metro.name}
                </span>
                <span style={{ fontSize: "0.65rem", color: "var(--text-secondary)" }}>
                  {d.waitlist.toLocaleString()} waitlist / {d.weeklySlots} slots/wk
                </span>
              </div>
              {/* Bar showing waitlist relative to max */}
              <div
                style={{
                  height: "14px",
                  background: "var(--accent-dim)",
                  borderRadius: "2px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${(d.waitlist / maxWaitlist) * 100}%`,
                    background:
                      color === "var(--red)"
                        ? "linear-gradient(90deg, var(--red-dim), var(--red))"
                        : "linear-gradient(90deg, rgba(255,214,0,0.15), var(--yellow))",
                    borderRadius: "2px",
                    transition: "width 0.8s ease",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: "0.2rem",
                  fontSize: "0.62rem",
                  color: color,
                  fontWeight: 600,
                }}
              >
                ~{weeks} wks to clear at current pace
              </div>
            </div>
          );
        })}
      </div>

      <CardLabel text="WAITLIST vs CAPACITY" />
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────────

export default function DashboardMockup() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/metrics/dashboard")
      .then((r) => r.json())
      .then((json: DashboardData) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section
      id="dashboard"
      style={{
        background: "var(--bg-base)",
        paddingTop: "5rem",
        paddingBottom: "5rem",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        {/* Section header */}
        <div className="section-label">WHAT THE GTM DASHBOARD WOULD SHOW</div>
        <h2
          style={{
            fontSize: "1.6rem",
            fontWeight: 700,
            color: "var(--text-primary)",
            margin: "0 0 0.75rem",
            lineHeight: 1.25,
          }}
        >
          What Leadership Sees Every Monday
        </h2>
        <p
          style={{
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
            maxWidth: "600px",
            marginBottom: "2rem",
            lineHeight: 1.65,
          }}
        >
          You can&apos;t manage what you can&apos;t see. Here&apos;s what the GTM team should be
          looking at weekly.
        </p>

        {/* Loading state */}
        {loading && (
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Loading...</p>
        )}

        {/* Dashboard grid */}
        {!loading && data && (
          <>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1rem",
              }}
              className="dashboard-grid"
            >
              <InstallVelocityCard data={data.installVelocity} />
              <PipelineBacklogCard data={data.pipelineRatio} />
              <FunnelConversionCard data={data.conversionByStage} />
              <CacByChannelCard data={data.cacByChannel} />
              <RevenuePerMemberCard data={data.revenuePerMember} />
              <WaitlistCapacityCard data={data.waitlistVsCapacity} />
            </div>

            {/* Callout box */}
            <div
              style={{
                marginTop: "1.5rem",
                padding: "1rem 1.25rem",
                background: "var(--accent-dim2)",
                border: "1px solid var(--accent-dim)",
                borderRadius: "8px",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                lineHeight: 1.65,
              }}
            >
              <span style={{ color: "var(--accent)", fontWeight: 700, marginRight: "0.4rem" }}>
                The metrics missing today:
              </span>
              install capacity visibility in the Sales pipeline, CAC by channel attribution
              end-to-end, and a pipeline &rarr; install backlog number. These are Month 1 and 2 of
              the build plan.
            </div>
          </>
        )}
      </div>

      {/* Responsive override — 3 col on desktop, 2 on tablet, 1 on mobile */}
      <style>{`
        @media (max-width: 900px) {
          .dashboard-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 560px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
