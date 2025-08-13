import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-[#d3632d] via-[#e6733d] to-[#f08a54] shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center text-white">
        <Link to="/" className="text-2xl font-bold">Muj UniWay</Link>
        <div className="space-x-6">
          <Link to="/" className="font-semibold hover:underline">Home</Link>
          <Link to="/locations" className="font-semibold hover:underline">Locations</Link>
        </div>
      </div>
    </nav>
  );
}
