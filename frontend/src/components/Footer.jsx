import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-black py-6 mt-8 shadow-lg">
      <div className="container mx-auto text-center">
        <p className="text-sm tracking-wide">
          &copy; {new Date().getFullYear()} <span className="font-semibold">UniWay</span>. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
