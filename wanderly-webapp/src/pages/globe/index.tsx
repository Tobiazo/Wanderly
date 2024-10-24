import { useRef, useState, useEffect } from 'react';
import { debounce } from 'lodash'; // Import debounce from lodash
import Globe from 'react-globe.gl';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { allDestinations, haversineDistance, visitedDestinations } from './utils';
import Navbar from '@/components/Navbar';
import type { GlobeMethods } from 'react-globe.gl';

type Country = {
  name: string;
  lat: number;
  lng: number;
  color: string;
};

const GlobePage = () => {
  const globeRef = useRef<GlobeMethods | undefined>();
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [flightTime, setFlightTime] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [windowSize, setWindowSize] = useState<number>(window.innerWidth);

  const handleResize = debounce(() => {
    setWindowSize(window.innerWidth);
    setIsMobile(window.innerWidth < 768);
  }, 300);
  useEffect(() => {
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      handleResize.cancel();
    };
  }, [handleResize]);

  useEffect(() => {
    if (globeRef.current) {
      const altitude = isMobile ? 4 : 2;
      globeRef.current.pointOfView({ lat: 0, lng: 0, altitude }, 0);
    }
  }, [isMobile]);

  const handleLabelClick = (label: Country) => {
    if (!label) return;

    if (globeRef.current) {
      globeRef.current.controls().autoRotate = false;
      globeRef.current.pointOfView({ lat: label.lat, lng: label.lng, altitude: 2 }, 700);
    }

    setSelectedCountry(label);

    const distance = haversineDistance(59.9139, 10.7522, label.lat, label.lng);
    const flightTimeEstimate = distance / 900;
    setFlightTime(flightTimeEstimate.toFixed(2));
  };

  const resetSelection = () => {
    setSelectedCountry(null);
    setFlightTime(null);
    if (globeRef.current) {
      globeRef.current.pointOfView({ lat: 0, lng: 0, altitude: 2 }, 700);
    }
  };

  const arcsData = selectedCountry
    ? [
        {
          startLat: 59.9139,
          startLng: 10.7522,
          endLat: selectedCountry.lat,
          endLng: selectedCountry.lng,
          color: ['yellow', selectedCountry.color],
          dashLength: 1,
          animationSpeed: 0.01,
        },
      ]
    : [];

  return (
    <div className="flex flex-col h-screen w-full overflow-hidden relative">
      <div className="relative z-50">
        <Navbar isBlack />
      </div>

      <div className="absolute inset-0 z-0 flex justify-center items-center">
        <Globe
          key={windowSize}
          ref={globeRef}
          globeImageUrl={'/earth-blue-marble.jpg'}
          labelsData={allDestinations}
          labelText="name"
          labelSize={1.5}
          labelColor={() => 'yellow'}
          labelDotRadius={0.5}
          onLabelClick={handleLabelClick}
          arcsData={arcsData}
          arcColor={(arc) => arc.color}
          arcStroke={0.7}
          arcAltitudeAutoScale={0.7}
          arcDashLength={1}
          arcDashGap={0}
          arcDashInitialGap={0}
          arcDashAnimateTime={4000}
          arcAltitude={0.25}
        />
      </div>

      {selectedCountry && flightTime && (
        <section className="absolute bottom-4 left-1/2 transform -translate-x-1/2  text-white p-2 rounded-md shadow-md w-11/12 max-w-xs text-sm z-50 md:w-64 md:max-w-sm md:top-40 md:right-10 md:left-auto md:bottom-auto md:text-base">
          <h2 className="text-lg font-bold mb-1">Oslo to {selectedCountry.name}</h2>
          <p>Flight time from Oslo: {flightTime} hours</p>
          <p className="mt-1">Latitude: {selectedCountry.lat}</p>
          <p>Longitude: {selectedCountry.lng}</p>
        </section>
      )}

      <div className="fixed top-28 left-1/2 transform -translate-x-1/2 z-50 w-60 md:top-40 md:left-16 md:transform-none">
        <Select
          onValueChange={(value) => {
            if (value === 'reset') {
              resetSelection();
            } else {
              const selectedCity = visitedDestinations.find((city) => city.name === value);
              handleLabelClick(selectedCity as Country);
            }
          }}
        >
          <SelectTrigger className="bg-black text-white px-4 py-2 rounded-md shadow-md w-full">
            {selectedCountry ? selectedCountry.name : 'Select Destination'}
          </SelectTrigger>
          <SelectContent className="bg-black text-white">
            <SelectItem value="reset">Select Destination</SelectItem>
            {visitedDestinations.map((city) => (
              <SelectItem key={city.name} value={city.name}>
                {city.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default GlobePage;
