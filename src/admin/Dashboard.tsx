import React, { useState } from "react";
import { DashboardLayout, type DashboardTab } from "./Layout";
import { CollectionsPage } from "./sections/CollectionsPage";
import { ContractorsPage } from "./sections/ContractorsPage";
import { IncidentsPage } from "./sections/IncidentsPage";
import { ReportsPage } from "./sections/ReportsPage";
import { SettingsPage } from "./sections/SettingsPage";

export const DashboardApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>("collections");

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === "collections" && <CollectionsPage />}
      {activeTab === "contractors" && <ContractorsPage />}
      {activeTab === "incidents" && <IncidentsPage />}
      {activeTab === "reports" && <ReportsPage />}
      {activeTab === "settings" && <SettingsPage />}
    </DashboardLayout>
  );
};

export default DashboardApp;