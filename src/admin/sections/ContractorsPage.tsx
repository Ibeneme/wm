import React, { useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Plus,
  Search,
  Truck,
  ShieldCheck,
  AlertTriangle,
  Users,
  Trash2,
  X,
  MapPin,
  Activity,
  ChevronLeft,
  Phone,
  Mail,
  Calendar,
  FileText,
  Car,
  BadgeCheck,
  Clock,
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────
type ContractorStatus = "Active" | "Maintenance" | "Suspended";
type VehicleStatus = "Operational" | "In Workshop" | "Offline";

interface Vehicle {
  plate: string;
  type: string;
  capacity: string;
  year: number;
  status: VehicleStatus;
  lastService: string;
  mileage: number;
}

interface License {
  number: string;
  issuedBy: string;
  issuedDate: string;
  expiryDate: string;
  category: string;
  verified: boolean;
}

interface Contractor {
  id: string;
  name: string;
  region: string;
  activeTrucks: number;
  complianceRate: number;
  status: ContractorStatus;
  contactEmail: string;
  contactPhone: string;
  director: string;
  joinedAt: string;
  address: string;
  vehicles: Vehicle[];
  license: License;
}

const STORAGE_KEY = "riwama_contractors_v1";

const SEED: Contractor[] = [
  {
    id: "CTR-881",
    name: "GreenHaul Eco Logistics",
    region: "Sector 1 & 2 (Port Harcourt City)",
    activeTrucks: 24,
    complianceRate: 98.6,
    status: "Active",
    contactEmail: "ops@greenhaul.ng",
    contactPhone: "+234 803 412 7890",
    director: "Chinedu Okoro",
    joinedAt: "2024-03-12",
    address: "14 Trans-Amadi Industrial Layout, Port Harcourt",
    vehicles: [
      {
        plate: "RVS-482-AB",
        type: "Compactor Truck",
        capacity: "12 tons",
        year: 2022,
        status: "Operational",
        lastService: "2026-06-15",
        mileage: 48200,
      },
      {
        plate: "RVS-193-CD",
        type: "Hook-Lift Truck",
        capacity: "18 tons",
        year: 2021,
        status: "Operational",
        lastService: "2026-05-28",
        mileage: 67100,
      },
      {
        plate: "RVS-771-EF",
        type: "Skip Loader",
        capacity: "8 tons",
        year: 2023,
        status: "In Workshop",
        lastService: "2026-07-01",
        mileage: 21400,
      },
      {
        plate: "RVS-305-GH",
        type: "Tipper Truck",
        capacity: "15 tons",
        year: 2020,
        status: "Operational",
        lastService: "2026-04-10",
        mileage: 89300,
      },
    ],
    license: {
      number: "RIV-ENV-2024-1182",
      issuedBy: "Rivers State Ministry of Environment",
      issuedDate: "2024-02-20",
      expiryDate: "2027-02-19",
      category: "Class A – Municipal Solid Waste",
      verified: true,
    },
  },
  {
    id: "CTR-402",
    name: "CleanCity Environmental",
    region: "Sector 3 (Industrial Zone – Trans-Amadi)",
    activeTrucks: 18,
    complianceRate: 94.2,
    status: "Active",
    contactEmail: "fleet@cleancity.ng",
    contactPhone: "+234 812 556 3341",
    director: "Ngozi Eze",
    joinedAt: "2023-11-08",
    address: "Plot 7, Rumuobiakani, Port Harcourt",
    vehicles: [
      {
        plate: "RVS-610-JK",
        type: "Compactor Truck",
        capacity: "10 tons",
        year: 2021,
        status: "Operational",
        lastService: "2026-06-02",
        mileage: 55400,
      },
      {
        plate: "RVS-228-LM",
        type: "Roll-Off Truck",
        capacity: "20 tons",
        year: 2019,
        status: "Operational",
        lastService: "2026-03-18",
        mileage: 112300,
      },
      {
        plate: "RVS-944-NP",
        type: "Vacuum Tanker",
        capacity: "8,000 L",
        year: 2022,
        status: "Offline",
        lastService: "2026-01-30",
        mileage: 38900,
      },
    ],
    license: {
      number: "RIV-ENV-2023-0891",
      issuedBy: "Rivers State Ministry of Environment",
      issuedDate: "2023-10-15",
      expiryDate: "2026-10-14",
      category: "Class A – Municipal Solid Waste",
      verified: true,
    },
  },
  {
    id: "CTR-319",
    name: "BioWaste Solutions Ltd",
    region: "Sector 4 (Residential East – Elelenwo)",
    activeTrucks: 12,
    complianceRate: 89.0,
    status: "Maintenance",
    contactEmail: "support@biowaste.ng",
    contactPhone: "+234 705 221 9087",
    director: "Ibrahim Musa",
    joinedAt: "2024-01-22",
    address: "22 Old Aba Road, Elelenwo, Port Harcourt",
    vehicles: [
      {
        plate: "RVS-517-QR",
        type: "Compactor Truck",
        capacity: "12 tons",
        year: 2020,
        status: "In Workshop",
        lastService: "2026-07-10",
        mileage: 72100,
      },
      {
        plate: "RVS-083-ST",
        type: "Skip Loader",
        capacity: "6 tons",
        year: 2021,
        status: "Operational",
        lastService: "2026-05-05",
        mileage: 45600,
      },
    ],
    license: {
      number: "RIV-ENV-2024-0045",
      issuedBy: "Rivers State Ministry of Environment",
      issuedDate: "2024-01-05",
      expiryDate: "2027-01-04",
      category: "Class B – Organic & Medical Waste",
      verified: true,
    },
  },
  {
    id: "CTR-155",
    name: "MetroSanitation Partners",
    region: "Sector 5 (Waterfront – Borokiri)",
    activeTrucks: 9,
    complianceRate: 76.4,
    status: "Suspended",
    contactEmail: "admin@metrosan.ng",
    contactPhone: "+234 809 334 1122",
    director: "Adaeze Nwosu",
    joinedAt: "2023-07-30",
    address: "3 Harbour Road, Borokiri, Port Harcourt",
    vehicles: [
      {
        plate: "RVS-366-UV",
        type: "Tipper Truck",
        capacity: "15 tons",
        year: 2018,
        status: "Offline",
        lastService: "2025-11-20",
        mileage: 134500,
      },
      {
        plate: "RVS-802-WX",
        type: "Compactor Truck",
        capacity: "10 tons",
        year: 2019,
        status: "In Workshop",
        lastService: "2026-02-14",
        mileage: 98700,
      },
    ],
    license: {
      number: "RIV-ENV-2023-0512",
      issuedBy: "Rivers State Ministry of Environment",
      issuedDate: "2023-06-18",
      expiryDate: "2026-06-17",
      category: "Class A – Municipal Solid Waste",
      verified: false,
    },
  },
  {
    id: "CTR-670",
    name: "EcoRoute Haulers Ltd",
    region: "Sector 6 (Suburban West – Rumuokoro)",
    activeTrucks: 15,
    complianceRate: 96.1,
    status: "Active",
    contactEmail: "dispatch@ecoroute.ng",
    contactPhone: "+234 816 778 4455",
    director: "Oluwaseun Adeyemi",
    joinedAt: "2024-06-01",
    address: "8 East-West Road, Rumuokoro, Port Harcourt",
    vehicles: [
      {
        plate: "RVS-441-YZ",
        type: "Compactor Truck",
        capacity: "12 tons",
        year: 2023,
        status: "Operational",
        lastService: "2026-06-20",
        mileage: 19800,
      },
      {
        plate: "RVS-129-AA",
        type: "Hook-Lift Truck",
        capacity: "16 tons",
        year: 2022,
        status: "Operational",
        lastService: "2026-05-12",
        mileage: 34200,
      },
      {
        plate: "RVS-558-BB",
        type: "Vacuum Tanker",
        capacity: "10,000 L",
        year: 2021,
        status: "Operational",
        lastService: "2026-04-08",
        mileage: 51200,
      },
    ],
    license: {
      number: "RIV-ENV-2024-1620",
      issuedBy: "Rivers State Ministry of Environment",
      issuedDate: "2024-05-10",
      expiryDate: "2027-05-09",
      category: "Class A – Municipal Solid Waste",
      verified: true,
    },
  },
];

const REGIONS = [
  "Sector 1 & 2 (Port Harcourt City)",
  "Sector 3 (Industrial Zone – Trans-Amadi)",
  "Sector 4 (Residential East – Elelenwo)",
  "Sector 5 (Waterfront – Borokiri)",
  "Sector 6 (Suburban West – Rumuokoro)",
  "Sector 7 (Northern Corridor – Choba)",
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
function loadContractors(): Contractor[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Contractor[];
  } catch {
    /* ignore */
  }
  return SEED;
}

function saveContractors(list: Contractor[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function genId() {
  return `CTR-${Math.floor(100 + Math.random() * 900)}`;
}

// ─── Mini Charts (zero-dep) ──────────────────────────────────────────────────
const BarChart: React.FC<{
  data: { label: string; value: number; color: string }[];
}> = ({ data }) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end gap-3 h-40 px-1">
      {data.map((d) => (
        <div key={d.label} className="flex-1 flex flex-col items-center gap-2">
          <span className="text-[10px] font-bold text-gray-500">{d.value}</span>
          <div
            className="w-full relative rounded-t-xl overflow-hidden bg-gray-100"
            style={{ height: "100%" }}
          >
            <div
              className="absolute bottom-0 left-0 right-0 rounded-t-xl transition-all duration-500"
              style={{
                height: `${(d.value / max) * 100}%`,
                backgroundColor: d.color,
              }}
            />
          </div>
          <span className="text-[10px] font-medium text-gray-400 text-center leading-tight truncate w-full">
            {d.label}
          </span>
        </div>
      ))}
    </div>
  );
};

const PieChart: React.FC<{
  segments: { label: string; value: number; color: string }[];
}> = ({ segments }) => {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  let acc = 0;
  const stops = segments
    .map((seg) => {
      const start = (acc / total) * 100;
      acc += seg.value;
      const end = (acc / total) * 100;
      return `${seg.color} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div className="flex items-center gap-6">
      <div
        className="w-28 h-28 rounded-full shrink-0"
        style={{ background: `conic-gradient(${stops})` }}
      />
      <div className="space-y-2">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-xs">
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ background: s.color }}
            />
            <span className="text-gray-600 font-medium">{s.label}</span>
            <span className="text-gray-400 ml-auto font-bold">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Detail View ─────────────────────────────────────────────────────────────
const ContractorDetail: React.FC<{
  contractor: Contractor;
  onBack: () => void;
  onDelete: (id: string) => void;
}> = ({ contractor, onBack, onDelete }) => {
  const vehicleStatusColor = (s: VehicleStatus) => {
    if (s === "Operational")
      return "bg-emerald-50 text-emerald-700 border-emerald-100";
    if (s === "In Workshop")
      return "bg-amber-50 text-amber-700 border-amber-100";
    return "bg-red-50 text-red-700 border-red-100";
  };

  const daysToExpiry = useMemo(() => {
    const exp = new Date(contractor.license.expiryDate).getTime();
    const now = Date.now();
    return Math.ceil((exp - now) / (1000 * 60 * 60 * 24));
  }, [contractor.license.expiryDate]);

  return (
    <div className="space-y-6">
      {/* Back + header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 text-gray-600 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              {contractor.name}
            </h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {contractor.id} · Directed by {contractor.director}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
              contractor.status === "Active"
                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : contractor.status === "Maintenance"
                ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-red-50 text-red-700 border-red-100"
            }`}
          >
            {contractor.status}
          </span>
          <button
            onClick={() => onDelete(contractor.id)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove
          </button>
        </div>
      </div>

      {/* Profile + License row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-gray-400" />
            Company Profile
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Region
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {contractor.region}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Office Address
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {contractor.address}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Email
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {contractor.contactEmail}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Phone
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {contractor.contactPhone}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Joined Network
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {new Date(contractor.joinedAt).toLocaleDateString("en-NG", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-gray-50 text-gray-500">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Compliance Rate
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden max-w-[100px]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${contractor.complianceRate}%`,
                        backgroundColor:
                          contractor.complianceRate >= 95
                            ? "#35B548"
                            : contractor.complianceRate >= 85
                            ? "#F59E0B"
                            : "#EF4444",
                      }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900">
                    {contractor.complianceRate}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* License card */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-gray-400" />
              Operating License
            </h3>
            {contractor.license.verified ? (
              <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                <BadgeCheck className="w-3 h-3" />
                Verified
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[11px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                <AlertTriangle className="w-3 h-3" />
                Unverified
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-[11px] font-semibold text-gray-400 uppercase">
                License Number
              </p>
              <p className="text-sm font-bold text-gray-900 mt-0.5 font-mono">
                {contractor.license.number}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-gray-400 uppercase">
                Issued By
              </p>
              <p className="text-sm font-medium text-gray-900 mt-0.5">
                {contractor.license.issuedBy}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold text-gray-400 uppercase">
                Category
              </p>
              <p className="text-sm font-medium text-gray-900 mt-0.5">
                {contractor.license.category}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Issued
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {new Date(contractor.license.issuedDate).toLocaleDateString(
                    "en-NG",
                    { day: "numeric", month: "short", year: "numeric" }
                  )}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-400 uppercase">
                  Expires
                </p>
                <p className="text-sm font-medium text-gray-900 mt-0.5">
                  {new Date(contractor.license.expiryDate).toLocaleDateString(
                    "en-NG",
                    { day: "numeric", month: "short", year: "numeric" }
                  )}
                </p>
              </div>
            </div>
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold ${
                daysToExpiry > 90
                  ? "bg-emerald-50 text-emerald-700"
                  : daysToExpiry > 30
                  ? "bg-amber-50 text-amber-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {daysToExpiry > 0
                ? `${daysToExpiry} days until expiry`
                : "License expired"}
            </div>
          </div>
        </div>
      </div>

      {/* Vehicles section */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
              <Car className="w-4 h-4 text-gray-400" />
              Fleet Vehicles
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">
              {contractor.vehicles.length} registered units ·{" "}
              {
                contractor.vehicles.filter((v) => v.status === "Operational")
                  .length
              }{" "}
              operational
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3.5 px-5">Plate Number</th>
                <th className="py-3.5 px-5">Type</th>
                <th className="py-3.5 px-5">Capacity</th>
                <th className="py-3.5 px-5">Year</th>
                <th className="py-3.5 px-5">Mileage</th>
                <th className="py-3.5 px-5">Last Service</th>
                <th className="py-3.5 px-5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {contractor.vehicles.map((v) => (
                <tr
                  key={v.plate}
                  className="hover:bg-gray-50/60 transition-colors"
                >
                  <td className="py-4 px-5">
                    <span className="font-mono font-bold text-sm text-gray-900 bg-gray-100 px-2.5 py-1 rounded-lg">
                      {v.plate}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-sm font-medium text-gray-700">
                    {v.type}
                  </td>
                  <td className="py-4 px-5 text-sm text-gray-600">
                    {v.capacity}
                  </td>
                  <td className="py-4 px-5 text-sm text-gray-600">{v.year}</td>
                  <td className="py-4 px-5 text-sm text-gray-600">
                    {v.mileage.toLocaleString()} km
                  </td>
                  <td className="py-4 px-5 text-sm text-gray-600">
                    {new Date(v.lastService).toLocaleDateString("en-NG", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${vehicleStatusColor(
                        v.status
                      )}`}
                    >
                      {v.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ─── Main Page ───────────────────────────────────────────────────────────────
export const ContractorsPage: React.FC = () => {
  const [contractors, setContractors] = useState<Contractor[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | ContractorStatus>(
    "All"
  );
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    region: REGIONS[0],
    activeTrucks: 5,
    complianceRate: 90,
    status: "Active" as ContractorStatus,
    contactEmail: "",
    contactPhone: "",
    director: "",
    address: "",
  });

  useEffect(() => {
    setContractors(loadContractors());
  }, []);

  const persist = (next: Contractor[]) => {
    setContractors(next);
    saveContractors(next);
  };

  const stats = useMemo(() => {
    const total = contractors.length;
    const active = contractors.filter((c) => c.status === "Active").length;
    const trucks = contractors.reduce((s, c) => s + c.activeTrucks, 0);
    const avgCompliance =
      total === 0
        ? 0
        : contractors.reduce((s, c) => s + c.complianceRate, 0) / total;
    return { total, active, trucks, avgCompliance };
  }, [contractors]);

  const fleetBarData = useMemo(
    () =>
      contractors.slice(0, 6).map((c, i) => ({
        label: c.name.split(" ")[0],
        value: c.activeTrucks,
        color: [
          "#35B548",
          "#3B82F6",
          "#F59E0B",
          "#EF4444",
          "#8B5CF6",
          "#06B6D4",
        ][i % 6],
      })),
    [contractors]
  );

  const statusPie = useMemo(() => {
    const counts = { Active: 0, Maintenance: 0, Suspended: 0 };
    contractors.forEach((c) => counts[c.status]++);
    return [
      { label: "Active", value: counts.Active, color: "#35B548" },
      { label: "Maintenance", value: counts.Maintenance, color: "#F59E0B" },
      { label: "Suspended", value: counts.Suspended, color: "#EF4444" },
    ].filter((s) => s.value > 0);
  }, [contractors]);

  const filtered = useMemo(() => {
    return contractors.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.id.toLowerCase().includes(search.toLowerCase()) ||
        c.region.toLowerCase().includes(search.toLowerCase()) ||
        c.director.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === "All" || c.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [contractors, search, statusFilter]);

  const selected = contractors.find((c) => c.id === selectedId) ?? null;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contactEmail.trim() || !form.director.trim())
      return;

    const newCtr: Contractor = {
      id: genId(),
      name: form.name.trim(),
      region: form.region,
      activeTrucks: Number(form.activeTrucks) || 1,
      complianceRate: Math.min(
        100,
        Math.max(0, Number(form.complianceRate) || 0)
      ),
      status: form.status,
      contactEmail: form.contactEmail.trim(),
      contactPhone: form.contactPhone.trim() || "+234 800 000 0000",
      director: form.director.trim(),
      joinedAt: new Date().toISOString().slice(0, 10),
      address: form.address.trim() || "Port Harcourt, Rivers State",
      vehicles: [],
      license: {
        number: `RIV-ENV-${new Date().getFullYear()}-${Math.floor(
          1000 + Math.random() * 9000
        )}`,
        issuedBy: "Rivers State Ministry of Environment",
        issuedDate: new Date().toISOString().slice(0, 10),
        expiryDate: new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 10),
        category: "Class A – Municipal Solid Waste",
        verified: false,
      },
    };

    persist([newCtr, ...contractors]);
    setShowModal(false);
    setForm({
      name: "",
      region: REGIONS[0],
      activeTrucks: 5,
      complianceRate: 90,
      status: "Active",
      contactEmail: "",
      contactPhone: "",
      director: "",
      address: "",
    });
  };

  const handleDelete = (id: string) => {
    persist(contractors.filter((c) => c.id !== id));
    setDeleteId(null);
    if (selectedId === id) setSelectedId(null);
  };

  const statusBadge = (status: ContractorStatus) => {
    const map = {
      Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
      Maintenance: "bg-amber-50 text-amber-700 border-amber-100",
      Suspended: "bg-red-50 text-red-700 border-red-100",
    };
    return (
      <span
        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${map[status]}`}
      >
        {status}
      </span>
    );
  };

  // ── Detail view ──
  if (selected) {
    return (
      <>
        <ContractorDetail
          contractor={selected}
          onBack={() => setSelectedId(null)}
          onDelete={(id) => setDeleteId(id)}
        />

        {/* Delete Confirm Modal (Detail view) */}
        {typeof document !== "undefined" &&
          deleteId &&
          createPortal(
            <>
              <div
                className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
                onClick={() => setDeleteId(null)}
              />
              <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
                <div className="relative bg-white rounded-2xl w-full max-w-sm p-6 text-center pointer-events-auto shadow-2xl">
                  <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    Remove Contractor?
                  </h3>
                  <p className="text-sm text-gray-500 mt-2">
                    This will permanently remove the partner and all fleet
                    records from the local network. This action cannot be
                    undone.
                  </p>
                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => setDeleteId(null)}
                      className="flex-1 py-2.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleDelete(deleteId)}
                      className="flex-1 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </>,
            document.body
          )}
      </>
    );
  }

  // ── List view ──
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
            Contractor Fleet Network
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Onboard, monitor compliance & manage third-party haulers across
            Rivers State.
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#35B548] hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Contractor
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Contractors",
            value: stats.total,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
            sub: "Registered partners",
          },
          {
            label: "Active Partners",
            value: stats.active,
            icon: ShieldCheck,
            color: "bg-emerald-50 text-emerald-600",
            sub: `${
              stats.total ? Math.round((stats.active / stats.total) * 100) : 0
            }% of network`,
          },
          {
            label: "Active Fleet Units",
            value: stats.trucks,
            icon: Truck,
            color: "bg-violet-50 text-violet-600",
            sub: "Trucks currently deployed",
          },
          {
            label: "Avg Compliance",
            value: `${stats.avgCompliance.toFixed(1)}%`,
            icon: Activity,
            color: "bg-amber-50 text-amber-600",
            sub: "Network-wide score",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-gray-100 p-5 transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1.5">
                  {card.value}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">{card.sub}</p>
              </div>
              <div className={`p-2.5 rounded-xl ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Fleet Size by Contractor
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Active trucks currently assigned
              </p>
            </div>
            <Truck className="w-4 h-4 text-gray-300" />
          </div>
          {fleetBarData.length > 0 ? (
            <BarChart data={fleetBarData} />
          ) : (
            <div className="h-40 flex items-center justify-center text-sm text-gray-400">
              No data yet
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Status Distribution
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Live network health snapshot
              </p>
            </div>
            <AlertTriangle className="w-4 h-4 text-gray-300" />
          </div>
          {statusPie.length > 0 ? (
            <PieChart segments={statusPie} />
          ) : (
            <div className="h-28 flex items-center justify-center text-sm text-gray-400">
              No data yet
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, ID, region or director..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] bg-gray-50/50"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {(["All", "Active", "Maintenance", "Suspended"] as const).map(
              (s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    statusFilter === s
                      ? "bg-gray-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {s}
                </button>
              )
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3.5 px-5">Contractor</th>
                <th className="py-3.5 px-5">Director</th>
                <th className="py-3.5 px-5">Region</th>
                <th className="py-3.5 px-5">Fleet</th>
                <th className="py-3.5 px-5">Compliance</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-16 text-center text-sm text-gray-400"
                  >
                    No contractors match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((ctr) => (
                  <tr
                    key={ctr.id}
                    className="hover:bg-gray-50/60 transition-colors group cursor-pointer"
                    onClick={() => setSelectedId(ctr.id)}
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                          {ctr.name
                            .split(" ")
                            .slice(0, 2)
                            .map((w) => w[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">
                            {ctr.name}
                          </p>
                          <p className="text-[11px] text-gray-400">
                            {ctr.id} · {ctr.contactEmail}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-sm font-medium text-gray-700">
                      {ctr.director}
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                        <span className="truncate max-w-[180px]">
                          {ctr.region}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span className="font-semibold text-sm text-gray-900">
                        {ctr.activeTrucks}
                      </span>
                      <span className="text-xs text-gray-400 ml-1">units</span>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2.5 min-w-[120px]">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${ctr.complianceRate}%`,
                              backgroundColor:
                                ctr.complianceRate >= 95
                                  ? "#35B548"
                                  : ctr.complianceRate >= 85
                                  ? "#F59E0B"
                                  : "#EF4444",
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold text-gray-700 w-10 text-right">
                          {ctr.complianceRate}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-5">{statusBadge(ctr.status)}</td>
                    <td className="py-4 px-5 text-right">
                      <div
                        className="flex items-center justify-end gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => setSelectedId(ctr.id)}
                          className="text-xs font-bold text-gray-700 hover:text-[#35B548] border border-gray-200 px-3 py-1.5 rounded-full transition-colors"
                        >
                          View
                        </button>
                        <button
                          onClick={() => setDeleteId(ctr.id)}
                          className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                          title="Remove contractor"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="px-5 py-3.5 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
          <span>
            Showing {filtered.length} of {contractors.length} contractors
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#35B548] animate-pulse" />
            Synced to local storage
          </span>
        </div>
      </div>

      {/* ── Add / Onboard Modal (createPortal) ── */}
      {typeof document !== "undefined" &&
        showModal &&
        createPortal(
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />

            {/* Centering wrapper */}
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <div className="relative bg-white rounded-3xl w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto pointer-events-auto shadow-2xl">
                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 sticky top-0 bg-white z-10">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Onboard Contractor
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Add a new hauling partner to the RIWAMA network
                    </p>
                  </div>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 rounded-xl hover:bg-gray-100 text-gray-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleAdd} className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Company Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="e.g. GreenHaul Eco Logistics"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Director / Managing Partner *
                    </label>
                    <input
                      required
                      value={form.director}
                      onChange={(e) =>
                        setForm({ ...form, director: e.target.value })
                      }
                      placeholder="e.g. Chinedu Okoro"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">
                        Contact Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.contactEmail}
                        onChange={(e) =>
                          setForm({ ...form, contactEmail: e.target.value })
                        }
                        placeholder="ops@company.ng"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">
                        Phone
                      </label>
                      <input
                        value={form.contactPhone}
                        onChange={(e) =>
                          setForm({ ...form, contactPhone: e.target.value })
                        }
                        placeholder="+234 803 000 0000"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Office Address
                    </label>
                    <input
                      value={form.address}
                      onChange={(e) =>
                        setForm({ ...form, address: e.target.value })
                      }
                      placeholder="e.g. 14 Trans-Amadi Industrial Layout"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Assigned Region
                    </label>
                    <select
                      value={form.region}
                      onChange={(e) =>
                        setForm({ ...form, region: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] bg-white"
                    >
                      {REGIONS.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">
                        Active Trucks
                      </label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={form.activeTrucks}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            activeTrucks: Number(e.target.value),
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 mb-1.5">
                        Compliance %
                      </label>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        step={0.1}
                        value={form.complianceRate}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            complianceRate: Number(e.target.value),
                          })
                        }
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Status
                    </label>
                    <div className="flex gap-2">
                      {(
                        [
                          "Active",
                          "Maintenance",
                          "Suspended",
                        ] as ContractorStatus[]
                      ).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setForm({ ...form, status: s })}
                          className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            form.status === s
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 py-2.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-full bg-[#35B548] text-white text-sm font-bold hover:bg-emerald-600"
                    >
                      Add to Network
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </>,
          document.body
        )}

      {/* ── Delete Confirm Modal (List view) ── */}
      {typeof document !== "undefined" &&
        deleteId &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
              onClick={() => setDeleteId(null)}
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <div className="relative bg-white rounded-2xl w-full max-w-sm p-6 text-center pointer-events-auto shadow-2xl">
                <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">
                  Remove Contractor?
                </h3>
                <p className="text-sm text-gray-500 mt-2">
                  This will permanently remove the partner and all fleet records
                  from the local network. This action cannot be undone.
                </p>
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={() => setDeleteId(null)}
                    className="flex-1 py-2.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleDelete(deleteId)}
                    className="flex-1 py-2.5 rounded-full bg-red-600 text-white text-sm font-bold hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
};
