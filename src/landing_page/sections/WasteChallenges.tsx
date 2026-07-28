import { Link } from "react-router-dom";

const WasteChallenges = () => {
  const challenges = [
    {
      title: "Illegal Dumping & Littering",
      description:
        "Unregulated waste disposal in unauthorized public spaces creates severe urban blight and environmental hazards.",
      badge: "Environment",
      link: "/challenges/illegal-dumping",
      image:
        "https://images.unsplash.com/flagged/photo-1572213426852-0e4ed8f41ff6?q=80&w=1748&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-600"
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
      ),
    },
    {
      title: "Overflowing Collection Bins",
      description:
        "Public and residential bins exceeding capacity ahead of schedule, leading to public health and odor complaints.",
      badge: "Capacity",
      link: "/challenges/overflowing-bins",
      image:
        "https://images.unsplash.com/photo-1631174755309-39c5cd515636?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      icon: (
        <svg
          className="w-6 h-6 text-emerald-600"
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
    {
      title: "Recycling Contamination",
      description:
        "Improper sorting at the source mixes organic and hazardous materials with recyclables, lowering recovery efficiency.",
      badge: "Sustainability",
      link: "/challenges/recycling-contamination",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop",
      icon: (
        <svg
          className="w-6 h-6 "
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-slate-50 py-24 sm:py-32 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-4xl mx-auto px-6 text-center animate-[fadeInUp_0.7s_ease-out_forwards]">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
          Addressing Core Pressures In <br className="hidden sm:block" />
          <span className="" style={{ color: "green" }}>
            Waste Management.
          </span>
        </h2>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Understand the key operational bottlenecks and environmental hurdles
          modern cities face daily.
        </p>
      </div>

      {/* Challenges Layout */}
      <div className="max-w-6xl mx-auto px-6 mt-20 space-y-24">
        {challenges.map((item, index) => {
          const isEven = index % 2 !== 0;

          return (
            <div
              key={item.title}
              className="group grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              {/* Image Column */}
              <div
                className={`relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-md bg-gray-100 ${
                  isEven ? "lg:order-last" : "lg:order-first"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
              </div>

              {/* Content Column */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-6">
                  <div style={{ color: "green" }}  className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#32904017]">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest bg-gray-100 text-gray-600">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {item.description}
                </p>

                <Link
                  to={item.link}
                  style={{ color: "green" }}
                  className="inline-flex items-center gap-2 text-sm font-semibold hover:text-emerald-800 transition-colors w-fit"
                >
                  Explore Challenge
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
          );
        })}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

export default WasteChallenges;
