import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Locations from "./pages/Locations";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LearnMore from "./pages/Learnmore";
import MapPage from "./pages/MapPage";

export default function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/locations" element={<MapPage />} />
            <Route path="/learn-more" element={<LearnMore />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
