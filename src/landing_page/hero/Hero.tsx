import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="bg-white overflow-hidden">
      {/* Top Hero Content */}
      <div className="max-w-4xl mx-auto px-4 pt-[160px] sm:px-6 pt-24 pb-16 text-center">
        {/* Small label */}
        <div
          className="inline-flex p-1 px-2 rounded-full items-center gap-2 text-sm  font-medium mb-1 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
          style={{
            animationDelay: "0ms",
            background: "#35B54821",
            color: "#35B548",
          }}
        >
          Smart Waste Management
        </div>

        {/* Main Heading */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "120ms" }}
        >
          Waste Management and
          <br />a Cleaner{" "}
          <span style={{ color: "#35B548" }}>Garden City. </span>
        </h1>

        {/* Subtitle */}
        <p
          className="mt-6 text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "260ms" }}
        >
          Pioneering sustainable waste management. From collection to recycling,
          we deliver efficiency with precision and care.
        </p>

        {/* CTA Button */}
        <div
          className="mt-10 opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "400ms" }}
        >
          <Link
            to="/dashboard"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 hover:scale-105 transition-all duration-300"
          >
            Explore Dashboard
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

      {/* Large Image Section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          className="relative rounded-2xl overflow-hidden aspect-[16/9] opacity-0 animate-[fadeInScale_0.9s_ease-out_forwards]"
          style={{ animationDelay: "500ms" }}
        >
          <img
            src="https://images.unsplash.com/photo-1687079505660-d06d413ea8d7?q=80&w=1548&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Sustainable waste management and recycling"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "2.4k+", label: "Collections Tracked" },
            { value: "98%", label: "On-time Pickups" },
            { value: "150+", label: "Active Routes" },
            { value: "85%", label: "Recycling Rate" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]"
              style={{ animationDelay: `${700 + i * 100}ms` }}
            >
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes */}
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
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.97);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
