import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BusinessContext from "@/components/BusinessContext";
import SwimlaneDiagram from "@/components/SwimlaneDiagram";
import DashboardMockup from "@/components/DashboardMockup";
import TabSwitcher from "@/components/TabSwitcher";
import TrackRecordTable from "@/components/TrackRecordTable";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main style={{ background: "var(--bg-base)", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <BusinessContext />
      <SwimlaneDiagram mode="current" />
      <SwimlaneDiagram mode="target" />
      <DashboardMockup />
      <TabSwitcher />
      <TrackRecordTable />
      <Footer />
    </main>
  );
}
