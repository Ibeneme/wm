import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings,
  Truck,
  Bell,
  MessageSquare,
  Mail,
  Smartphone,
  Gauge,
  Shield,
  User,
  Database,
  Save,
  RotateCcw,
  ChevronDown,
  CheckCircle2,
  AlertTriangle,
  Clock,
  MapPin,
  Zap,
} from "lucide-react";

// --------------------------------------------------
// Toggle Switch Component
// --------------------------------------------------

const Toggle: React.FC<{
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}> = ({ checked, onChange, disabled = false }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => !disabled && onChange(!checked)}
    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35B548] focus-visible:ring-offset-2 ${
      checked ? "bg-[#35B548]" : "bg-gray-200"
    } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
  >
    <span
      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white  ring-0 transition duration-200 ease-in-out ${
        checked ? "translate-x-5" : "translate-x-0"
      }`}
    />
  </button>
);

// --------------------------------------------------
// Types
// --------------------------------------------------
interface SettingItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

// --------------------------------------------------
// Component
// --------------------------------------------------
export const SettingsPage: React.FC = () => {
  // ---- State ----
  const [dispatchSettings, setDispatchSettings] = useState<SettingItem[]>([
    {
      id: "auto-dispatch",
      title: "Automated Truck Dispatching",
      description:
        "Auto-assign the nearest available collection truck when a smart bin exceeds the capacity threshold.",
      enabled: true,
    },
    {
      id: "priority-overflow",
      title: "Priority Overflow Response",
      description:
        "Immediately escalate High-priority overflow alerts to the nearest supervisor and standby truck.",
      enabled: true,
    },
    {
      id: "route-optimization",
      title: "Dynamic Route Optimization",
      description:
        "Recalculate collection routes in real-time based on traffic, bin fill levels and truck location.",
      enabled: false,
    },
  ]);

  const [notificationSettings, setNotificationSettings] = useState<
    SettingItem[]
  >([
    {
      id: "sms-residents",
      title: "Resident SMS Notifications",
      description:
        "Send SMS reminders to residents 1 hour before scheduled neighborhood pickup.",
      enabled: true,
    },
    {
      id: "email-reports",
      title: "Daily Email Summary",
      description:
        "Send a daily performance summary to admin emails every morning at 7:00 AM.",
      enabled: true,
    },
    {
      id: "push-alerts",
      title: "Critical Push Alerts",
      description:
        "Push real-time alerts to admin devices for High-priority incidents and system failures.",
      enabled: true,
    },
    {
      id: "contractor-sms",
      title: "Contractor SMS Updates",
      description:
        "Notify assigned contractors via SMS when a new collection job is dispatched to them.",
      enabled: false,
    },
  ]);

  const [capacityThreshold, setCapacityThreshold] = useState(85);
  const [pickupWindow, setPickupWindow] = useState(60); // minutes before
  const [defaultRegion, setDefaultRegion] = useState("All Regions");
  const [timezone, setTimezone] = useState("Africa/Lagos (WAT)");
  const [saved, setSaved] = useState(false);

  // ---- Helpers ----
  const toggleDispatch = (id: string) => {
    setDispatchSettings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const toggleNotification = (id: string) => {
    setNotificationSettings((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setCapacityThreshold(85);
    setPickupWindow(60);
    setDefaultRegion("All Regions");
    setTimezone("Africa/Lagos (WAT)");
    setDispatchSettings((prev) =>
      prev.map((item) => ({
        ...item,
        enabled: item.id === "auto-dispatch" || item.id === "priority-overflow",
      }))
    );
    setNotificationSettings((prev) =>
      prev.map((item) => ({
        ...item,
        enabled: item.id !== "contractor-sms",
      }))
    );
  };

  return (
    <div className="space-y-8 font-bricolage max-w-4xl">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Management Settings
          </h2>
          <p className="text-sm text-gray-500 mt-1.5">
            Configure system behaviour, notifications and operational
            preferences for RIWAMA Admin
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#35B548] hover:bg-[#2d9a3d] text-white text-sm font-semibold transition-colors "
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {/* ================= AUTOMATED DISPATCHING ================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl border border-gray-100  overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#35B548]/10 flex items-center justify-center">
            <Truck className="w-5 h-5 text-[#35B548]" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Automated Dispatching</h3>
            <p className="text-xs text-gray-500">
              Control how trucks are assigned to collection jobs
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {dispatchSettings.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-gray-50/50 transition-colors"
            >
              <div className="min-w-0">
                <h5 className="font-semibold text-sm text-gray-900">
                  {item.title}
                </h5>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <Toggle
                checked={item.enabled}
                onChange={() => toggleDispatch(item.id)}
              />
            </div>
          ))}
        </div>

        {/* Capacity Threshold */}
        <div className="px-6 py-5 bg-gray-50/70 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-gray-400" />
              <h5 className="font-semibold text-sm text-gray-900">
                Smart Bin Capacity Threshold
              </h5>
            </div>
            <span className="text-sm font-bold text-[#35B548]">
              {capacityThreshold}%
            </span>
          </div>
          <input
            type="range"
            min={50}
            max={95}
            step={5}
            value={capacityThreshold}
            onChange={(e) => setCapacityThreshold(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#35B548]"
          />
          <div className="flex justify-between text-[11px] text-gray-400 mt-1.5">
            <span>50%</span>
            <span>Trigger auto-dispatch when bin reaches this level</span>
            <span>95%</span>
          </div>
        </div>
      </motion.section>

      {/* ================= NOTIFICATIONS ================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-3xl border border-gray-100  overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
            <Bell className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Notifications</h3>
            <p className="text-xs text-gray-500">
              Choose how and when the system contacts residents and staff
            </p>
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {notificationSettings.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4 px-6 py-5 hover:bg-gray-50/50 transition-colors"
            >
              <div className="flex items-start gap-3 min-w-0">
                <div className="mt-0.5">
                  {item.id.includes("sms") ? (
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                  ) : item.id.includes("email") ? (
                    <Mail className="w-4 h-4 text-gray-400" />
                  ) : (
                    <Smartphone className="w-4 h-4 text-gray-400" />
                  )}
                </div>
                <div className="min-w-0">
                  <h5 className="font-semibold text-sm text-gray-900">
                    {item.title}
                  </h5>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <Toggle
                checked={item.enabled}
                onChange={() => toggleNotification(item.id)}
              />
            </div>
          ))}
        </div>

        {/* SMS Timing */}
        <div className="px-6 py-5 bg-gray-50/70 border-t border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-400" />
              <h5 className="font-semibold text-sm text-gray-900">
                SMS Reminder Window
              </h5>
            </div>
            <span className="text-sm font-bold text-[#35B548]">
              {pickupWindow} min before
            </span>
          </div>
          <input
            type="range"
            min={15}
            max={180}
            step={15}
            value={pickupWindow}
            onChange={(e) => setPickupWindow(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-[#35B548]"
          />
          <div className="flex justify-between text-[11px] text-gray-400 mt-1.5">
            <span>15 min</span>
            <span>How early residents receive pickup reminders</span>
            <span>3 hrs</span>
          </div>
        </div>
      </motion.section>

      {/* ================= SYSTEM PREFERENCES ================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-3xl border border-gray-100  overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center">
            <Settings className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">System Preferences</h3>
            <p className="text-xs text-gray-500">
              Default views, timezone and regional settings
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Default Region */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <h5 className="font-semibold text-sm text-gray-900">
                  Default Region Filter
                </h5>
                <p className="text-xs text-gray-500 mt-0.5">
                  Pre-selected region when opening Collections or Incidents
                </p>
              </div>
            </div>
            <div className="relative w-full sm:w-52">
              <select
                value={defaultRegion}
                onChange={(e) => setDefaultRegion(e.target.value)}
                className="appearance-none w-full pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
              >
                <option>All Regions</option>
                <option>GRA</option>
                <option>Trans Amadi</option>
                <option>Rumuola</option>
                <option>Diobu</option>
                <option>Abuloma</option>
                <option>Rumuokoro</option>
                <option>Elelenwo</option>
                <option>Township</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>

          {/* Timezone */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <h5 className="font-semibold text-sm text-gray-900">
                  System Timezone
                </h5>
                <p className="text-xs text-gray-500 mt-0.5">
                  All timestamps and schedules use this timezone
                </p>
              </div>
            </div>
            <div className="relative w-full sm:w-52">
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="appearance-none w-full pl-3 pr-9 py-2.5 text-sm rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:border-[#35B548] cursor-pointer font-medium text-gray-700"
              >
                <option>Africa/Lagos (WAT)</option>
                <option>UTC</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </motion.section>

      {/* ================= ACCOUNT & SECURITY ================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-3xl border border-gray-100  overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Account & Security</h3>
            <p className="text-xs text-gray-500">
              Admin profile and access information
            </p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 mb-5">
            <div className="w-14 h-14 rounded-full bg-gray-900 text-white flex items-center justify-center font-bold text-lg shrink-0">
              AD
            </div>
            <div className="min-w-0">
              <p className="font-bold text-gray-900">Admin Director</p>
              <p className="text-sm text-gray-500">ops@riwama.gov.ng</p>
              <p className="text-xs text-gray-400 mt-0.5">
                Role: Super Admin • Last login: Today, 05:12 AM
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <User className="w-4 h-4" />
              Edit Profile
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <Shield className="w-4 h-4" />
              Change Password
            </button>
          </div>
        </div>
      </motion.section>

      {/* ================= DATA & SYSTEM INFO ================= */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl border border-gray-100  overflow-hidden"
      >
        <div className="px-6 py-5 border-b border-gray-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
            <Database className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Data & System</h3>
            <p className="text-xs text-gray-500">
              Storage, export and platform information
            </p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Digital Records Storage
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                12 records • ~25 MB used
              </p>
            </div>
            <button className="text-xs font-semibold text-[#35B548] hover:underline">
              Export All
            </button>
          </div>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Platform Version
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                RIWAMA Admin v2.4.1 • Port Harcourt
              </p>
            </div>
            <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <Zap className="w-3.5 h-3.5" />
              Up to date
            </span>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl border border-amber-100 bg-amber-50/50">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-800">
                System Maintenance Window
              </p>
              <p className="text-xs text-amber-700 mt-0.5">
                Next scheduled maintenance: Sunday 02 Aug 2026, 02:00 – 04:00
                WAT. Dispatch automation will pause during this window.
              </p>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
