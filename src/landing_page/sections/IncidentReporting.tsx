import { useState, type FormEvent } from "react";

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

const TrashIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
    />
  </svg>
);

const WarningIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
    />
  </svg>
);

const AlertCircleIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const CheckIcon = () => (
  <svg
    className="w-10 h-10"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2.5}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const PhotoIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
);

const SpinnerIcon = () => (
  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth={4}
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

type IncidentType = {
  id: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
};

const INCIDENT_TYPES: IncidentType[] = [
  {
    id: "illegal-dump",
    title: "Illegal Dump Site",
    desc: "Open dumping of household or commercial waste",
    icon: <TrashIcon />,
  },
  {
    id: "overflowing",
    title: "Overflowing Bins",
    desc: "Public bins full or waste spilling onto streets",
    icon: <WarningIcon />,
  },
  {
    id: "hazardous",
    title: "Hazardous Waste",
    desc: "Chemicals, medical sharps, or toxic materials",
    icon: <AlertCircleIcon />,
  },
  {
    id: "carcass",
    title: "Animal Carcass",
    desc: "Dead animals or remains needing urgent removal",
    icon: <WarningIcon />,
  },
];

const METRICS = [
  { label: "Avg. Response", value: "14 min" },
  { label: "Today", value: "47" },
  { label: "Resolved", value: "312" },
];

const STEPS = [
  {
    step: "01",
    title: "Submit Details",
    text: "Select issue type and pinpoint location.",
  },
  {
    step: "02",
    title: "Verification",
    text: "Data is checked & nearest crew dispatched.",
  },
  {
    step: "03",
    title: "Cleaned & Closed",
    text: "Site cleared and status updated.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Success State                                                             */
/* -------------------------------------------------------------------------- */

type SuccessViewProps = {
  onReset: () => void;
};

const SuccessView = ({ onReset }: SuccessViewProps) => (
  <section className="flex min-h-screen w-full items-center justify-center bg-gradient-to-b from-emerald-50/50 to-white py-24 text-zinc-900">
    <div className="mx-5 w-full max-w-md rounded-3xl border border-zinc-100 bg-white p-8 text-center">
      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
        <CheckIcon />
      </div>

      <h2 className="mb-2 text-2xl font-bold tracking-tight text-zinc-900">
        Report Received
      </h2>
      <p className="mb-8 text-sm leading-relaxed text-zinc-500">
        Thank you. Your incident has been logged and assigned to the nearest
        response team. Updates will be sent to your contact details if provided.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-medium text-white transition-all hover:bg-emerald-700"
      >
        Submit Another Report
      </button>
    </div>
  </section>
);

/* -------------------------------------------------------------------------- */
/*  Main Component                                                            */
/* -------------------------------------------------------------------------- */

const IncidentReportingPage = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [locationNote, setLocationNote] = useState("");
  const [contact, setContact] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isFormValid = Boolean(selectedType && description.trim());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSelectedType(null);
    setDescription("");
    setLocationNote("");
    setContact("");
  };

  if (submitted) {
    return <SuccessView onReset={handleReset} />;
  }

  return (
    <div className="min-h-screen bg-zinc-50/50 text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* ------------------------------------------------------------------ */}
          {/* Left Column                                                        */}
          {/* ------------------------------------------------------------------ */}
          <div className="space-y-8 lg:col-span-5 lg:sticky lg:top-12">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-100/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Citizen Rapid Response
              </div>

              <h1 className="mb-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-zinc-900 sm:text-4xl">
                Report Waste & Keep Your Community Clean.
              </h1>
              <p className="text-base leading-relaxed text-zinc-600">
                Spot illegal dumping, overflowing bins, or hazardous materials?
                Drop a report and our municipal response crews will act swiftly.
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-4 "
                >
                  <p className="text-xl font-bold tracking-tight text-emerald-600">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-zinc-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

            {/* How it works */}
            <div className="space-y-6 rounded-3xl bg-emerald-950 p-6 text-white sm:p-8">
              <h2 className="text-lg font-bold tracking-tight">
                How Resolution Works
              </h2>
              <div className="space-y-4">
                {STEPS.map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <span className="font-mono text-sm font-bold text-emerald-400">
                      {item.step}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ------------------------------------------------------------------ */}
          {/* Right Column – Form                                                */}
          {/* ------------------------------------------------------------------ */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-3xl border border-zinc-200/80 bg-white p-6 sm:p-8 md:p-10"
              noValidate
            >
              <div>
                <h2 className="mb-1 text-xl font-bold tracking-tight text-zinc-900">
                  Incident Report Form
                </h2>
                <p className="text-xs text-zinc-500">
                  Provide as much accurate info as possible to accelerate
                  dispatch.
                </p>
              </div>

              {/* 1. Incident Type */}
              <fieldset className="space-y-2">
                <legend className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                  1. Select Incident Type{" "}
                  <span className="text-emerald-600">*</span>
                </legend>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {INCIDENT_TYPES.map((type) => {
                    const isSelected = selectedType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setSelectedType(type.id)}
                        aria-pressed={isSelected}
                        className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                          isSelected
                            ? "border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-600/10"
                            : "border-zinc-200 bg-white hover:border-zinc-300"
                        }`}
                      >
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isSelected
                              ? "bg-emerald-600 text-white"
                              : "bg-zinc-100 text-zinc-500"
                          }`}
                        >
                          {type.icon}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-zinc-900">
                            {type.title}
                          </p>
                          <p className="mt-0.5 text-xs leading-snug text-zinc-500">
                            {type.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* 2. Description */}
              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                >
                  2. Description <span className="text-emerald-600">*</span>
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  placeholder="Describe size, contents, or immediate safety hazards..."
                  required
                  className="w-full resize-none rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              {/* 3. Location */}
              <div className="space-y-2">
                <label
                  htmlFor="location"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                >
                  3. Location / Landmark
                </label>
                <input
                  id="location"
                  type="text"
                  value={locationNote}
                  onChange={(e) => setLocationNote(e.target.value)}
                  placeholder="e.g., Near Trans-Amadi market gate, opposite blue kiosk"
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              {/* 4. Contact */}
              <div className="space-y-2">
                <label
                  htmlFor="contact"
                  className="block text-xs font-bold uppercase tracking-wider text-zinc-500"
                >
                  4. Contact Info{" "}
                  <span className="font-normal lowercase text-zinc-400">
                    (optional for updates)
                  </span>
                </label>
                <input
                  id="contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Phone number or email address"
                  className="w-full rounded-2xl border border-zinc-200 bg-zinc-50/50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 transition-all focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                />
              </div>

              {/* 5. Photo (visual only) */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500">
                  5. Photo Attachment{" "}
                  <span className="font-normal lowercase text-zinc-400">
                    (recommended)
                  </span>
                </label>
                <div
                  role="button"
                  tabIndex={0}
                  className="group cursor-pointer rounded-2xl border-2 border-dashed border-zinc-200 bg-zinc-50/50 p-6 text-center transition-all hover:border-emerald-600/50"
                >
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100/70 text-emerald-600 transition-transform group-hover:scale-105">
                    <PhotoIcon />
                  </div>
                  <p className="text-sm font-medium text-zinc-700">
                    Click or drop photo here
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Supports JPG, PNG up to 8MB
                  </p>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-4 text-sm font-semibold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-zinc-200"
              >
                {isSubmitting ? (
                  <>
                    <SpinnerIcon />
                    Submitting Report...
                  </>
                ) : (
                  <>
                    Submit Incident Report
                    <ArrowRightIcon />
                  </>
                )}
              </button>

              <p className="text-center text-[11px] leading-relaxed text-zinc-400">
                Reports are reviewed by municipal dispatch. For critical
                life-threatening hazards, call local emergency services
                directly.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentReportingPage;
