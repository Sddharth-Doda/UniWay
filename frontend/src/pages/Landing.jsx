import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="bg-gradient-to-br from-orange-50 via-white to-orange-100">
      <div className="container mx-auto px-4 py-20 flex flex-col md:flex-row items-center">
        
        {/* Text Section */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Discover <span className="text-[#d3632d]">Your Campus</span> Like Never Before
          </h1>
          <p className="text-lg text-gray-700 max-w-lg">
            “Never Get Lost on Campus Again” Know exactly where to go anytime, anywhere.
          </p>
          <div className="space-x-4">
            <Link
              to="/locations"
              className="bg-[#d3632d] text-white px-6 py-3 rounded-lg hover:bg-[#b44f21] transition"
            >
              Explore Locations
            </Link>
            <Link
            to="/learn-more"
            className="border border-[#d3632d] text-[#d3632d] px-6 py-3 rounded-lg hover:bg-orange-50 transition">
                Learn More
            </Link>
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 mt-12 md:mt-0">
          <img
            src="./src/assets/dome.png"
            alt="Campus"
            className="rounded-2xl w-120 mx-auto shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}