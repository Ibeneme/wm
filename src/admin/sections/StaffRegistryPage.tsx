import React, { useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Search,
  Plus,
  X,
  MapPin,
  Mail,
  Phone,
  Briefcase,
  Shield,
  ChevronDown,
  UserCog,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
} from "lucide-react";

// --------------------------------------------------
// Types
// --------------------------------------------------
type StaffStatus = "Active" | "On Leave" | "Suspended";
type Office =
  | "Operations"
  | "Finance & Revenue"
  | "Enforcement"
  | "Admin & HR"
  | "Field Services"
  | "ICT & Records";

interface Role {
  id: string;
  title: string;
  office: Office;
  duties: string[];
}

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  office: Office;
  roleId: string;
  status: StaffStatus;
  joinedAt: string;
  region: string;
}

// --------------------------------------------------
// Seed data – RIWAMA day-to-day roles
// --------------------------------------------------
const ROLES: Role[] = [
  {
    id: "ROLE-01",
    title: "Sole Administrator",
    office: "Admin & HR",
    duties: [
      "Overall leadership and policy direction",
      "Approve major contracts and budgets",
      "Represent RIWAMA before the Ministry and public",
      "Final sign-off on enforcement and suspensions",
    ],
  },
  {
    id: "ROLE-02",
    title: "Director of Operations",
    office: "Operations",
    duties: [
      "Oversee daily collection schedules across all zones",
      "Monitor contractor performance and route completion",
      "Coordinate emergency clean-up deployments",
      "Report operational KPIs to leadership",
    ],
  },
  {
    id: "ROLE-03",
    title: "Revenue & Billing Officer",
    office: "Finance & Revenue",
    duties: [
      "Generate and issue commercial waste bills",
      "Reconcile payments into government accounts",
      "Track defaulters and escalate unpaid invoices",
      "Prepare weekly IGR reports",
    ],
  },
  {
    id: "ROLE-04",
    title: "Enforcement Officer",
    office: "Enforcement",
    duties: [
      "Investigate illegal dumping and open burning",
      "Issue enforcement notices and follow up",
      "Coordinate with security for site access",
      "Upload evidence photos to Digital Records",
    ],
  },
  {
    id: "ROLE-05",
    title: "Field Supervisor",
    office: "Field Services",
    duties: [
      "Supervise collection crews on assigned routes",
      "Verify bins emptied and report missed stops",
      "Escalate equipment breakdowns",
      "Close citizen incident tickets after clean-up",
    ],
  },
  {
    id: "ROLE-06",
    title: "Records & ICT Officer",
    office: "ICT & Records",
    duties: [
      "Maintain digital archive of logs and audits",
      "Support dashboard users and access control",
      "Backup operational data",
      "Assist with licence and contractor document filing",
    ],
  },
  {
    id: "ROLE-07",
    title: "Admin / HR Officer",
    office: "Admin & HR",
    duties: [
      "Maintain staff registry and role assignments",
      "Process leave and attendance",
      "Coordinate internal memos and meetings",
      "Support onboarding of new staff and contractors",
    ],
  },
  {
    id: "ROLE-08",
    title: "Zone Coordinator",
    office: "Operations",
    duties: [
      "Own performance for a specific Port Harcourt zone",
      "Liaise with contractors assigned to the zone",
      "Review incident tickets for that zone",
      "Submit daily zone completion summary",
    ],
  },
];

const SEED_STAFF: StaffMember[] = [
  {
    id: "STF-001",
    name: "Admin Director",
    email: "ops@riwama.gov.ng",
    phone: "+234 803 000 0001",
    office: "Admin & HR",
    roleId: "ROLE-01",
    status: "Active",
    joinedAt: "2022-01-15",
    region: "HQ – Port Harcourt",
  },
  {
    id: "STF-002",
    name: "Chinedu Okoro",
    email: "c.okoro@riwama.gov.ng",
    phone: "+234 803 412 7890",
    office: "Operations",
    roleId: "ROLE-02",
    status: "Active",
    joinedAt: "2023-03-10",
    region: "HQ – Port Harcourt",
  },
  {
    id: "STF-003",
    name: "Ngozi Eze",
    email: "n.eze@riwama.gov.ng",
    phone: "+234 812 556 3341",
    office: "Finance & Revenue",
    roleId: "ROLE-03",
    status: "Active",
    joinedAt: "2023-06-01",
    region: "HQ – Port Harcourt",
  },
  {
    id: "STF-004",
    name: "Ibrahim Musa",
    email: "i.musa@riwama.gov.ng",
    phone: "+234 705 221 9087",
    office: "Enforcement",
    roleId: "ROLE-04",
    status: "Active",
    joinedAt: "2024-01-20",
    region: "Diobu / Township",
  },
  {
    id: "STF-005",
    name: "Adaeze Nwosu",
    email: "a.nwosu@riwama.gov.ng",
    phone: "+234 809 334 1122",
    office: "Field Services",
    roleId: "ROLE-05",
    status: "On Leave",
    joinedAt: "2023-09-12",
    region: "GRA / Rumuola",
  },
  {
    id: "STF-006",
    name: "Oluwaseun Adeyemi",
    email: "o.adeyemi@riwama.gov.ng",
    phone: "+234 816 778 4455",
    office: "ICT & Records",
    roleId: "ROLE-06",
    status: "Active",
    joinedAt: "2024-04-05",
    region: "HQ – Port Harcourt",
  },
  {
    id: "STF-007",
    name: "Blessing Amadi",
    email: "b.amadi@riwama.gov.ng",
    phone: "+234 813 456 7891",
    office: "Admin & HR",
    roleId: "ROLE-07",
    status: "Active",
    joinedAt: "2024-02-18",
    region: "HQ – Port Harcourt",
  },
  {
    id: "STF-008",
    name: "Emeka Uba",
    email: "e.uba@riwama.gov.ng",
    phone: "+234 807 654 3210",
    office: "Operations",
    roleId: "ROLE-08",
    status: "Active",
    joinedAt: "2023-11-30",
    region: "Trans Amadi / Abuloma",
  },
];

const OFFICES: Office[] = [
  "Operations",
  "Finance & Revenue",
  "Enforcement",
  "Admin & HR",
  "Field Services",
  "ICT & Records",
];

const statusStyles: Record<StaffStatus, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
  "On Leave": "bg-amber-50 text-amber-700 border-amber-100",
  Suspended: "bg-red-50 text-red-700 border-red-100",
};

// --------------------------------------------------
// Component
// --------------------------------------------------
export const StaffRegistryPage: React.FC = () => {
  const [staff, setStaff] = useState<StaffMember[]>(SEED_STAFF);
  const [search, setSearch] = useState("");
  const [officeFilter, setOfficeFilter] = useState<string>("All");
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [assignModal, setAssignModal] = useState<StaffMember | null>(null);
  const [selectedRoleId, setSelectedRoleId] = useState("");

  const filtered = useMemo(() => {
    return staff.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.id.toLowerCase().includes(search.toLowerCase()) ||
        s.email.toLowerCase().includes(search.toLowerCase()) ||
        s.region.toLowerCase().includes(search.toLowerCase());
      const matchOffice = officeFilter === "All" || s.office === officeFilter;
      return matchSearch && matchOffice;
    });
  }, [staff, search, officeFilter]);

  const getRole = (roleId: string) => ROLES.find((r) => r.id === roleId);

  const stats = useMemo(() => {
    const total = staff.length;
    const active = staff.filter((s) => s.status === "Active").length;
    const offices = new Set(staff.map((s) => s.office)).size;
    const onLeave = staff.filter((s) => s.status === "On Leave").length;
    return { total, active, offices, onLeave };
  }, [staff]);

  const handleAssignRole = () => {
    if (!assignModal || !selectedRoleId) return;
    const role = getRole(selectedRoleId);
    setStaff((prev) =>
      prev.map((s) =>
        s.id === assignModal.id
          ? {
              ...s,
              roleId: selectedRoleId,
              office: role ? role.office : s.office,
            }
          : s
      )
    );
    setAssignModal(null);
    setSelectedRoleId("");
  };

  const openAssign = (member: StaffMember) => {
    setAssignModal(member);
    setSelectedRoleId(member.roleId);
  };

  return (
    <div className="space-y-8 font-bricolage">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Staff Registry
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            RIWAMA personnel, offices, day-to-day duties and role assignments
          </p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Staff",
            value: stats.total,
            icon: Users,
            color: "bg-blue-50 text-blue-600",
          },
          {
            label: "Active",
            value: stats.active,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Offices",
            value: stats.offices,
            icon: Building2,
            color: "bg-violet-50 text-violet-600",
          },
          {
            label: "On Leave",
            value: stats.onLeave,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  {card.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 mt-1.5">
                  {card.value}
                </p>
              </div>
              <div className={`p-2.5 rounded-xl ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Day-to-day duties overview */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-[#35B548]" />
          <h3 className="font-bold text-gray-900">
            Administrative Day-to-Day Duties (by Office)
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {OFFICES.map((office) => {
            const officeRoles = ROLES.filter((r) => r.office === office);
            return (
              <div
                key={office}
                className="p-4 rounded-2xl border border-gray-100 bg-gray-50/50"
              >
                <p className="text-xs font-bold text-[#35B548] uppercase tracking-wide mb-2">
                  {office}
                </p>
                <ul className="space-y-1.5">
                  {officeRoles
                    .flatMap((r) => r.duties.slice(0, 2))
                    .map((d, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-2">
                        <span className="text-[#35B548] shrink-0">•</span>
                        {d}
                      </li>
                    ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, ID, email or region..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] bg-gray-50/50"
          />
        </div>
        <div className="relative">
          <select
            value={officeFilter}
            onChange={(e) => setOfficeFilter(e.target.value)}
            className="appearance-none pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50/50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
          >
            <option value="All">All Offices</option>
            {OFFICES.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Staff table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/80 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                <th className="py-3.5 px-5">Staff</th>
                <th className="py-3.5 px-5">Office</th>
                <th className="py-3.5 px-5">Role / Position</th>
                <th className="py-3.5 px-5">Region</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-16 text-center text-sm text-gray-400"
                  >
                    No staff match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((member) => {
                  const role = getRole(member.roleId);
                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-gray-50/60 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center text-xs font-bold shrink-0">
                            {member.name
                              .split(" ")
                              .slice(0, 2)
                              .map((w) => w[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">
                              {member.name}
                            </p>
                            <p className="text-[11px] text-gray-400">
                              {member.id} · {member.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-700">
                        {member.office}
                      </td>
                      <td className="py-4 px-5 text-sm font-medium text-gray-900">
                        {role?.title ?? "—"}
                      </td>
                      <td className="py-4 px-5 text-sm text-gray-600">
                        {member.region}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            statusStyles[member.status]
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedStaff(member)}
                            className="text-xs font-bold text-gray-700 hover:text-[#35B548] border border-gray-200 px-3 py-1.5 rounded-full transition-colors"
                          >
                            View
                          </button>
                          <button
                            onClick={() => openAssign(member)}
                            className="text-xs font-bold text-white bg-[#35B548] hover:bg-[#2d9a3d] px-3 py-1.5 rounded-full transition-colors flex items-center gap-1"
                          >
                            <UserCog className="w-3 h-3" />
                            Assign Role
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3.5 border-t border-gray-100 text-xs text-gray-400">
          Showing {filtered.length} of {staff.length} staff members
        </div>
      </div>

      {/* ── Staff Detail Modal ── */}
      {typeof document !== "undefined" &&
        selectedStaff &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedStaff(null)}
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <div
                className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-5 flex items-start justify-between z-10">
                  <div>
                    <p className="text-xs font-bold text-gray-400 tracking-wide mb-1">
                      {selectedStaff.id}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900">
                      {selectedStaff.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => setSelectedStaff(null)}
                    className="p-2 rounded-xl text-gray-400 hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                        statusStyles[selectedStaff.status]
                      }`}
                    >
                      {selectedStaff.status}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-600">
                      {selectedStaff.office}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                      <Briefcase className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">
                          Role / Position
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {getRole(selectedStaff.roleId)?.title}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                      <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">
                          Region / Desk
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {selectedStaff.region}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                      <Mail className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">
                          Email
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {selectedStaff.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-gray-50">
                      <Phone className="w-4 h-4 text-gray-400 mt-0.5" />
                      <div>
                        <p className="text-[11px] font-semibold text-gray-400 uppercase">
                          Phone
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {selectedStaff.phone}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Duties */}
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">
                      Day-to-Day Duties
                    </h4>
                    <ul className="space-y-2">
                      {(getRole(selectedStaff.roleId)?.duties ?? []).map(
                        (duty, i) => (
                          <li
                            key={i}
                            className="flex gap-2 text-sm text-gray-700"
                          >
                            <Shield className="w-4 h-4 text-[#35B548] shrink-0 mt-0.5" />
                            {duty}
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => {
                        openAssign(selectedStaff);
                        setSelectedStaff(null);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-[#35B548] hover:bg-[#2d9a3d] text-white font-semibold py-3 rounded-2xl text-sm"
                    >
                      <UserCog className="w-4 h-4" />
                      Assign Role
                    </button>
                    <button
                      onClick={() => setSelectedStaff(null)}
                      className="px-6 py-3 rounded-2xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}

      {/* ── Assign Role Modal ── */}
      {typeof document !== "undefined" &&
        assignModal &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
              onClick={() => setAssignModal(null)}
            />
            <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
              <div
                className="bg-white rounded-3xl w-full max-w-md shadow-2xl pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      Assign Role
                    </h3>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {assignModal.name} · {assignModal.id}
                    </p>
                  </div>
                  <button
                    onClick={() => setAssignModal(null)}
                    className="p-2 rounded-xl text-gray-400 hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1.5">
                      Select Role / Position
                    </label>
                    <select
                      value={selectedRoleId}
                      onChange={(e) => setSelectedRoleId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#35B548] bg-white"
                    >
                      {ROLES.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} — {r.office}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedRoleId && (
                    <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100">
                      <p className="text-[11px] font-bold text-gray-400 uppercase mb-2">
                        Duties for this role
                      </p>
                      <ul className="space-y-1.5">
                        {(getRole(selectedRoleId)?.duties ?? []).map((d, i) => (
                          <li
                            key={i}
                            className="text-xs text-gray-600 flex gap-2"
                          >
                            <span className="text-[#35B548]">•</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setAssignModal(null)}
                      className="flex-1 py-2.5 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleAssignRole}
                      className="flex-1 py-2.5 rounded-full bg-[#35B548] text-white text-sm font-bold hover:bg-[#2d9a3d]"
                    >
                      Save Assignment
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>,
          document.body
        )}
    </div>
  );
};
