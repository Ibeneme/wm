import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const BrandPerks = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="bg-[#023009] overflow-hidden py-24 text-white relative">
      {/* Background ambient glow */}
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(27,204,54,0.08)_0,transparent_70%)] pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      />

      {/* Section Header */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-16 relative z-10">
        <div
          className="inline-flex p-1 px-4 rounded-full items-center gap-2 text-xs font-bold uppercase tracking-wider mb-4 opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards] border border-[#1BCC36]/30"
          style={{
            animationDelay: "0ms",
            background: "rgba(27, 204, 54, 0.1)",
            color: "#1BCC36",
          }}
        >
          Why Cities Love Us
        </div>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight tracking-tight opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "120ms" }}
        >
          Built to Keep Your City <br />
          <span className="text-[#1BCC36]">Clean and Running Smoothly.</span>
        </h2>

        <p
          className="mt-4 text-lg text-gray-300 leading-relaxed opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards]"
          style={{ animationDelay: "260ms" }}
        >
          We replace complicated software with simple tools that help city
          managers, cleanup crews, and neighborhoods work better together.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card A — Contractor Tracking (large, with avatar row + stat) */}
          <div
            className="md:col-span-5 group relative bg-[#043d12] border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col justify-between opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards] hover:bg-[#064e18] hover:border-[#1BCC36]/60 transition-colors duration-500"
            style={{
              animationDelay: "300ms",
              transform: `translateY(${scrollY * 0.04}px)`,
            }}
          >
            <div>
              <span
                className="text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block mb-6"
                style={{
                  background: "rgba(27, 204, 54, 0.15)",
                  color: "#1BCC36",
                }}
              >
                Team Management
              </span>

              {/* Avatar row, standing in for tracked crews */}
              <div className="flex items-center mb-6">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-[#043d12] flex items-center justify-center text-[10px] font-bold text-[#023009]"
                    style={{
                      background: "#1BCC36",
                      marginLeft: i === 0 ? 0 : -10,
                    }}
                  >
                    C{i + 1}
                  </div>
                ))}
                <div
                  className="w-10 h-10 rounded-full border-2 border-[#043d12] flex items-center justify-center text-[10px] font-bold"
                  style={{
                    background: "rgba(255,255,255,0.1)",
                    marginLeft: -10,
                  }}
                >
                  +8
                </div>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#1BCC36] transition-colors duration-300">
                Easy Contractor Tracking
              </h3>
              <p className="text-gray-300 leading-relaxed text-base">
                Keep an eye on the trucks and teams collecting waste. See who is
                finishing their routes on time and make sure the city is getting
                what it pays for — without the paperwork headache.
              </p>
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-between">
              <Link
                to="/platform/contractors"
                className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#1BCC36] transition-colors duration-300"
              >
                <span>See How It Works</span>
                <svg
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2 text-[#1BCC36]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Card B — plain stat card */}
          <div
            className="md:col-span-3 group relative bg-[#043d12] border border-white/10 rounded-3xl p-8 flex flex-col justify-between opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards] hover:bg-[#064e18] hover:border-[#1BCC36]/60 transition-colors duration-500"
            style={{
              animationDelay: "420ms",
              transform: `translateY(${scrollY * 0.02}px)`,
            }}
          >
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Commitment to on-time, verified collection routes
            </p>
            <div>
              <div className="text-5xl font-extrabold text-white mb-2">98%</div>
              <p className="text-sm text-gray-300">
                Routes completed on schedule, city-wide
              </p>
            </div>
          </div>

          {/* Card C — accent card with floating overlap badge */}
          <div
            className="md:col-span-4 group relative rounded-3xl p-8 flex flex-col justify-between opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards] transition-transform duration-500 overflow-visible"
            style={{
              background: "#1BCC36",
              animationDelay: "540ms",
              transform: `translateY(${scrollY * 0.06}px)`,
            }}
          >
            <div className="flex items-start justify-between">
              <span
                className="text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider text-[#023009]"
                style={{ background: "rgba(2, 48, 9, 0.15)" }}
              >
                Clear Numbers
              </span>
              <svg
                className="w-5 h-5 text-[#023009] transition-transform duration-300 group-hover:rotate-45"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </div>

            <div className="mt-8">
              <div className="text-4xl font-extrabold text-[#023009] mb-2 leading-none">
                Simple Daily Reports
              </div>
              <p className="text-[#04260a] text-sm leading-relaxed mt-3">
                Turn messy pickup data into clean, easy-to-read charts. Spot
                busy areas and find simple ways to save time and money.
              </p>
            </div>

            {/* Floating dark overlap card */}
            <div className="absolute -bottom-6 -right-4 w-32 sm:w-36 bg-[#043d12] border border-white/10 rounded-2xl p-4 shadow-xl group-hover:-translate-y-1 transition-transform duration-500">
              <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                Reports / Week
              </p>
              <p className="text-2xl font-extrabold text-[#1BCC36]">12k+</p>
            </div>
          </div>

          {/* Card D — full-width Quick Problem Solving */}
          <div
            className="md:col-span-12 group relative bg-[#043d12] border border-white/10 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row md:items-center gap-8 opacity-0 animate-[fadeInUp_0.7s_ease-out_forwards] hover:bg-[#064e18] hover:border-[#1BCC36]/60 transition-colors duration-500"
            style={{
              animationDelay: "660ms",
              transform: `translateY(${scrollY * 0.03}px)`,
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#1BCC36]/40 group-hover:bg-[#1BCC36]/10 transition-all duration-300 shrink-0"
              style={{ background: "rgba(255, 255, 255, 0.03)" }}
            >
              <svg
                className="w-8 h-8 text-[#1BCC36]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>

            <div className="flex-1">
              <span
                className="text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block mb-4"
                style={{
                  background: "rgba(27, 204, 54, 0.15)",
                  color: "#1BCC36",
                }}
              >
                Fast Cleanup
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#1BCC36] transition-colors duration-300">
                Quick Problem Solving
              </h3>
              <p className="text-gray-300 leading-relaxed text-base max-w-2xl">
                Let citizens report overflowing bins or illegal dumping right
                from their phones. Your cleanup crews get the exact location so
                they can fix it right away.
              </p>
            </div>

            <Link
              to="/platform/incidents"
              className="inline-flex items-center gap-2 text-sm font-bold text-white group-hover:text-[#1BCC36] transition-colors duration-300 shrink-0"
            >
              <span>See How It Works</span>
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2 text-[#1BCC36]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default BrandPerks;
