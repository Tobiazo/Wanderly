import { useRef, useState } from 'react';
import Globe from 'react-globe.gl';

const allDestinations = [
  { name: 'Oslo', lat: 59.9139, lng: 10.7522, size: 1.5, color: 'yellow' },
  { name: 'Tokyo', lat: 35.652832, lng: 139.839478, size: 1.5, color: 'red' },
  { name: 'New York', lat: 40.712776, lng: -74.005974, size: 1.5, color: 'blue' },
  { name: 'Sydney', lat: -33.8688, lng: 151.2093, size: 1.5, color: 'green' },
  { name: 'Paris', lat: 48.8566, lng: 2.3522, size: 1.5, color: 'purple' },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357, size: 1.5, color: 'orange' },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074, size: 1.5, color: 'pink' },
];

const visitedDestinations = [
  { name: 'Oslo', lat: 59.9139, lng: 10.7522, size: 1.5, color: 'yellow' },
  { name: 'Paris', lat: 48.8566, lng: 2.3522, size: 1.5, color: 'purple' },
  { name: 'Cairo', lat: 30.0444, lng: 31.2357, size: 1.5, color: 'orange' },
  { name: 'Beijing', lat: 39.9042, lng: 116.4074, size: 1.5, color: 'pink' },
];

// Haversine formula to calculate distance between two lat/lng points in kilometers
const haversineDistance = (lat1, lng1, lat2, lng2) => {
  const toRad = (value) => (value * Math.PI) / 180;
  const R = 6371; // Radius of the Earth in kilometers

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
};

const GlobePage = () => {
  const globeRef = useRef();
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showVisited, setShowVisited] = useState(false);
  const [flightTime, setFlightTime] = useState(null);

  const handleLabelClick = (label) => {
    globeRef.current.pointOfView({ lat: label.lat, lng: label.lng, altitude: 2 }, 1000);
    setSelectedCountry(label);

    // Calculate distance from Oslo to selected city
    const distance = haversineDistance(59.9139, 10.7522, label.lat, label.lng);

    // Assume average flight speed of 900 km/h
    const flightTimeEstimate = distance / 900;
    setFlightTime(flightTimeEstimate.toFixed(2)); // round to 2 decimal places
  };

  const arcsData = selectedCountry
    ? [
        {
          startLat: 59.9139,
          startLng: 10.7522,
          endLat: selectedCountry.lat,
          endLng: selectedCountry.lng,
          color: ['yellow', selectedCountry.color],
        },
      ]
    : [];

  const destinationsToShow = showVisited ? visitedDestinations : allDestinations;

  return (
    <div className="relative w-full h-screen">
      <Globe
        ref={globeRef}
        globeImageUrl={'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'}
        labelsData={destinationsToShow}
        labelText="name"
        labelSize={(label) => label.size}
        labelColor={(label) => label.color}
        labelDotRadius={0.5}
        onLabelClick={handleLabelClick}
        arcsData={arcsData}
        arcColor={(arc) => arc.color}
        arcStroke={0.7}
        arcAltitudeAutoScale={0.7}
        arcDashLength={0.3}
        arcDashGap={1}
        arcDashInitialGap={0.3}
        arcDashAnimateTime={4000}
        arcAltitude={0.25}
      />

      <div className="absolute top-1/3 left-56 transform -translate-x-1/2 -translate-y-1/2 text-center bg-white p-5 rounded-md border-2 border-white">
        <h1 className="text-4xl font-bold mb-2">{showVisited ? 'Your destinations' : 'All destinations'}</h1>
        <button
          onClick={() => {
            setShowVisited(!showVisited);
            setSelectedCountry(null);
            setFlightTime(null);
          }}
          className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          {showVisited ? 'Show All Destinations' : 'Show Visited Destinations'}
        </button>
        <ul className="list-none text-xl">
          {destinationsToShow.map((city) => (
            <li key={city.name} className="cursor-pointer hover:text-red-400" onClick={() => handleLabelClick(city)}>
              {city.name}
            </li>
          ))}
        </ul>
        {selectedCountry && flightTime && (
          <p className="mt-4 text-lg">
            Estimated flight time to {selectedCountry.name}: {flightTime} hours
          </p>
        )}
      </div>
    </div>
  );
};

export default GlobePage;
