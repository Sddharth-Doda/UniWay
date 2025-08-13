import React, { useEffect, useState } from "react";

export default function Locations() {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/locations")
      .then(res => res.json())
      .then(data => {
        setLocations(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching locations:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Locations</h1>
      {locations.length === 0 ? (
        <p>No locations found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map(loc => (
            <div
              key={loc._id}
              className="border rounded-lg p-4 shadow hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold">{loc.name}</h2>
              <p className="text-gray-600">{loc.category}</p>
              <p className="mt-2">{loc.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}