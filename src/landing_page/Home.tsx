
import DashboardOverview from "./sections/DashBoardOverview";
import Hero from "./hero/Hero";
import WasteCollections from "./sections/WasteCollections";
import WasteAnalysis from "./sections/WasteAnalysis";
import WasteReports from "./sections/WasteReports";
import IncidentReportingPage from "./sections/IncidentReporting";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <div id="home">
        <Hero />
      </div>
      <div id="collections">
        <WasteCollections />
      </div>
      <div id="analytics">
        <WasteAnalysis />
      </div>
      <div id="reports">
        <WasteReports />
      </div>
      <div id="dashboard">
        <DashboardOverview />
      </div>
      <div id="incident-reporting">
        <IncidentReportingPage />
      </div>
    </div>
  );
};

export default Home;
