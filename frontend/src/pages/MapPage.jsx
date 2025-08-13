import React, { useRef, useEffect, useState } from "react";
import mapboxgl from "mapbox-gl";

// Mapbox Access Token
mapboxgl.accessToken = 'pk.eyJ1IjoiYWRpdGh5YXZlZGFudGFtIiwiYSI6ImNtZTRjdXIwdTBlcHoyanM4amxuMjJ1a2MifQ.tQcDGO0NBZeAMTOVQkiK7g';

// Constants for the MUJ map data
const mujBounds = [[75.5550, 26.8380], [75.5750, 26.8500]];
const mujGeoJson = {
  "type": "FeatureCollection",
  "features": [
    { "type": "Feature", "properties": { "name": "B1" }, "geometry": { "type": "Point", "coordinates": [75.563041, 26.841492] } },
    { "type": "Feature", "properties": { "name": "B2" }, "geometry": { "type": "Point", "coordinates": [75.562436, 26.842009] } },
    { "type": "Feature", "properties": { "name": "B3" }, "geometry": { "type": "Point", "coordinates": [75.562506, 26.841358] } },
    { "type": "Feature", "properties": { "name": "B4" }, "geometry": { "type": "Point", "coordinates": [75.562244, 26.841255] } },
    { "type": "Feature", "properties": { "name": "B5" }, "geometry": { "type": "Point", "coordinates": [75.562098, 26.841737] } },
    { "type": "Feature", "properties": { "name": "B6" }, "geometry": { "type": "Point", "coordinates": [75.561763, 26.842036] } },
    { "type": "Feature", "properties": { "name": "B7" }, "geometry": { "type": "Point", "coordinates": [75.561207, 26.841772] } },
    { "type": "Feature", "properties": { "name": "QUESS" }, "geometry": { "type": "Point", "coordinates": [75.561531, 26.841297] } },
    { "type": "Feature", "properties": { "name": "BLUEDOVE" }, "geometry": { "type": "Point", "coordinates": [75.561744, 26.840442] } },
    { "type": "Feature", "properties": { "name": "G1" }, "geometry": { "type": "Point", "coordinates": [75.563094, 26.840955] } },
    { "type": "Feature", "properties": { "name": "G2" }, "geometry": { "type": "Point", "coordinates": [75.562564, 26.840747] } },
    { "type": "Feature", "properties": { "name": "G3" }, "geometry": { "type": "Point", "coordinates": [75.562923, 26.840671] } },
    { "type": "Feature", "properties": { "name": "G4" }, "geometry": { "type": "Point", "coordinates": [75.562131, 26.840626] } },
    { "type": "Feature", "properties": { "name": "MUJ Entrance" }, "geometry": { "type": "Point", "coordinates": [75.564164, 26.841651] } },
    { "type": "Feature", "properties": { "name": "Parking" }, "geometry": { "type": "Point", "coordinates": [75.564617, 26.841167] } },
    { "type": "Feature", "properties": { "name": "Academic Block One" }, "geometry": { "type": "Point", "coordinates": [75.564466, 26.842575] } },
    { "type": "Feature", "properties": { "name": "Academic Block Two" }, "geometry": { "type": "Point", "coordinates": [75.566194, 26.843235] } },
    { "type": "Feature", "properties": { "name": "Academic Block Three" }, "geometry": { "type": "Point", "coordinates": [75.564105, 26.844043] } },
    { "type": "Feature", "properties": { "name": "Academic Block Four (Lecture Hall Complex)" }, "geometry": { "type": "Point", "coordinates": [75.564857, 26.843947] } },
    { "type": "Feature", "properties": { "name": "Old Mess" }, "geometry": { "type": "Point", "coordinates": [75.565237, 26.843063] } },
    { "type": "Feature", "properties": { "name": "Old Mess Food Court" }, "geometry": { "type": "Point", "coordinates": [75.565402, 26.842695] } },
    { "type": "Feature", "properties": { "name": "Grand Staircase" }, "geometry": { "type": "Point", "coordinates": [75.565537, 26.842454] } },
    { "type": "Feature", "properties": { "name": "Administrative Block (Dome Building)" }, "geometry": { "type": "Point", "coordinates": [75.565944, 26.841772] } },
    { "type": "Feature", "properties": { "name": "AB3 Park" }, "geometry": { "type": "Point", "coordinates": [75.563696, 26.843845] } }
  ]
};
const allLocations = mujGeoJson.features.map(loc => ({
  name: loc.properties.name,
  coordinates: loc.geometry.coordinates
}));

const MapPage = () => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const destinationMarker = useRef(null);

  // State management for UI and route data
  const [fromInputText, setFromInputText] = useState("");
  const [toInputText, setToInputText] = useState("");
  const [startPoint, setStartPoint] = useState(null);
  const [endPoint, setEndPoint] = useState(null);
  const [fromResultsVisible, setFromResultsVisible] = useState(false);
  const [toResultsVisible, setToResultsVisible] = useState(false);
  const [isRouteInfoVisible, setIsRouteInfoVisible] = useState(false);
  const [routeDetails, setRouteDetails] = useState({ duration: null, distance: null, directions: [] });
  const [isMessageModalVisible, setIsMessageModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const checkAndShowStartButton = () => {
    return startPoint && endPoint;
  };

  const showMessage = (text) => {
    setModalMessage(text);
    setIsMessageModalVisible(true);
  };

  const updateDestinationMarker = (coords) => {
    if (destinationMarker.current) {
      destinationMarker.current.remove();
    }
    if (!coords) return;

    const el = document.createElement('div');
    el.style.width = '12px';
    el.style.height = '12px';
    el.style.backgroundColor = 'red';
    el.style.border = '2px solid white';
    el.style.borderRadius = '50%';
    el.style.boxShadow = '0 0 3px rgba(0,0,0,0.5)';
    destinationMarker.current = new mapboxgl.Marker({ element: el }).setLngLat(coords).addTo(map.current);
  };

  // Get route from Mapbox Directions API
  const getRoute = async (originCoords, destinationCoords) => {
    if (!originCoords || !destinationCoords) {
      if (map.current.getLayer('route')) map.current.removeLayer('route');
      if (map.current.getSource('route')) map.current.removeSource('route');
      setIsRouteInfoVisible(false);
      return;
    }

    try {
      const query = await fetch(
        `https://api.mapbox.com/directions/v5/mapbox/walking/${originCoords.join(',')};${destinationCoords.join(',')
        }?steps=true&geometries=geojson&access_token=${mapboxgl.accessToken}`
      );
      const json = await query.json();
      if (!json.routes || json.routes.length === 0) {
        throw new Error('No route found from Mapbox API.');
      }
      const route = json.routes[0];
      const geojson = {
        type: 'Feature',
        properties: {},
        geometry: route.geometry
      };

      if (map.current.getSource('route')) {
        map.current.getSource('route').setData(geojson);
      } else {
        map.current.addLayer({
          id: 'route',
          type: 'line',
          source: { type: 'geojson', data: geojson },
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#3b82f6', 'line-width': 6, 'line-opacity': 0.75 }
        });
      }

      const coordinates = route.geometry.coordinates;
      const bounds = new mapboxgl.LngLatBounds(coordinates[0], coordinates[0]);
      for (const coord of coordinates) {
        bounds.extend(coord);
      }
      map.current.fitBounds(bounds, { padding: 50, duration: 1500 });

      const distanceKm = (route.distance / 1000).toFixed(2);
      const durationMinutes = Math.round(route.duration / 60);

      setRouteDetails({
        duration: `${durationMinutes} min`,
        distance: `${distanceKm} km`,
        directions: route.legs[0].steps.map(step => step.maneuver.instruction),
      });

      setIsRouteInfoVisible(true);
    } catch (error) {
      console.error('Error fetching route:', error);
      showMessage('Error fetching route. Please try again.');
      setIsRouteInfoVisible(false);
    }
  };

  useEffect(() => {
    // Initialize map only once
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/adithyavedantam/cme64oep2002101sa2om9aa4e", // New custom style
      center: [75.5652, 26.8439],
      zoom: 16,
      maxBounds: mujBounds,
    });

    // Add geolocation control
    const geolocate = new mapboxgl.GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,
      showUserHeading: true,
    });
    map.current.addControl(geolocate, 'bottom-right');

    // Handle user location button click
    geolocate.on('geolocate', (e) => {
      if (fromInputText === "Your Location" || !fromInputText) {
        setStartPoint([e.coords.longitude, e.coords.latitude]);
      }
    });

    map.current.on('load', () => {
      map.current.addSource('mujmap-source', { 'type': 'geojson', 'data': mujGeoJson });
      map.current.addLayer({
        'id': 'mujmap-points',
        'type': 'symbol',
        'source': 'mujmap-source',
        'layout': { 'icon-image': 'marker-15', 'icon-allow-overlap': true }
      });

      map.current.on('click', 'mujmap-points', (e) => {
        const coordinates = e.features[0].geometry.coordinates.slice();
        const name = e.features[0].properties.name;
        if (endPoint && endPoint.toString() === coordinates.toString()) {
          // If the destination is already set to this point, do nothing
          return;
        }
        setToInputText(name);
        setEndPoint(coordinates);
        new mapboxgl.Popup().setLngLat(coordinates).setHTML(`<strong>${name}</strong>`).addTo(map.current);
      });

      map.current.on('mouseenter', 'mujmap-points', () => map.current.getCanvas().style.cursor = 'pointer');
      map.current.on('mouseleave', 'mujmap-points', () => map.current.getCanvas().style.cursor = '');
    });

    // Cleanup function
    return () => {
      if (map.current) map.current.remove();
    };
  }, []);

  // Effect to update the destination marker whenever endPoint changes
  useEffect(() => {
    updateDestinationMarker(endPoint);
  }, [endPoint]);

  const handleStartRoute = () => {
    if (checkAndShowStartButton()) {
      getRoute(startPoint, endPoint);
    }
  };

  const handleCompleteRoute = () => {
    setIsRouteInfoVisible(false);
    if (map.current.getLayer('route')) map.current.removeLayer('route');
    if (map.current.getSource('route')) map.current.removeSource('route');
  };

  const handleSwap = () => {
    setFromInputText(toInputText);
    setToInputText(fromInputText);
    setStartPoint(endPoint);
    setEndPoint(startPoint);
  };

  const renderDropdown = (inputValue, setInputText, inputType) => {
    const locations = (inputType === 'from') ? [{ name: "Your Location", coordinates: null }, ...allLocations] : allLocations;
    const filteredResults = locations.filter(loc => loc.name.toLowerCase().includes(inputValue.toLowerCase()));

    if (filteredResults.length > 0 && inputValue.length > 0) {
      return (
        <ul className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl max-h-48 overflow-y-auto">
          {filteredResults.map((location, index) => (
            <li
              key={index}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
              onClick={() => {
                setInputText(location.name);
                if (inputType === 'from') {
                  setStartPoint(location.coordinates);
                  setFromResultsVisible(false);
                } else {
                  setEndPoint(location.coordinates);
                  setToResultsVisible(false);
                }
              }}
            >
              {location.name}
            </li>
          ))}
        </ul>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col h-screen relative">
      <div
        ref={mapContainer}
        className="flex-1"
        style={{
          height: "calc(100vh - 114px)", // navbar + footer height
          width: "100%",
        }}
      />

      <div className={`search-container absolute top-4 left-4 z-10 w-full max-w-sm md:max-w-md transition-all duration-500 ${isRouteInfoVisible ? 'docked' : ''}`}>
        <div className="relative flex flex-col items-center justify-between bg-white rounded-lg shadow-lg p-2 md:p-3">
          <div className="flex w-full">
            <div className="flex-1 relative mr-2">
              <input
                type="text"
                id="from-input"
                placeholder="Start Point (Your Location)"
                value={fromInputText}
                onChange={(e) => {
                  setFromInputText(e.target.value);
                  setFromResultsVisible(true);
                  setStartPoint(null); // Clear start point on text change
                }}
                onFocus={() => setFromResultsVisible(true)}
                onBlur={() => setTimeout(() => setFromResultsVisible(false), 200)}
                className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
              />
              {fromResultsVisible && renderDropdown(fromInputText, setFromInputText, 'from')}
            </div>
            <button
              id="swap-btn"
              onClick={handleSwap}
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors self-center"
            >
              ⬍
            </button>
            <div className="flex-1 relative ml-2">
              <input
                type="text"
                id="to-input"
                placeholder="Destination"
                value={toInputText}
                onChange={(e) => {
                  setToInputText(e.target.value);
                  setToResultsVisible(true);
                  setEndPoint(null); // Clear end point on text change
                }}
                onFocus={() => setToResultsVisible(true)}
                onBlur={() => setTimeout(() => setToResultsVisible(false), 200)}
                className="w-full px-3 py-2 rounded-lg border-2 border-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
              />
              {toResultsVisible && renderDropdown(toInputText, setToInputText, 'to')}
            </div>
          </div>
          <button
            id="start-btn"
            onClick={handleStartRoute}
            className={`mt-4 w-full bg-blue-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors ${checkAndShowStartButton() ? '' : 'hidden'}`}
          >
            Start
          </button>
        </div>

        <div id="route-info-container" className={`absolute top-full left-0 z-9 w-full max-w-md bg-white rounded-b-lg shadow-md p-4 transition-all duration-500 ${isRouteInfoVisible ? 'flex' : 'hidden'} flex-col gap-4 max-h-96 overflow-y-auto`}>
          <div id="route-info-header" className="flex justify-between items-center font-bold text-lg text-gray-900 border-b border-gray-200 pb-2">
            <span id="route-duration">{routeDetails.duration}</span>
            <span id="route-distance">{routeDetails.distance}</span>
          </div>
          <ul id="directions-list" className="flex flex-col gap-2 list-none p-0 m-0">
            {routeDetails.directions.map((direction, index) => (
              <li key={index} className="text-sm text-gray-700">
                {direction}
              </li>
            ))}
          </ul>
          <button
            id="complete-btn"
            onClick={handleCompleteRoute}
            className="mt-4 w-full bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors"
          >
            Complete
          </button>
        </div>
      </div>

      <div id="message-modal" className={`fixed top-0 left-0 w-full h-full bg-black bg-opacity-60 z-50 flex items-center justify-center ${isMessageModalVisible ? '' : 'hidden'}`}>
        <div className="modal-content bg-white p-6 rounded-xl w-11/12 max-w-sm text-center shadow-2xl">
          <p id="modal-text" className="text-lg text-gray-700">{modalMessage}</p>
          <button
            onClick={() => setIsMessageModalVisible(false)}
            className="mt-4 bg-blue-600 text-white font-bold py-2 px-6 rounded-full hover:bg-blue-700 transition-colors"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

export default MapPage;