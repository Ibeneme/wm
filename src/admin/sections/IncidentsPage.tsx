import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  X,
  Clock,
  User,
  AlertTriangle,
  CheckCircle2,
  Image as ImageIcon,
  Filter,
  ChevronDown,
} from "lucide-react";
import { createPortal } from "react-dom";

// --------------------------------------------------
// Types
// --------------------------------------------------
type Priority = "High" | "Medium" | "Low";
type Status = "Open" | "In Progress" | "Resolved";

interface Incident {
  id: string;
  resident: string;
  issue: string;
  description: string;
  location: string;
  region: string; // Port Harcourt area
  priority: Priority;
  status: Status;
  time: string;
  reportedAt: string;
  image: string;
  contact?: string;
}

// --------------------------------------------------
// Sample data – Port Harcourt regions
// --------------------------------------------------
const incidentsData: Incident[] = [
  {
    id: "INC-901",
    resident: "Eleanor Vance",
    issue: "Overflowing Smart Bin at Park Avenue",
    description:
      "The smart bin near the junction has been overflowing for over 48 hours. Residents are dumping waste beside it. Strong odor and flies reported.",
    location: "452 Park Ave, Near Junction",
    region: "GRA",
    priority: "High",
    status: "Open",
    time: "10 mins ago",
    reportedAt: "29 Jul 2026 • 05:32 AM",
    image:
      "https://images.unsplash.com/photo-1576037728058-ab2c538ac8d0?q=80&w=1746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    contact: "+234 803 456 7890",
  },
  {
    id: "INC-884",
    resident: "Marcus Brody",
    issue: "Missed Bulk Recycling Pickup",
    description:
      "Scheduled bulk recycling pickup was missed for the third consecutive week. Cardboard and plastic still sitting outside the compound.",
    location: "128 Oak Street",
    region: "Trans Amadi",
    priority: "Medium",
    status: "In Progress",
    time: "45 mins ago",
    reportedAt: "29 Jul 2026 • 04:57 AM",
    image:
      "https://images.unsplash.com/photo-1612965110667-4175024b0dcc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdhc3RlfGVufDB8fDB8fHww",
    contact: "+234 701 234 5678",
  },
  {
    id: "INC-750",
    resident: "Sarah Jenkins",
    issue: "Damaged Bin Lid Replacement Request",
    description:
      "The lid of the communal bin is completely broken. Rainwater enters and waste becomes waterlogged. Request for urgent replacement.",
    location: "89 Pine Road",
    region: "Rumuola",
    priority: "Low",
    status: "Open",
    time: "2 hours ago",
    reportedAt: "29 Jul 2026 • 03:40 AM",
    image:
      "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FzdGV8ZW58MHx8MHx8fDA%3D",
    contact: "+234 809 876 5432",
  },
  {
    id: "INC-912",
    resident: "Chinedu Okoro",
    issue: "Illegal Dumping beside Market",
    description:
      "Large pile of household waste and plastic bags dumped behind the market. Attracting rodents and blocking drainage.",
    location: "Mile 1 Market Backside",
    region: "Diobu",
    priority: "High",
    status: "Open",
    time: "1 hour ago",
    reportedAt: "29 Jul 2026 • 04:38 AM",
    image:
      "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=800&q=80",
    contact: "+234 812 345 6789",
  },
  {
    id: "INC-867",
    resident: "Ngozi Eze",
    issue: "Blocked Drainage due to Plastic Waste",
    description:
      "Drainage channel completely blocked by plastic bottles and sachets after last rain. Flooding risk on the street.",
    location: "12 Abuloma Road",
    region: "Abuloma",
    priority: "High",
    status: "In Progress",
    time: "3 hours ago",
    reportedAt: "29 Jul 2026 • 02:40 AM",
    image:
      "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FzdGV8ZW58MHx8MHx8fDA%3D",
    contact: "+234 805 987 6543",
  },
  {
    id: "INC-830",
    resident: "Ibrahim Musa",
    issue: "Burning of Waste in Open Space",
    description:
      "Residents are burning mixed waste in an open field. Thick black smoke affecting nearby houses and school.",
    location: "Open field near Primary School",
    region: "Rumuokoro",
    priority: "High",
    status: "Open",
    time: "5 hours ago",
    reportedAt: "29 Jul 2026 • 12:40 AM",
    image:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80",
    contact: "+234 706 123 4567",
  },
  {
    id: "INC-799",
    resident: "Blessing Amadi",
    issue: "Missing Smart Bin",
    description:
      "The smart bin that was installed last month has disappeared. Residents now have nowhere to dispose of waste properly.",
    location: "Opposite First Bank",
    region: "Elelenwo",
    priority: "Medium",
    status: "Open",
    time: "6 hours ago",
    reportedAt: "28 Jul 2026 • 11:40 PM",
    image:
      "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FzdGV8ZW58MHx8MHx8fDA%3D",
    contact: "+234 813 456 7891",
  },
  {
    id: "INC-745",
    resident: "Tunde Bakare",
    issue: "Overflowing Skip at Estate Gate",
    description:
      "The large skip at the estate entrance is full and overflowing. Waste is spilling onto the road.",
    location: "Estate Main Gate",
    region: "GRA",
    priority: "Medium",
    status: "Resolved",
    time: "1 day ago",
    reportedAt: "28 Jul 2026 • 05:40 AM",
    image:
      "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FzdGV8ZW58MHx8MHx8fDA%3D",
    contact: "+234 802 345 6789",
  },
  {
    id: "INC-720",
    resident: "Amaka Nwosu",
    issue: "Broken Collection Truck Report",
    description:
      "The collection truck assigned to this area broke down and left waste uncollected for two days.",
    location: "Rumuola Junction",
    region: "Rumuola",
    priority: "Medium",
    status: "In Progress",
    time: "8 hours ago",
    reportedAt: "28 Jul 2026 • 09:40 PM",
    image:
      "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2FzdGV8ZW58MHx8MHx8fDA%3D",
    contact: "+234 807 654 3210",
  },
];

// --------------------------------------------------
// Priority & Status badge helpers
// --------------------------------------------------
const priorityStyles: Record<Priority, string> = {
  High: "bg-rose-100 text-rose-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-gray-200 text-gray-700",
};

const statusStyles: Record<Status, string> = {
  Open: "bg-blue-100 text-blue-700",
  "In Progress": "bg-indigo-100 text-indigo-700",
  Resolved: "bg-emerald-100 text-emerald-700",
};

// --------------------------------------------------
// Component
// --------------------------------------------------
export const IncidentsPage: React.FC = () => {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(
    null
  );
  const [groupByRegion, setGroupByRegion] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<string>("All");

  // Unique regions for filter
  const regions = useMemo(() => {
    const unique = Array.from(new Set(incidentsData.map((i) => i.region)));
    return ["All", ...unique.sort()];
  }, []);

  // Filtered incidents
  const filteredIncidents = useMemo(() => {
    if (selectedRegion === "All") return incidentsData;
    return incidentsData.filter((i) => i.region === selectedRegion);
  }, [selectedRegion]);

  // Grouped by region
  const groupedIncidents = useMemo(() => {
    if (!groupByRegion) return { "All Incidents": filteredIncidents };

    return filteredIncidents.reduce<Record<string, Incident[]>>((acc, inc) => {
      if (!acc[inc.region]) acc[inc.region] = [];
      acc[inc.region].push(inc);
      return acc;
    }, {});
  }, [filteredIncidents, groupByRegion]);

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100  space-y-6 font-bricolage">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">
            Incident & Resident Tickets
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Track overflow alerts, complaints and field reports across Port
            Harcourt.
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Region Filter */}
          <div className="relative">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-[#35B548] cursor-pointer"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === "All" ? "All Regions" : r}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Group Toggle */}
          <button
            onClick={() => setGroupByRegion((prev) => !prev)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
              groupByRegion
                ? "bg-[#35B548]/10 border-[#35B548]/30 text-[#35B548]"
                : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <Filter className="w-4 h-4" />
            {groupByRegion ? "Grouped by Region" : "Show Flat List"}
          </button>
        </div>
      </div>

      {/* Incident Groups */}
      <div className="space-y-8">
        {Object.entries(groupedIncidents).map(([region, items]) => (
          <div key={region}>
            {/* Region Header (only when grouping) */}
            {groupByRegion && (
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#35B548]" />
                  <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                    {region}
                  </h4>
                </div>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500">
                  {items.length} ticket{items.length !== 1 ? "s" : ""}
                </span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>
            )}

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {items.map((inc) => (
                <motion.div
                  key={inc.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="group rounded-2xl border border-gray-100 bg-gray-50/40 overflow-hidden hover:border-gray-200 transition-all cursor-pointer flex flex-col"
                  onClick={() => setSelectedIncident(inc)}
                >
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden bg-gray-200">
                    <img
                      src={inc.image}
                      alt={inc.issue}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-white/90 tracking-wide">
                        {inc.id}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          priorityStyles[inc.priority]
                        }`}
                      >
                        {inc.priority}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 flex flex-col flex-1 space-y-3">
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2">
                        {inc.issue}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                        <span className="truncate">
                          {inc.location} • {inc.region}
                        </span>
                      </p>
                    </div>

                    <div className="mt-auto pt-3 border-t border-gray-200/70 flex items-center justify-between text-xs">
                      <span className="text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {inc.time}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          statusStyles[inc.status]
                        }`}
                      >
                        {inc.status}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}

        {filteredIncidents.length === 0 && (
          <div className="py-16 text-center text-gray-400">
            <AlertTriangle className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm font-medium">
              No incidents found in this region.
            </p>
          </div>
        )}
      </div>

      {/* ===================== DETAIL MODAL ===================== */}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedIncident && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedIncident(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto "
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Image */}
                  <div className="relative h-56 sm:h-64">
                    <img
                      src={selectedIncident.image}
                      alt={selectedIncident.issue}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* Close button */}
                    <button
                      onClick={() => setSelectedIncident(null)}
                      className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    {/* Badges on image */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-white tracking-wide">
                        {selectedIncident.id}
                      </span>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            priorityStyles[selectedIncident.priority]
                          }`}
                        >
                          {selectedIncident.priority} Priority
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            statusStyles[selectedIncident.status]
                          }`}
                        >
                          {selectedIncident.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Modal Body */}
                  <div className="p-6 sm:p-8 space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 leading-snug">
                        {selectedIncident.issue}
                      </h3>
                      <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                        {selectedIncident.description}
                      </p>
                    </div>

                    {/* Meta Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <User className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Reported by
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedIncident.resident}
                          </p>
                          {selectedIncident.contact && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {selectedIncident.contact}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Location
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedIncident.location}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {selectedIncident.region}, Port Harcourt
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <Clock className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Reported At
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedIncident.reportedAt}
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {selectedIncident.time}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <ImageIcon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Evidence
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            Photo attached
                          </p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Submitted by resident
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button className="flex-1 flex items-center justify-center gap-2 bg-[#35B548] hover:bg-[#2d9a3d] text-white font-semibold py-3 rounded-2xl transition-colors text-sm">
                        <CheckCircle2 className="w-4 h-4" />
                        Mark as Resolved
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white font-semibold py-3 rounded-2xl transition-colors text-sm">
                        Assign Contractor
                      </button>
                      <button
                        onClick={() => setSelectedIncident(null)}
                        className="sm:w-auto px-6 py-3 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-colors"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
};
