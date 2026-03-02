"use client";

import { useState } from "react";

type TabId = "month1" | "month2" | "month3";

interface TabData {
  id: TabId;
  label: string;
  header: string;
  objective: string;
  bullets: string[];
  output: string;
}

const tabs: TabData[] = [
  {
    id: "month1",
    label: "Month 1",
    header: "Month 1: Map & Measure",
    objective:
      "Objective: Know exactly where every lead dies between systems.",
    bullets: [
      "Complete end-to-end data flow audit — trace one lead through every system from web visit to install",
      "Build funnel conversion dashboard by metro + channel (HubSpot → BI layer)",
      "Identify and fix the single highest-friction handoff",
      "Document 10 specific gap findings with owners and timelines",
    ],
    output:
      "Output: Shared dashboard leadership checks weekly. Written gap doc with 10 findings.",
  },
  {
    id: "month2",
    label: "Month 2",
    header: "Month 2: Standardize & Route",
    objective:
      "Objective: Clean pipeline data and routing that doesn't require manual intervention.",
    bullets: [
      "Standardize HubSpot deal stages across Austin, Dallas, and Houston",
      "Build metro-based routing logic (Austin capacity ≠ DFW capacity)",
      "Connect referral attribution end-to-end: referrer → lead → signed → install → credit paid",
      "Set SLA targets by stage with alerts for exceptions",
    ],
    output:
      "Output: Clean pipeline data. Automated routing. Referral with closed-loop tracking.",
  },
  {
    id: "month3",
    label: "Month 3",
    header: "Month 3: Connect & Scale",
    objective:
      "Objective: Sales can see install capacity. Leadership sees the system, not anecdotes.",
    bullets: [
      "Build capacity planning view: pipeline count vs projected install slots by metro by week",
      "Ship Retool dashboards for Sales team — lead queue, conversion by channel, install status",
      "Automate weekly GTM health report — goes to Growth team + leadership every Monday morning",
      "Document and hand off all data pipelines with runbooks",
    ],
    output:
      "Output: Sales can commit without overselling. Leadership gets a system brief, not a status update.",
  },
];

export default function TabSwitcher() {
  const [activeTab, setActiveTab] = useState<TabId>("month1");

  const active = tabs.find((t) => t.id === activeTab)!;

  return (
    <section
      id="plan"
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
        <p className="section-label">HOW I&apos;D GET THERE</p>

        {/* H2 */}
        <h2
          style={{
            color: "var(--text-primary)",
            fontSize: "1.6rem",
            fontWeight: 700,
            margin: "0 0 1.75rem 0",
            letterSpacing: "-0.02em",
          }}
        >
          90-Day Build Plan
        </h2>

        {/* Tab bar */}
        <div
          style={{
            display: "flex",
            gap: "0",
            borderBottom: "1px solid var(--border)",
            marginBottom: "1.5rem",
          }}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "0.6rem 1.25rem",
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  background: "none",
                  border: "none",
                  borderBottom: isActive
                    ? "2px solid var(--accent)"
                    : "2px solid transparent",
                  color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  cursor: "pointer",
                  transition: "color 0.15s",
                  marginBottom: "-1px",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  if (!isActive)
                    (e.currentTarget as HTMLButtonElement).style.color =
                      "var(--text-secondary)";
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab content */}
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "1.5rem 2rem",
          }}
        >
          {/* Header */}
          <p
            style={{
              color: "var(--text-primary)",
              fontWeight: 600,
              fontSize: "1rem",
              margin: "0 0 0.4rem 0",
            }}
          >
            {active.header}
          </p>

          {/* Objective */}
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "0.85rem",
              fontStyle: "italic",
              margin: "0 0 1rem 0",
            }}
          >
            {active.objective}
          </p>

          {/* Bullet list */}
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              margin: "0 0 1rem 0",
              display: "flex",
              flexDirection: "column",
              gap: "0.55rem",
            }}
          >
            {active.bullets.map((bullet, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  gap: "0.6rem",
                  alignItems: "flex-start",
                  color: "var(--text-secondary)",
                  fontSize: "0.875rem",
                  lineHeight: 1.55,
                }}
              >
                <span
                  style={{
                    color: "var(--accent)",
                    flexShrink: 0,
                    marginTop: "0.05em",
                  }}
                >
                  •
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          {/* Output box */}
          <div
            style={{
              background: "var(--accent-dim2)",
              borderLeft: "3px solid var(--accent)",
              padding: "0.75rem 1rem",
              marginTop: "1rem",
              borderRadius: "0 4px 4px 0",
              color: "var(--text-secondary)",
              fontSize: "0.85rem",
              lineHeight: 1.5,
            }}
          >
            {active.output}
          </div>
        </div>
      </div>
    </section>
  );
}
