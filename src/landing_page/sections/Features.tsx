import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      title: "Contractor Dashboard",
      description:
        "Streamline route operations, manage field personnel, and monitor completion status in real-time.",
      badge: "Operations",
      link: "/contractor-dashboard",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      title: "Analytics Dashboard",
      description:
        "Gain data-driven insights into waste volume trends, route efficiency, and recycling benchmarks.",
      badge: "Intelligence",
      link: "/analytics-dashboard",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-700"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      title: "Incident Reporting",
      description:
        "Report overflow issues, damaged bins, or illegal dumping instantly with precise geo-location tracking.",
      badge: "Response",
      link: "/incident-reporting",
      image:
        "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-700"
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
      ),
    },
  ];

  return (
    <section className="bg-white overflow-hidden py-16">
      {/* Section Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* Small badge */}
        <div
          className="inline-flex p-1 px-3 rounded-full items-center gap-2 text-sm font-medium mb-3 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
          style={{
            animationDelay: "0ms",
            background: "#0B532B21",
            color: "green",
          }}
        >
          Integrated Platform
        </div>

        {/* Heading */}
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-tight opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "120ms" }}
        >
          Everything You Need For <br />
          <span style={{ color: "green" }}>Smart Governance.</span>
        </h2>

        {/* Subtitle */}
        <p
          className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "260ms" }}
        >
          Connect field workers, operational managers, and citizens together
          under one unified ecosystem.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={item.title}
              className="group relative bg-white border border-gray-100 rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300 opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
              style={{ animationDelay: `${400 + index * 150}ms` }}
            >
              {/* Card Image Thumbnail */}
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              </div>

              <div className="p-8">
                {/* Card Header Tag & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "#0B532B15" }}
                  >
                    {item.icon}
                  </div>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      background: "#0B532B12",
                      color: "green",
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* CTA Link */}
                <Link
                  to={item.link}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors"
                >
                  Access Portal
                  <svg
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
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
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animation Keyframes */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Features;
