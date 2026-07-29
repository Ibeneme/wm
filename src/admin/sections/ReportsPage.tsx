import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Search,
  Download,
  Filter,
  ChevronDown,
  Calendar,
  MapPin,
  Eye,
  X,
  File,
  FileSpreadsheet,
  FileImage,
  Clock,
  User,
  CheckCircle2,
  AlertTriangle,
  Archive,
  FolderOpen,
  Tag,
} from "lucide-react";
import { createPortal } from "react-dom";
// --------------------------------------------------
// Types
// --------------------------------------------------
type RecordCategory =
  | "Collection Log"
  | "Incident Report"
  | "Contractor Report"
  | "Audit File"
  | "Waste Volume"
  | "Complaint Archive";

type RecordStatus = "Final" | "Draft" | "Archived" | "Under Review";

interface DigitalRecord {
  id: string;
  title: string;
  category: RecordCategory;
  region: string;
  date: string;
  uploadedBy: string;
  status: RecordStatus;
  fileType: "pdf" | "xlsx" | "image" | "doc";
  size: string;
  description: string;
  tags: string[];
  relatedTo?: string;
}

// --------------------------------------------------
// Sample Data – Port Harcourt
// --------------------------------------------------
const recordsData: DigitalRecord[] = [
  {
    id: "REC-2401",
    title: "Daily Collection Summary – GRA Phase 1 & 2",
    category: "Collection Log",
    region: "GRA",
    date: "29 Jul 2026",
    uploadedBy: "Supervisor Okon",
    status: "Final",
    fileType: "pdf",
    size: "1.4 MB",
    description:
      "Complete daily collection log covering all smart bins and scheduled routes in GRA Phase 1 and Phase 2. Includes truck assignment, completion percentage and exceptions.",
    tags: ["Daily", "GRA", "Completed"],
    relatedTo: "Zone Z-01",
  },
  {
    id: "REC-2398",
    title: "Incident Report – Overflowing Bin at Park Avenue",
    category: "Incident Report",
    region: "GRA",
    date: "29 Jul 2026",
    uploadedBy: "Field Officer Amadi",
    status: "Final",
    fileType: "pdf",
    size: "2.1 MB",
    description:
      "Detailed incident report with photo evidence of overflowing smart bin. Includes resident complaint, location coordinates and recommended action.",
    tags: ["High Priority", "Overflow", "Photo Evidence"],
    relatedTo: "INC-901",
  },
  {
    id: "REC-2395",
    title: "Weekly Waste Volume Report – Trans Amadi",
    category: "Waste Volume",
    region: "Trans Amadi",
    date: "28 Jul 2026",
    uploadedBy: "Data Analyst Chioma",
    status: "Final",
    fileType: "xlsx",
    size: "860 KB",
    description:
      "Aggregated waste volume data for the industrial area. Tonnage by day, bin type breakdown and comparison with previous week.",
    tags: ["Weekly", "Industrial", "Tonnage"],
  },
  {
    id: "REC-2389",
    title: "Contractor Performance – July Week 4",
    category: "Contractor Report",
    region: "All Regions",
    date: "28 Jul 2026",
    uploadedBy: "Admin Director",
    status: "Under Review",
    fileType: "pdf",
    size: "3.2 MB",
    description:
      "Performance scorecard for all active contractors. On-time rate, missed collections, complaints received and fuel usage summary.",
    tags: ["Weekly", "Performance", "Contractors"],
  },
  {
    id: "REC-2382",
    title: "Photo Evidence – Illegal Dumping Diobu",
    category: "Incident Report",
    region: "Diobu",
    date: "27 Jul 2026",
    uploadedBy: "Field Officer Musa",
    status: "Final",
    fileType: "image",
    size: "4.7 MB",
    description:
      "Set of geolocated photos showing illegal dumping behind Mile 1 Market. Submitted as supporting evidence for enforcement action.",
    tags: ["Illegal Dumping", "Evidence", "Enforcement"],
    relatedTo: "INC-912",
  },
  {
    id: "REC-2375",
    title: "Monthly Audit – Collection Efficiency June 2026",
    category: "Audit File",
    region: "All Regions",
    date: "26 Jul 2026",
    uploadedBy: "Internal Audit",
    status: "Archived",
    fileType: "pdf",
    size: "5.8 MB",
    description:
      "Full monthly audit of collection efficiency across all Port Harcourt zones. Includes KPI trends, variance analysis and recommendations.",
    tags: ["Monthly", "Audit", "KPI"],
  },
  {
    id: "REC-2368",
    title: "Resident Complaint Archive – Rumuola",
    category: "Complaint Archive",
    region: "Rumuola",
    date: "25 Jul 2026",
    uploadedBy: "Call Centre Lead",
    status: "Final",
    fileType: "xlsx",
    size: "1.1 MB",
    description:
      "Compiled list of all resident complaints received from Rumuola in the last 14 days with resolution status and response time.",
    tags: ["Complaints", "Resolution", "SLA"],
  },
  {
    id: "REC-2361",
    title: "Route Completion Log – Abuloma Waterfront",
    category: "Collection Log",
    region: "Abuloma",
    date: "25 Jul 2026",
    uploadedBy: "Truck #RIW-05",
    status: "Final",
    fileType: "pdf",
    size: "980 KB",
    description:
      "GPS-tracked route completion report for Abuloma waterfront collection. Start/end times, bins serviced and any deviations noted.",
    tags: ["Route", "GPS", "Daily"],
  },
  {
    id: "REC-2354",
    title: "Smart Bin Sensor Data Export – July",
    category: "Waste Volume",
    region: "All Regions",
    date: "24 Jul 2026",
    uploadedBy: "IoT System",
    status: "Final",
    fileType: "xlsx",
    size: "2.4 MB",
    description:
      "Raw and aggregated fill-level data from all deployed smart bins for the month of July. Useful for capacity planning.",
    tags: ["IoT", "Sensors", "Capacity"],
  },
  {
    id: "REC-2347",
    title: "Enforcement Notice – Open Burning Rumuokoro",
    category: "Incident Report",
    region: "Rumuokoro",
    date: "23 Jul 2026",
    uploadedBy: "Enforcement Unit",
    status: "Draft",
    fileType: "doc",
    size: "420 KB",
    description:
      "Draft enforcement notice regarding open burning of waste near Rumuokoro Primary School. Awaiting legal review before issuance.",
    tags: ["Enforcement", "Draft", "Open Burning"],
    relatedTo: "INC-830",
  },
  {
    id: "REC-2340",
    title: "Fleet Fuel Consumption – Week 30",
    category: "Contractor Report",
    region: "All Regions",
    date: "22 Jul 2026",
    uploadedBy: "Fleet Manager",
    status: "Final",
    fileType: "xlsx",
    size: "670 KB",
    description:
      "Fuel usage breakdown per truck and per contractor for week 30. Includes cost analysis and efficiency ranking.",
    tags: ["Fuel", "Fleet", "Cost"],
  },
  {
    id: "REC-2333",
    title: "Township Collection Gap Analysis",
    category: "Audit File",
    region: "Township",
    date: "21 Jul 2026",
    uploadedBy: "Operations Lead",
    status: "Under Review",
    fileType: "pdf",
    size: "1.9 MB",
    description:
      "Analysis of persistent collection gaps in Port Harcourt Township. Root causes and proposed corrective actions.",
    tags: ["Gap Analysis", "Township", "Action Plan"],
  },
];

// --------------------------------------------------
// Helpers
// --------------------------------------------------
const categoryStyles: Record<RecordCategory, string> = {
  "Collection Log": "bg-emerald-50 text-emerald-700",
  "Incident Report": "bg-rose-50 text-rose-700",
  "Contractor Report": "bg-indigo-50 text-indigo-700",
  "Audit File": "bg-purple-50 text-purple-700",
  "Waste Volume": "bg-blue-50 text-blue-700",
  "Complaint Archive": "bg-amber-50 text-amber-700",
};

const statusStyles: Record<RecordStatus, string> = {
  Final: "bg-[#35B548]/15 text-[#2d9a3d]",
  Draft: "bg-gray-100 text-gray-600",
  Archived: "bg-slate-100 text-slate-600",
  "Under Review": "bg-amber-100 text-amber-700",
};

const fileIcons = {
  pdf: FileText,
  xlsx: FileSpreadsheet,
  image: FileImage,
  doc: File,
};

const fileColors = {
  pdf: "text-rose-500 bg-rose-50",
  xlsx: "text-emerald-600 bg-emerald-50",
  image: "text-blue-500 bg-blue-50",
  doc: "text-indigo-500 bg-indigo-50",
};

// --------------------------------------------------
// Component
// --------------------------------------------------
export const ReportsPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedRegion, setSelectedRegion] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedRecord, setSelectedRecord] = useState<DigitalRecord | null>(
    null
  );

  const categories = [
    "All",
    "Collection Log",
    "Incident Report",
    "Contractor Report",
    "Audit File",
    "Waste Volume",
    "Complaint Archive",
  ];

  const regions = useMemo(() => {
    const unique = Array.from(new Set(recordsData.map((r) => r.region)));
    return ["All", ...unique.sort()];
  }, []);

  const statuses = ["All", "Final", "Draft", "Under Review", "Archived"];

  const filteredRecords = useMemo(() => {
    return recordsData.filter((rec) => {
      const matchesSearch =
        rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.tags.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase())
        );

      const matchesCategory =
        selectedCategory === "All" || rec.category === selectedCategory;
      const matchesRegion =
        selectedRegion === "All" || rec.region === selectedRegion;
      const matchesStatus =
        selectedStatus === "All" || rec.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesRegion && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedRegion, selectedStatus]);

  // Stats
  const totalRecords = recordsData.length;
  const finalCount = recordsData.filter((r) => r.status === "Final").length;
  const underReviewCount = recordsData.filter(
    (r) => r.status === "Under Review"
  ).length;
  const thisWeekCount = recordsData.filter((r) =>
    ["29 Jul 2026", "28 Jul 2026", "27 Jul 2026", "26 Jul 2026"].includes(
      r.date
    )
  ).length;

  return (
    <div className="space-y-8 font-bricolage">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Digital Records
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Central archive of collection logs, incident reports, audits and
            contractor documents
          </p>
        </div>
      </div>

      {/* ================= KPI STRIP ================= */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 ">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-[#35B548]/10 flex items-center justify-center">
              <Archive className="w-4 h-4 text-[#35B548]" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Total Records
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{totalRecords}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 ">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Finalised
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{finalCount}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 ">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              Under Review
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{underReviewCount}</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-5 ">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
              <FolderOpen className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
              This Week
            </span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{thisWeekCount}</p>
        </div>
      </div>

      {/* ================= FILTERS & SEARCH ================= */}
      <div className="bg-white rounded-3xl border border-gray-100  p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, ID, tags or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] bg-gray-50/50 transition-colors"
            />
          </div>

          {/* Category */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none w-full sm:w-48 pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === "All" ? "All Categories" : c}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Region */}
          <div className="relative">
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="appearance-none w-full sm:w-44 pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
            >
              {regions.map((r) => (
                <option key={r} value={r}>
                  {r === "All" ? "All Regions" : r}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          {/* Status */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="appearance-none w-full sm:w-40 pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
            >
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s === "All" ? "All Statuses" : s}
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* ================= RECORDS GRID ================= */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {filteredRecords.length}
            </span>{" "}
            record{filteredRecords.length !== 1 ? "s" : ""}
          </p>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 py-20 text-center">
            <FileText className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-500">
              No records match your filters
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Try adjusting search or filter criteria
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredRecords.map((rec, idx) => {
              const FileIcon = fileIcons[rec.fileType];
              return (
                <motion.div
                  key={rec.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  onClick={() => setSelectedRecord(rec)}
                  className="group bg-white rounded-2xl border border-gray-100   hover:border-gray-200 transition-all cursor-pointer overflow-hidden flex flex-col"
                >
                  {/* Card Header */}
                  <div className="p-5 pb-4 flex-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          fileColors[rec.fileType]
                        }`}
                      >
                        <FileIcon className="w-5 h-5" />
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          statusStyles[rec.status]
                        }`}
                      >
                        {rec.status}
                      </span>
                    </div>

                    <h4 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[#35B548] transition-colors">
                      {rec.title}
                    </h4>

                    <div className="flex items-center gap-2 mb-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          categoryStyles[rec.category]
                        }`}
                      >
                        {rec.category}
                      </span>
                      <span className="text-[11px] text-gray-400 font-medium">
                        {rec.id}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs text-gray-500">
                      <p className="flex items-center gap-1.5">
                        <MapPin className="w-3 h-3 text-gray-400" />
                        {rec.region}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <Calendar className="w-3 h-3 text-gray-400" />
                        {rec.date}
                      </p>
                      <p className="flex items-center gap-1.5">
                        <User className="w-3 h-3 text-gray-400" />
                        {rec.uploadedBy}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
                    <span className="text-[11px] text-gray-400 font-medium uppercase">
                      {rec.fileType} • {rec.size}
                    </span>
                    <div className="flex items-center gap-1 text-[#35B548] text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* ================= DETAIL MODAL ================= */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedRecord && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
                onClick={() => setSelectedRecord(null)}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto "
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Modal Header */}
                  <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-start justify-between z-10">
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                          fileColors[selectedRecord.fileType]
                        }`}
                      >
                        {React.createElement(
                          fileIcons[selectedRecord.fileType],
                          {
                            className: "w-6 h-6",
                          }
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-gray-400 tracking-wide mb-1">
                          {selectedRecord.id}
                        </p>
                        <h3 className="text-lg font-bold text-gray-900 leading-snug">
                          {selectedRecord.title}
                        </h3>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedRecord(null)}
                      className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors shrink-0"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Modal Body */}
                  <div className="p-6 space-y-6">
                    {/* Status + Category */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          statusStyles[selectedRecord.status]
                        }`}
                      >
                        {selectedRecord.status}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                          categoryStyles[selectedRecord.category]
                        }`}
                      >
                        {selectedRecord.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-gray-100 text-gray-600">
                        {selectedRecord.fileType.toUpperCase()} •{" "}
                        {selectedRecord.size}
                      </span>
                    </div>

                    {/* Description */}
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                        Description
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed">
                        {selectedRecord.description}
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
                            {selectedRecord.region}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <Calendar className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Date
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedRecord.date}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                        <User className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                            Uploaded By
                          </p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedRecord.uploadedBy}
                          </p>
                        </div>
                      </div>

                      {selectedRecord.relatedTo && (
                        <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                          <Tag className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">
                              Related To
                            </p>
                            <p className="text-sm font-semibold text-gray-900">
                              {selectedRecord.relatedTo}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Tags */}
                    {selectedRecord.tags.length > 0 && (
                      <div>
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                          Tags
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedRecord.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                      <button className="flex-1 flex items-center justify-center gap-2 bg-[#35B548] hover:bg-[#2d9a3d] text-white font-semibold py-3 rounded-2xl transition-colors text-sm">
                        <Download className="w-4 h-4" />
                        Download File
                      </button>
                      <button className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white font-semibold py-3 rounded-2xl transition-colors text-sm">
                        <Eye className="w-4 h-4" />
                        Open Preview
                      </button>
                      <button
                        onClick={() => setSelectedRecord(null)}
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
    </div>
  );
};
