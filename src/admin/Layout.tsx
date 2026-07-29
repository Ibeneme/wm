import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trash2,
  BarChart3,
  Briefcase,
  AlertTriangle,
  FileText,
  Settings,
  Search,
//   Bell,
//   Plus,
  Menu,
  X,
  ChevronLeft,
  MoreVertical,
} from "lucide-react";

// Explicitly export the union type
export type DashboardTab =
  | "collections"
  | "contractors"
  | "incidents"
  | "reports"
  | "settings";

interface LayoutProps {
  activeTab: DashboardTab;
  setActiveTab: (tab: DashboardTab) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<LayoutProps> = ({
  activeTab,
  setActiveTab,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    {
      id: "collections" as DashboardTab,
      label: "Collections Analysis",
      icon: BarChart3,
      badge: "Live",
    },
    {
      id: "contractors" as DashboardTab,
      label: "Contractors Fleet",
      icon: Briefcase,
      badge: "3 Active",
    },
    {
      id: "incidents" as DashboardTab,
      label: "Incident Reporting",
      icon: AlertTriangle,
      badge: "1 High",
    },
    {
      id: "reports" as DashboardTab,
      label: "Digital Records",
      icon: FileText,
      badge: null,
    },
    {
      id: "settings" as DashboardTab,
      label: "Management Settings",
      icon: Settings,
      badge: null,
    },
  ];

  return (
    <div className="h-screen bg-gray-50 text-gray-900 font-['Bricolage_Grotesque'] flex overflow-hidden">
      {/* ================= DESKTOP SIDEBAR ================= */}
      <aside
        className={`hidden lg:flex flex-col justify-between border-r border-gray-200 bg-white transition-all duration-300 z-30 h-full shrink-0 ${
          sidebarOpen ? "w-72" : "w-20"
        }`}
      >
        <div className="flex flex-col h-full justify-between">
          <div>
            {/* Header / Brand */}
            <div
              className={`h-20 flex items-center border-b border-gray-100 transition-all ${
                sidebarOpen ? "px-6 justify-between" : "px-0 justify-center"
              }`}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-2xl bg-[#35B548] text-white flex items-center justify-center shrink-0">
                  <Trash2 className="w-5 h-5" />
                </div>
                {sidebarOpen && (
                  <span className="font-bold text-lg tracking-tight whitespace-nowrap">
                    RIWAMA - <span className="text-[#35B548]">ADMIN</span>
                  </span>
                )}
              </div>
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                title={sidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
                className={`p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors ${
                  !sidebarOpen ? "hidden" : "block"
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            </div>

            {/* Expand button when collapsed */}
            {!sidebarOpen && (
              <div className="flex justify-center py-2 border-b border-gray-100">
                <button
                  onClick={() => setSidebarOpen(true)}
                  title="Expand Sidebar"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <Menu className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Navigation */}
            <nav className="p-3 space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    title={!sidebarOpen ? item.label : undefined}
                    className={`w-full flex items-center py-3 rounded-2xl text-sm font-medium transition-all ${
                      sidebarOpen
                        ? "justify-between px-4"
                        : "justify-center px-0"
                    } ${
                      isActive
                        ? "bg-[#35B548]/10 text-[#35B548] font-semibold"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        className={`w-5 h-5 shrink-0 ${
                          isActive ? "text-[#35B548]" : "text-gray-400"
                        }`}
                      />
                      {sidebarOpen && (
                        <span className="whitespace-nowrap">{item.label}</span>
                      )}
                    </div>
                    {sidebarOpen && item.badge && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-[#35B548] text-white"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Profile Footer */}
          <div className="p-3 border-t border-gray-100">
            {sidebarOpen ? (
              <div className="p-3 bg-gray-50 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    AD
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-semibold text-gray-900 truncate">
                      Admin Director
                    </p>
                    <p className="text-[10px] text-gray-500 truncate">
                      ops@riwama.gov.ng
                    </p>
                  </div>
                </div>
                <MoreVertical className="w-4 h-4 text-gray-400 cursor-pointer shrink-0" />
              </div>
            ) : (
              <div className="flex justify-center py-1">
                <div
                  title="Admin Director (ops@riwama.gov.ng)"
                  className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-xs cursor-pointer"
                >
                  AD
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden flex"
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-4/5 max-w-sm bg-white h-full p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#35B548] text-white flex items-center justify-center">
                      <Trash2 className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-lg">
                      RIWAMA<span className="text-[#35B548]">ADMIN</span>
                    </span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)}>
                    <X className="w-6 h-6 text-gray-500" />
                  </button>
                </div>
                <nav className="mt-6 space-y-2">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-sm font-medium ${
                          isActive
                            ? "bg-[#35B548]/10 text-[#35B548] font-bold"
                            : "text-gray-600"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-5 h-5" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              isActive
                                ? "bg-[#35B548] text-white"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
              {/* Mobile User Profile */}
              <div className="pt-4 border-t border-gray-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-sm">
                  AD
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">
                    Admin Director
                  </p>
                  <p className="text-[10px] text-gray-500">ops@riwama.gov.ng</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= MAIN VIEWPORT ================= */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <header className="h-20 shrink-0 bg-white border-b border-gray-200 px-4 sm:px-8 flex items-center justify-between z-20">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-gray-600 rounded-xl hover:bg-gray-100"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative hidden sm:block w-72 md:w-96">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search collection zones, contractors, tickets..."
                className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] transition-colors bg-gray-50/50"
              />
            </div>
          </div>
          {/* <div className="flex items-center gap-3">
            <button className="relative p-2.5 rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#35B548]" />
            </button>
            <button className="hidden sm:flex items-center gap-2 bg-gray-900 hover:bg-black text-white px-5 py-2.5 rounded-full text-xs font-semibold transition-all ">
              <Plus className="w-4 h-4" />
              <span>Schedule Pickup</span>
            </button>
          </div> */}
        </header>

        {/* Only this area scrolls */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl w-full mx-auto space-y-8">{children}</div>
        </main>
      </div>
    </div>
  );
};
