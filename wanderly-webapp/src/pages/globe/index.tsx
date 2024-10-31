import { useRef, useState, useEffect, useMemo } from 'react';
import Globe from 'react-globe.gl';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { haversineDistance } from './utils';
import type { GlobeMethods } from 'react-globe.gl';
import Navbar from '@/components/Navbar';
import { useDebouncedCallback } from 'use-debounce';
import { useSession } from '@/lib/hooks/useSession';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchAllCities, selectAllCities } from '@/redux/features/city/citySlice';

type GlobeCountry = {
  name: string;
  lat: number;
  lng: number;
  color: string;
};

const GlobePage = () => {
  const globeRef = useRef<GlobeMethods | undefined>();
  const [selectedCountry, setSelectedCountry] = useState<GlobeCountry | null>(null);
  const [flightTime, setFlightTime] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [windowSize, setWindowSize] = useState<number>(window.innerWidth);

  const { user, isLoggedIn, isLoading } = useSession();
  const dispatch = useAppDispatch();

  // Fetch cities from Redux state
  const allCities = useAppSelector(selectAllCities);

  // Memoize destinations to prevent re-renders
  const destinations = useMemo(() => {
    const userDestinations =
      isLoggedIn && user?.wantToVisitCity
        ? user.wantToVisitCity.map((city) => ({
            name: city.name,
            lat: city.latitude,
            lng: city.longitude,
            color: 'yellow',
          }))
        : allCities.map((city) => ({
            name: city.name,
            lat: city.latitude,
            lng: city.longitude,
            color: 'yellow',
          }));

    // Add Oslo as a static point
    return [...userDestinations, { name: 'Oslo', lat: 59.911491, lng: 10.757933, color: 'red' }];
  }, [isLoggedIn, user, allCities]);

  // Fetch cities if user is not logged in and no cities are in the state
  useEffect(() => {
    if (!isLoggedIn && allCities.length === 0) {
      dispatch(fetchAllCities());
    }
  }, [dispatch, isLoggedIn, allCities.length]);

  const handleResize = useDebouncedCallback(() => {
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

  const handleLabelClick = (label: GlobeCountry) => {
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
          color: ['red', selectedCountry.color],
          dashLength: 1,
          animationSpeed: 0.01,
        },
      ]
    : [];

  if (isLoading) return <>Loading</>;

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
          labelsData={destinations}
          labelText="name"
          labelSize={1.5}
          labelColor={() => 'yellow'}
          labelDotRadius={0.5}
          onLabelClick={handleLabelClick}
          arcsData={arcsData}
          arcColor={(arc) => arc.color}
          arcStroke={0.7}
          arcAltitudeAutoScale={0.5}
          arcDashLength={1}
          arcDashGap={0}
          arcDashInitialGap={0}
          arcDashAnimateTime={4000}
          arcAltitude={0.1}
        />
      </div>

      {selectedCountry && flightTime && (
        <section className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-white p-2 rounded-md shadow-md w-11/12 max-w-xs text-sm z-50 md:w-64 md:max-w-sm md:top-40 md:right-10 md:left-auto md:bottom-auto md:text-base">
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
              const selectedCity = destinations.find((city) => city.name === value);
              handleLabelClick(selectedCity as GlobeCountry);
            }
          }}
        >
          <SelectTrigger className="bg-black text-white px-4 py-2 rounded-md shadow-md w-full">
            {selectedCountry ? selectedCountry.name : isLoggedIn ? 'Your wishlist' : 'Select Destination'}
          </SelectTrigger>
          <SelectContent className="bg-black text-white">
            <SelectItem value="reset">{isLoggedIn ? 'Your wishlist' : 'Select Destination'}</SelectItem>
            {destinations.map((city) => (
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
