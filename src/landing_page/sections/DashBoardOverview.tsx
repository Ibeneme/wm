

const WasteOfferingSection = () => {
  return (
    <section className="w-full py-16 md:py-24 bg-white text-zinc-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#35B548]/15 text-[#35B548] text-xs font-semibold tracking-wide mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#35B548]"></span>
              Contractor Features
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.15] tracking-tight text-zinc-900">
              Discover the engine behind{" "}
              <span className="text-[#35B548]">smart waste logistics</span>
            </h2>
          </div>
          <p className="text-base md:text-lg text-zinc-600 max-w-md leading-relaxed">
            We handle the heavy lifting with real-time route analysis, live
            fleet tracking and high-performing contract management built for
            modern waste operations.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT — Large Map Card with Google Map */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden bg-white border border-zinc-200 shadow-sm min-h-[420px] md:min-h-[520px]">
            {/* Google Map (Port Harcourt / Trans-Amadi) */}
            <div className="absolute inset-0">
              <iframe
                title="Port Harcourt Live Map"
                src="https://maps.google.com/maps?q=Trans-Amadi%2C%20Port%20Harcourt%2C%20Nigeria&t=m&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              {/* Soft overlay so floating cards remain readable */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Floating stats cards */}
            <div className="absolute top-6 left-6 right-6 flex flex-wrap gap-3 z-10">
              <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg border border-white/50">
                <p className="text-xs font-medium text-zinc-500">
                  Active Routes
                </p>
                <p className="text-xl font-bold text-[#35B548]">47</p>
              </div>
              <div className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-lg border border-white/50">
                <p className="text-xs font-medium text-zinc-500">
                  Trucks Online
                </p>
                <p className="text-xl font-bold text-zinc-900">28</p>
              </div>
            </div>

            {/* Central floating card */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden z-10">
              <div className="flex gap-4 p-4">
                <img
                  src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=200&q=80"
                  alt="Waste truck"
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm truncate text-zinc-900">
                      Route PH-07 • Trans-Amadi
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#35B548]/15 text-[#35B548] px-2 py-0.5 rounded-full">
                      Live
                    </span>
                  </div>
                  <p className="text-xs text-zinc-500 mt-1">
                    Port Harcourt • 14 stops remaining
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full bg-[#35B548] border-2 border-white"></div>
                      <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white"></div>
                      <div className="w-6 h-6 rounded-full bg-amber-500 border-2 border-white"></div>
                    </div>
                    <span className="text-xs font-medium text-zinc-600">
                      3 trucks assigned
                    </span>
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4">
                <button className="w-full py-2.5 rounded-xl bg-[#35B548] hover:bg-[#2d9a3d] text-white text-sm font-semibold transition-colors">
                  View Live Tracking
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT — Feature Cards Stack */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Card 1 — Smart Routing */}
            <div className="relative flex-1 rounded-3xl overflow-hidden group min-h-[200px]">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
                alt="Optimized waste routes"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="w-10 h-10 rounded-full bg-[#35B548] flex items-center justify-center mb-3 shadow-lg">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-1">Smart Routing</h3>
                <p className="text-sm text-white/85 leading-snug">
                  AI scans daily pickups to find the most fuel-efficient paths
                  across Port Harcourt.
                </p>
              </div>
            </div>

            {/* Card 2 — Live Fleet */}
            <div className="relative flex-1 rounded-3xl bg-white border border-zinc-200 p-6 flex flex-col justify-between overflow-hidden min-h-[180px]">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-xl text-zinc-900">
                    Live Fleet Tracking
                  </h3>
                  <p className="text-sm text-zinc-500 mt-1 max-w-[220px]">
                    Monitor every truck in real time. High-demand zones
                    highlighted automatically.
                  </p>
                </div>
                <span className="px-3 py-1 text-[11px] font-bold rounded-full bg-[#35B548]/15 text-[#35B548]">
                  Active
                </span>
              </div>

              <div className="mt-4 relative h-20">
                <img
                  src="https://images.unsplash.com/photo-1561069157-218187260215?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt="Fleet truck"
                  className="absolute right-0 bottom-0 w-40 h-24 object-cover rounded-tl-2xl shadow-xl translate-x-2 translate-y-2"
                />
              </div>
            </div>

            {/* Card 3 — Verified Partners */}
            <div className="relative flex-1 rounded-3xl overflow-hidden group min-h-[180px]">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
                alt="Contract partners"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-bold text-xl mb-1">Verified Partners</h3>
                <p className="text-sm text-white/85">
                  Seamlessly manage municipal & private waste contracts in one
                  place.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Routes Optimized", value: "12K+" },
            { label: "Active Contractors", value: "340+" },
            { label: "Fuel Saved / Month", value: "18%" },
            { label: "Avg. Response Time", value: "9 min" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-zinc-200 px-5 py-5 text-center shadow-sm"
            >
              <p className="text-2xl md:text-3xl font-extrabold tracking-tight text-[#35B548]">
                {stat.value}
              </p>
              <p className="text-xs md:text-sm text-zinc-500 mt-1 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center">
          <button className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-zinc-900 text-white font-semibold text-sm md:text-base hover:scale-[1.03] active:scale-[0.98] transition-all shadow-lg">
            Explore Dashboard Features
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WasteOfferingSection;
