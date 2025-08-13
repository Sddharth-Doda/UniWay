import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx"; 
import "mapbox-gl/dist/mapbox-gl.css";
import "./index.css"; // Tailwind CSS

createRoot(document.getElementById("root")).render(<App />);
