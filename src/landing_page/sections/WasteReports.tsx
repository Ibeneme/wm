
const WasteReports = () => {
  const reports = [
    {
      id: 1,
      agency: "EcoAudit LLC",
      quote:
        "The new residential sorting initiative increased clean recycling yields by 24% in Q3. Highly effective implementation.",
      author: "Ngozi Nwachukwu",
      role: "Lead Auditor, EcoAudit",
      avatar:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=150&auto=format&fit=crop",
      logoIcon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      agency: "Municipal Watch",
      quote:
        "Compliance with municipal waste codes has reached 100% across all commercial sectors using the automated tracking system.",
      author: "Tariye Dappa",
      role: "City Compliance Officer",
      avatar:
        "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?q=80&w=150&auto=format&fit=crop",
      logoIcon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m3-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
          />
        </svg>
      ),
    },
    {
      id: 3,
      agency: "GreenDelta Initiatives",
      quote:
        "The optimization of landfill diversion rates has severely reduced localized soil contamination in critical agricultural zones.",
      author: "Bariza Kote",
      role: "Environmental Strategist",
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop",
      logoIcon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      agency: "Rivers Waste Board",
      quote:
        "Real-time route analytics cut our fleet's fuel consumption by 15%, reducing both operational costs and carbon emissions city-wide.",
      author: "Emeka Uba",
      role: "Operations Director",
      avatar:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop",
      logoIcon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white py-24 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
        {/* Left Column: Header & Image */}
        <div className="lg:col-span-4 flex flex-col sticky top-8">
          <div className="flex items-center gap-3 bg-gray-100 rounded-full p-1 pr-4 w-fit mb-8">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-xs font-bold">
              03
            </span>
            <span className="text-sm font-semibold text-gray-800">
              Reports & Audits
            </span>
          </div>

          <div className="w-full h-48 md:h-64 rounded-3xl overflow-hidden relative mb-8">
            <img
              src="https://images.unsplash.com/photo-1672839792786-88b2dddd57d9?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Environmental Audit"
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 leading-tight mb-4">
            Verified Impact <br className="hidden lg:block" />
            From Our Partners
          </h2>

          <div className="flex items-center gap-4 mt-4">
            <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-black hover:border-black transition-colors">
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white hover:bg-gray-800 transition-colors">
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Right Column: Report Cards */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {reports.map((report) => (
            <div
              key={report.id}
              className="bg-gray-50 rounded-3xl p-8 flex flex-col justify-between h-full border border-gray-100 hover:border-gray-200 transition-colors"
            >
              <div>
                {/* Card Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm">
                    {report.logoIcon}
                    <span className="truncate max-w-[120px] sm:max-w-none">
                      {report.agency}
                    </span>
                  </div>
                  <button className="text-xs font-semibold bg-white border border-gray-200 px-3 py-1.5 rounded-full hover:bg-gray-100 transition-colors whitespace-nowrap">
                    Read Report
                  </button>
                </div>

                {/* Quote */}
                <svg
                  className="w-8 h-8 text-emerald-500 mb-4 opacity-50"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-900 text-lg font-medium leading-relaxed mb-10">
                  {report.quote}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-auto">
                <img
                  src={report.avatar}
                  alt={report.author}
                  className="w-12 h-12 rounded-full object-cover grayscale"
                />
                <div>
                  <h4 className="text-sm font-bold text-gray-900">
                    {report.author}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium">
                    {report.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WasteReports;
