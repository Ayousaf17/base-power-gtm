import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BusinessContext from "@/components/BusinessContext";
import SwimlaneDiagram from "@/components/SwimlaneDiagram";
import DashboardMockup from "@/components/DashboardMockup";
import TabSwitcher from "@/components/TabSwitcher";
import TrackRecordTable from "@/components/TrackRecordTable";
import Footer from "@/components/Footer";

function Divider() {
  return (
    <div
      style={{
        borderTop: "1px solid rgba(0, 194, 255, 0.08)",
        marginLeft: "auto",
        marginRight: "auto",
        maxWidth: "72rem",
        padding: "0 1.5rem",
      }}
    />
  );
}

export default function Page() {
  return (
    <main style={{ background: "var(--bg-base)", minHeight: "100vh" }}>
      <Nav />
      {/* 1. The constraint — hook */}
      <Hero />
      <Divider />
      {/* 2. The broken system — establish pain */}
      <SwimlaneDiagram mode="current" />
      <Divider />
      {/* 3. The connected system — the fix */}
      <SwimlaneDiagram mode="target" />
      <Divider />
      {/* 4. What to measure — success definition */}
      <DashboardMockup />
      <Divider />
      {/* 5. The business case — why this matters financially */}
      <BusinessContext />
      <Divider />
      {/* 6. How to get there — the plan */}
      <TabSwitcher />
      <Divider />
      {/* 7. Why I can do it — track record */}
      <TrackRecordTable />
      <Footer />
    </main>
  );
}
