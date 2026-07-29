import React, { useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart3,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  TrendingUp,
  TrendingDown,
  Calendar,
  ChevronDown,
  AlertCircle,
  Package,
  Users,
  Activity,
  X,
} from "lucide-react";

// --------------------------------------------------
// Types
// --------------------------------------------------
type ZoneStatus = "On Track" | "Delayed" | "Completed" | "At Risk";

interface ZoneCollection {
  id: string;
  zone: string;
  region: string;
  completed: number;
  total: number;
  status: ZoneStatus;
  trucksAssigned: number;
  lastUpdated: string;
  trend: "up" | "down" | "stable";
  trendValue: string;
}

interface RecentActivity {
  id: string;
  zone: string;
  action: string;
  time: string;
  status: "success" | "warning" | "info";
  collector: string;
}

// --------------------------------------------------
// Sample Data – Port Harcourt
// --------------------------------------------------
const zonesData: ZoneCollection[] = [
  {
    id: "Z-01",
    zone: "GRA Phase 1 & 2",
    region: "GRA",
    completed: 42,
    total: 48,
    status: "On Track",
    trucksAssigned: 3,
    lastUpdated: "12 mins ago",
    trend: "up",
    trendValue: "+8%",
  },
  {
    id: "Z-02",
    zone: "Trans Amadi Industrial",
    region: "Trans Amadi",
    completed: 31,
    total: 40,
    status: "Delayed",
    trucksAssigned: 2,
    lastUpdated: "28 mins ago",
    trend: "down",
    trendValue: "-12%",
  },
  {
    id: "Z-03",
    zone: "Rumuola & Surroundings",
    region: "Rumuola",
    completed: 38,
    total: 38,
    status: "Completed",
    trucksAssigned: 2,
    lastUpdated: "1 hour ago",
    trend: "up",
    trendValue: "+5%",
  },
  {
    id: "Z-04",
    zone: "Diobu (Mile 1–3)",
    region: "Diobu",
    completed: 19,
    total: 35,
    status: "At Risk",
    trucksAssigned: 2,
    lastUpdated: "45 mins ago",
    trend: "down",
    trendValue: "-18%",
  },
  {
    id: "Z-05",
    zone: "Abuloma Waterfront",
    region: "Abuloma",
    completed: 27,
    total: 30,
    status: "On Track",
    trucksAssigned: 1,
    lastUpdated: "22 mins ago",
    trend: "stable",
    trendValue: "0%",
  },
  {
    id: "Z-06",
    zone: "Rumuokoro Junction",
    region: "Rumuokoro",
    completed: 33,
    total: 36,
    status: "On Track",
    trucksAssigned: 2,
    lastUpdated: "8 mins ago",
    trend: "up",
    trendValue: "+6%",
  },
  {
    id: "Z-07",
    zone: "Elelenwo Estate",
    region: "Elelenwo",
    completed: 24,
    total: 28,
    status: "On Track",
    trucksAssigned: 1,
    lastUpdated: "35 mins ago",
    trend: "up",
    trendValue: "+3%",
  },
  {
    id: "Z-08",
    zone: "Port Harcourt Township",
    region: "Township",
    completed: 15,
    total: 32,
    status: "At Risk",
    trucksAssigned: 2,
    lastUpdated: "1 hour ago",
    trend: "down",
    trendValue: "-22%",
  },
];

const recentActivities: RecentActivity[] = [
  {
    id: "ACT-01",
    zone: "GRA Phase 2",
    action: "Route completed – 14 bins emptied",
    time: "8 mins ago",
    status: "success",
    collector: "Truck #RIW-07",
  },
  {
    id: "ACT-02",
    zone: "Diobu Mile 2",
    action: "Delay reported – traffic congestion",
    time: "22 mins ago",
    status: "warning",
    collector: "Truck #RIW-12",
  },
  {
    id: "ACT-03",
    zone: "Rumuola",
    action: "All scheduled pickups finished",
    time: "41 mins ago",
    status: "success",
    collector: "Truck #RIW-03",
  },
  {
    id: "ACT-04",
    zone: "Trans Amadi",
    action: "Extra load collected from industrial park",
    time: "1 hour ago",
    status: "info",
    collector: "Truck #RIW-09",
  },
  {
    id: "ACT-05",
    zone: "Abuloma",
    action: "Smart bin overflow cleared",
    time: "1.5 hours ago",
    status: "success",
    collector: "Truck #RIW-05",
  },
  {
    id: "ACT-06",
    zone: "Township",
    action: "Low completion – additional truck requested",
    time: "2 hours ago",
    status: "warning",
    collector: "Supervisor",
  },
];

// --------------------------------------------------
// Helpers
// --------------------------------------------------
const statusStyles: Record<ZoneStatus, string> = {
  "On Track": "bg-emerald-100 text-emerald-700",
  Delayed: "bg-amber-100 text-amber-700",
  Completed: "bg-[#35B548]/15 text-[#2d9a3d]",
  "At Risk": "bg-rose-100 text-rose-700",
};

const statusDot: Record<ZoneStatus, string> = {
  "On Track": "bg-emerald-500",
  Delayed: "bg-amber-500",
  Completed: "bg-[#35B548]",
  "At Risk": "bg-rose-500",
};

// --------------------------------------------------
// Component
// --------------------------------------------------
export const CollectionsPage: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [selectedZone, setSelectedZone] = useState<ZoneCollection | null>(null);

  const regions = useMemo(() => {
    const unique = Array.from(new Set(zonesData.map((z) => z.region)));
    return ["All", ...unique.sort()];
  }, []);

  const filteredZones = useMemo(() => {
    if (selectedRegion === "All") return zonesData;
    return zonesData.filter((z) => z.region === selectedRegion);
  }, [selectedRegion]);

  const totalCompleted = filteredZones.reduce((s, z) => s + z.completed, 0);
  const totalScheduled = filteredZones.reduce((s, z) => s + z.total, 0);
  const completionRate =
    totalScheduled > 0
      ? Math.round((totalCompleted / totalScheduled) * 100)
      : 0;
  const activeTrucks = filteredZones.reduce((s, z) => s + z.trucksAssigned, 0);
  const atRiskCount = filteredZones.filter(
    (z) => z.status === "At Risk" || z.status === "Delayed"
  ).length;

  return (
    <div className="space-y-8 font-bricolage">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Collections Analysis
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Real-time performance across Port Harcourt collection zones
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="font-medium">Today • 29 Jul 2026</span>
          </div>

          <div className="relative">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="appearance-none pl-3 pr-9 py-2 text-sm rounded-xl border border-gray-200 bg-white focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === "All" ? "All Regions" : r}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ================= KPI CARDS ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-[#35B548]/10 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-[#35B548]" />
            </div>
            <span className="text-xs font-bold text-[#35B548] bg-[#35B548]/10 px-2 py-0.5 rounded-full">
              Live
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
          <p className="text-xs text-gray-500 mt-1">Overall Completion</p>
          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#35B548] rounded-full transition-all duration-700"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {totalCompleted}
            <span className="text-base font-medium text-gray-400">
              /{totalScheduled}
            </span>
          </p>
          <p className="text-xs text-gray-500 mt-1">Bins Collected Today</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
              <Truck className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{activeTrucks}</p>
          <p className="text-xs text-gray-500 mt-1">Active Collection Trucks</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-rose-600" />
            </div>
            {atRiskCount > 0 && (
              <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
                Attention
              </span>
            )}
          </div>
          <p className="text-2xl font-bold text-gray-900">{atRiskCount}</p>
          <p className="text-xs text-gray-500 mt-1">Zones At Risk / Delayed</p>
        </motion.div>
      </div>

      {/* ================= MAIN CONTENT ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Zone Performance */}
        <div className="xl:col-span-2 space-y-5">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#35B548]" />
                <h3 className="font-bold text-gray-900">Zone Performance</h3>
              </div>
              <span className="text-xs text-gray-400 font-medium">
                {filteredZones.length} zones shown
              </span>
            </div>

            <div className="space-y-4">
              {filteredZones.map((zone, idx) => {
                const percent = Math.round((zone.completed / zone.total) * 100);
                return (
                  <motion.div
                    key={zone.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => setSelectedZone(zone)}
                    className="group p-4 rounded-2xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50/50 transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              statusDot[zone.status]
                            }`}
                          />
                          <h4 className="font-semibold text-gray-900 text-sm truncate group-hover:text-[#35B548] transition-colors">
                            {zone.zone}
                          </h4>
                        </div>
                        <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {zone.region} • {zone.trucksAssigned} truck
                          {zone.trucksAssigned !== 1 ? "s" : ""}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            statusStyles[zone.status]
                          }`}
                        >
                          {zone.status}
                        </span>
                        <div
                          className={`flex items-center gap-0.5 text-xs font-semibold ${
                            zone.trend === "up"
                              ? "text-emerald-600"
                              : zone.trend === "down"
                              ? "text-rose-600"
                              : "text-gray-400"
                          }`}
                        >
                          {zone.trend === "up" ? (
                            <TrendingUp className="w-3.5 h-3.5" />
                          ) : zone.trend === "down" ? (
                            <TrendingDown className="w-3.5 h-3.5" />
                          ) : null}
                          {zone.trendValue}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${
                            percent === 100
                              ? "bg-[#35B548]"
                              : percent >= 70
                              ? "bg-emerald-400"
                              : percent >= 40
                              ? "bg-amber-400"
                              : "bg-rose-400"
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-gray-700 w-12 text-right">
                        {zone.completed}/{zone.total}
                      </span>
                    </div>

                    <p className="text-[11px] text-gray-400 mt-2">
                      Updated {zone.lastUpdated}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Fleet Snapshot */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <Truck className="w-5 h-5 text-[#35B548]" />
              <h3 className="font-bold text-gray-900">Fleet Snapshot</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#35B548]/10 flex items-center justify-center">
                    <Activity className="w-4 h-4 text-[#35B548]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      On Route
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Currently active
                    </p>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {activeTrucks}
                </span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Collectors
                    </p>
                    <p className="text-[11px] text-gray-400">Field staff</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  {activeTrucks * 3}
                </span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
                    <Clock className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Avg. Duration
                    </p>
                    <p className="text-[11px] text-gray-400">Per zone</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-gray-900">2.4h</span>
              </div>
            </div>
          </div>

          {/* Live Activity */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <Activity className="w-5 h-5 text-[#35B548]" />
              <h3 className="font-bold text-gray-900">Live Activity</h3>
            </div>

            <div className="space-y-4">
              {recentActivities.map((act, idx) => (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex gap-3"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                      act.status === "success"
                        ? "bg-[#35B548]"
                        : act.status === "warning"
                        ? "bg-amber-500"
                        : "bg-blue-500"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 leading-snug">
                      {act.action}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-400">
                      <span>{act.zone}</span>
                      <span>•</span>
                      <span>{act.collector}</span>
                      <span>•</span>
                      <span>{act.time}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===================== ZONE DETAIL MODAL ===================== */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedZone && (
              <>
                {/* Backdrop – opacity only */}
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
                  onClick={() => setSelectedZone(null)}
                />

                {/* Centering wrapper – no transform */}
                <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
                  <motion.div
                    key="modal"
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 16 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 28,
                    }}
                    className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl pointer-events-auto"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header */}
                    <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-start justify-between z-10">
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-400 tracking-wide mb-1">
                          {selectedZone.id}
                        </p>
                        <h3 className="text-lg font-bold text-gray-900 leading-snug">
                          {selectedZone.zone}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedZone(null)}
                        className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-6">
                      {/* Status + Trend */}
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                            statusStyles[selectedZone.status]
                          }`}
                        >
                          {selectedZone.status}
                        </span>
                        <span
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            selectedZone.trend === "up"
                              ? "bg-emerald-50 text-emerald-700"
                              : selectedZone.trend === "down"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {selectedZone.trend === "up" ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : selectedZone.trend === "down" ? (
                            <TrendingDown className="w-3 h-3" />
                          ) : null}
                          {selectedZone.trendValue} vs yesterday
                        </span>
                      </div>

                      {/* Progress */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                            Collection Progress
                          </h4>
                          <span className="text-sm font-bold text-gray-900">
                            {selectedZone.completed}/{selectedZone.total} bins
                          </span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-700 ${
                              Math.round(
                                (selectedZone.completed / selectedZone.total) *
                                  100
                              ) === 100
                                ? "bg-[#35B548]"
                                : Math.round(
                                    (selectedZone.completed /
                                      selectedZone.total) *
                                      100
                                  ) >= 70
                                ? "bg-emerald-400"
                                : Math.round(
                                    (selectedZone.completed /
                                      selectedZone.total) *
                                      100
                                  ) >= 40
                                ? "bg-amber-400"
                                : "bg-rose-400"
                            }`}
                            style={{
                              width: `${Math.round(
                                (selectedZone.completed / selectedZone.total) *
                                  100
                              )}%`,
                            }}
                          />
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          {Math.round(
                            (selectedZone.completed / selectedZone.total) * 100
                          )}
                          % complete
                        </p>
                      </div>

                      {/* Meta Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                              Region
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedZone.region}, Port Harcourt
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                          <Truck className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                              Trucks Assigned
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedZone.trucksAssigned} truck
                              {selectedZone.trucksAssigned !== 1 ? "s" : ""}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                          <Users className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                              Field Collectors
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedZone.trucksAssigned * 3} staff
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                          <Clock className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                              Last Updated
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedZone.lastUpdated}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button className="flex-1 flex items-center justify-center gap-2 bg-[#35B548] hover:bg-[#2d9a3d] text-white font-semibold py-3 rounded-2xl transition-colors text-sm">
                          <Truck className="w-4 h-4" />
                          Dispatch Extra Truck
                        </button>
                        <button
                          onClick={() => setSelectedZone(null)}
                          className="sm:w-auto px-6 py-3 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
