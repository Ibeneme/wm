import { useState } from "react";

const WasteCollections = () => {
  const [activeItem, setActiveItem] = useState(1);

  const collections = [
    {
      id: 1,
      title: "Residential General Waste",
      description:
        "Standard weekly pickup for non-recyclable household waste. Ensure bins are placed by the curb before 6 AM to guarantee collection.",
      image:
        "https://images.unsplash.com/photo-1561069157-218187260215?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      title: "Dry Mixed Recycling",
      description: "Bi-weekly collection for plastics, cardboard, and glass.",
      image:
        "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Organic & Yard Waste",
      description:
        "Weekly seasonal pickup for grass clippings, leaves, and food scraps.",
      image:
        "https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b3JnYW5pYyUyMHdhc3RlfGVufDB8fDB8fHww",
    },
    {
      id: 4,
      title: "Bulk Item Disposal",
      description: "On-demand scheduling for furniture and large appliances.",
      image:
        "https://images.unsplash.com/photo-1528190336454-13cd56b45b5a?q=80&w=400&auto=format&fit=crop",
    },
  ];

  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Headers and Main Image */}
          <div className="flex flex-col">
            {/* Badge */}
            <div className="flex items-center gap-3 bg-gray-100 rounded-full p-1 pr-4 w-fit mb-8">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black text-white text-xs font-medium">
                01
              </span>
              <span className="text-sm font-medium text-gray-800">
                Collections
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-gray-900 leading-tight mb-6">
              <span className="text-emerald-500">Keep It Clean:</span> <br />
              Upcoming Pickup Schedule
            </h2>

            <p className="text-gray-500 text-lg max-w-md mb-10">
              Don't miss a single collection day! Check out our upcoming waste
              management schedules to stay updated on timings, zones, and
              sorting rules.
            </p>

            {/* Main Image */}
            <div className="w-full h-64 md:h-80 rounded-3xl overflow-hidden relative">
              <img
                src="https://images.unsplash.com/photo-1561503412-852800622772?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dHJhc2h8ZW58MHx8MHx8fDA%3D"
                alt="Waste management truck in neighborhood"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className="flex flex-col gap-2 mt-4 lg:mt-0 pt-8 lg:pt-16">
            <div className="flex flex-col gap-6">
              {collections.map((item) => {
                const isActive = activeItem === item.id;

                return (
                  <div
                    key={item.id}
                    className="border-b border-gray-100 pb-6 cursor-pointer group"
                    onClick={() => setActiveItem(item.id)}
                  >
                    {/* Item Header */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-gray-400 font-medium text-sm">
                          0{item.id}.
                        </span>
                        <h3
                          className={`text-xl md:text-2xl transition-colors duration-300 ${
                            isActive
                              ? "font-medium text-gray-900"
                              : "text-gray-600 group-hover:text-gray-900"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      {!isActive && (
                        <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 group-hover:border-gray-900 group-hover:text-gray-900 transition-colors">
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Active Expanded Content */}
                    {isActive && (
                      <div className="mt-6 flex flex-col sm:flex-row gap-6 items-start pl-8 animate-[fadeIn_0.3s_ease-in-out]">
                        <div className="flex-1">
                          <p className="text-gray-500 text-sm leading-relaxed mb-6">
                            {item.description}
                          </p>
                          <button className="px-5 py-2.5 rounded-full border border-gray-200 text-sm font-medium hover:border-gray-900 transition-colors">
                            View Details
                          </button>
                        </div>
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 hidden sm:block">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Join Button */}
            <div className="flex justify-end mt-8">
              <button className="flex items-center gap-3 bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-full text-sm font-medium transition-colors">
                Get Started
                <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Simple inline keyframe for smooth accordion reveal */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default WasteCollections;
