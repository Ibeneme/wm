import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#0e2418] text-white pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Top Grid Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-16 border-b border-white/10">
          {/* Column 1: Services */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              Services
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a
                  href="#collections"
                  onClick={(e) => scrollToSection(e, "collections")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Waste Collection
                </a>
              </li>
              <li>
                <a
                  href="#incident-reporting"
                  onClick={(e) => scrollToSection(e, "incident-reporting")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Dump Site Clearing
                </a>
              </li>
              <li>
                <a
                  href="#incident-reporting"
                  onClick={(e) => scrollToSection(e, "incident-reporting")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Hazardous Disposal
                </a>
              </li>
              <li>
                <a
                  href="#home"
                  onClick={(e) => scrollToSection(e, "home")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  The RIWAMA Club
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Portal / Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <a
                  href="#dashboard"
                  onClick={(e) => scrollToSection(e, "dashboard")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Dashboard Overview
                </a>
              </li>
              <li>
                <a
                  href="#analytics"
                  onClick={(e) => scrollToSection(e, "analytics")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Waste Analytics
                </a>
              </li>
              <li>
                <a
                  href="#reports"
                  onClick={(e) => scrollToSection(e, "reports")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  System Reports
                </a>
              </li>
              <li>
                <a
                  href="#incident-reporting"
                  onClick={(e) => scrollToSection(e, "incident-reporting")}
                  className="text-white hover:text-emerald-300 transition-colors"
                >
                  Rapid Incident Log
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: RIWAMA Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              RIWAMA
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Partners
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Join Us
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Contact Support
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Site Map
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  All Field Experts
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Eco Articles
                </span>
              </li>
              <li>
                <span className="text-white hover:text-emerald-300 transition-colors cursor-pointer">
                  Sanitation Guide
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="space-y-4 lg:pl-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/50">
              Join the RIWAMA Club
            </h4>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Receive exclusive sanitation tips and community waste management
              updates from RIWAMA. It’s free!
            </p>
            {subscribed ? (
              <div className="p-3 bg-emerald-900/40 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 font-medium text-center">
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder:text-zinc-400 focus:outline-none focus:border-emerald-400 transition-all"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-[#bbf264] hover:bg-[#aae352] text-zinc-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md"
                >
                  Submit
                </button>
              </form>
            )}
            <p className="text-[10px] text-zinc-400 leading-tight">
              By signing up, you agree to our privacy policy.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#instagram"
                aria-label="Instagram"
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <rect
                    width="20"
                    height="20"
                    x="2"
                    y="2"
                    rx="5"
                    ry="5"
                    strokeWidth="2"
                  ></rect>
                  <path
                    d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                    strokeWidth="2"
                  ></path>
                  <line
                    x1="17.5"
                    x2="17.51"
                    y1="6.5"
                    y2="6.5"
                    strokeWidth="2"
                    strokeLinecap="round"
                  ></line>
                </svg>
              </a>
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Giant Brand Typography Display */}
        <div className="py-8 text-center overflow-hidden">
          <h1 className="text-[15vw] sm:text-[16vw] font-black tracking-tighter uppercase text-white leading-none select-none opacity-95">
            RIWAMA 
          </h1>
        </div>

        {/* Bottom Legal Notes */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-6 border-t border-white/10 text-[11px] text-zinc-400">
          <div>
            <p>© {new Date().getFullYear()} RIWAMA. All rights reserved.</p>
            <p className="mt-1 text-zinc-500">
              99, Aba Road, Port Harcourt, Rivers State
            </p>
            <p className="mt-1 text-zinc-500 max-w-2xl">
              RIWAMA Portals is a municipal sanitation framework registered
              under the State Environmental Protection Board laws and
              regulations.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0 font-medium">
            <span className="hover:text-white transition-colors cursor-pointer">
              Legal notices
            </span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
