
const WasteAnalysis = () => {
  const stats = [
    {
      label: "Landfill Diversion Rate",
      value: "68%",
      trend: "+12% this year",
      isPositive: true,
      colSpan: "md:col-span-2 lg:col-span-1",
    },
    {
      label: "Carbon Emissions Offset",
      value: "4.2k",
      unit: "Tons",
      trend: "Equivalent to 80k trees",
      isPositive: true,
      colSpan: "md:col-span-1",
    },
    {
      label: "Active Collection Routes",
      value: "142",
      trend: "-5% optimized",
      isPositive: true,
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <section className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
          {/* Left Column: Text & Context */}
          <div className="flex-1 w-full">
            <div className="flex items-center gap-3 bg-white border border-gray-100 shadow-sm rounded-full p-1 pr-4 w-fit mb-8">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-600 text-white text-xs font-bold">
                02
              </span>
              <span className="text-sm font-semibold text-gray-800 tracking-wide">
                Analysis & Insights
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-gray-900 leading-tight mb-6">
              Data-Driven <br />
              <span className="text-gray-400">Waste Management.</span>
            </h2>

            <p className="text-gray-600 text-lg max-w-md mb-8 leading-relaxed">
              Track your environmental impact in real-time. Our analytics engine
              translates raw collection data into actionable sustainability
              metrics and route optimizations.
            </p>

            <button className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
              View Live Dashboard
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
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>
          </div>

          {/* Right Column: Bento Box Stats */}
          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow ${stat.colSpan}`}
              >
                <span className="text-sm font-medium text-gray-500 mb-6">
                  {stat.label}
                </span>
                <div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-5xl font-bold text-gray-900 tracking-tight">
                      {stat.value}
                    </span>
                    {stat.unit && (
                      <span className="text-xl font-medium text-gray-400">
                        {stat.unit}
                      </span>
                    )}
                  </div>
                  <div
                    className={`inline-flex items-center text-sm font-medium ${
                      stat.isPositive ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {stat.isPositive ? (
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                        />
                      </svg>
                    ) : (
                      <svg
                        className="w-4 h-4 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 17h8m0 0v-8m0 8l-8-8-4 4-6-6"
                        />
                      </svg>
                    )}
                    {stat.trend}
                  </div>
                </div>
              </div>
            ))}

            {/* Image Tile for Bento Box */}
            <div className="md:col-span-2 h-48 rounded-3xl overflow-hidden relative group">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1740&auto=format&fit=crop"
                alt="Data Visualization"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-gray-900/10 transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WasteAnalysis;
