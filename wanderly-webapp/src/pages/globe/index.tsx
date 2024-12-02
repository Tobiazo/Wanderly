import { useRef, useState, useEffect, useMemo } from 'react';
import Globe from 'react-globe.gl';
import { Select, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/select';
import { haversineDistance } from './utils';
import type { GlobeMethods } from 'react-globe.gl';
import { useDebouncedCallback } from 'use-debounce';
import { useSession } from '@/hooks/useSession';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchAllCities, selectAllCities } from '@/redux/features/city/citySlice';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import globeImage from '@/assets/earth-blue-marble.jpg';
import globeBackgroundDark from '@/assets/night-sky.jpg';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { PAGE_SIZE } from '@/components/gridViewComponents/cityGrid';
import BeatLoader from 'react-spinners/BeatLoader';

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

  const { user, isLoggedIn, userStatus } = useSession();
  const dispatch = useAppDispatch();

  const allCities = useAppSelector(selectAllCities);

  const destinations = useMemo(() => {
    const userDestinations =
      isLoggedIn && user?.wantToVisitCity
        ? user.wantToVisitCity.map((city) => ({
            name: city.name,
            lat: city.latitude,
            lng: city.longitude,
            color: 'yellow',
          }))
        : allCities.slice(0, PAGE_SIZE).map((city) => ({
            name: city.name,
            lat: city.latitude,
            lng: city.longitude,
            color: 'yellow',
          }));

    return [{ name: 'Oslo', lat: 59.911491, lng: 10.757933, color: 'red' }, ...userDestinations];
  }, [isLoggedIn, user, allCities]);

  useEffect(() => {
    if (!isLoggedIn && allCities?.length < PAGE_SIZE) {
      dispatch(fetchAllCities());
    }
  }, [dispatch, isLoggedIn, allCities]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
    const hours = Math.floor(flightTimeEstimate);
    const minutes = Math.round((flightTimeEstimate - hours) * 60);
    setFlightTime(`${hours}h ${minutes}m`);
  };

  const resetSelection = () => {
    setSelectedCountry(null);
    setFlightTime(null);
    if (globeRef.current) {
      globeRef.current.pointOfView({ lat: 0, lng: 0, altitude: 2 }, 700);
    }
  };

  type ArcData = {
    startLat: number;
    startLng: number;
    endLat: number;
    endLng: number;
    color: [string, string];
    dashLength: number;
    animationSpeed: number;
  };

  const arcsData: ArcData[] = selectedCountry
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

  const arcAltitude = (arc: ArcData) => {
    const minAltitude = 0.1;
    const maxAltitude = 0.5;
    const maxDistance = 20000;

    const distance = haversineDistance(arc.startLat, arc.startLng, arc.endLat, arc.endLng);

    return minAltitude + (Math.min(distance, maxDistance) / maxDistance) * (maxAltitude - minAltitude);
  };

  if (userStatus === 'pending') {
    return (
      <article className="flex flex-col h-screen w-full overflow-hidden items-center justify-center">
        Getting things ready...
        {<BeatLoader />}
      </article>
    );
  }

  return (
    <article className="flex flex-col h-screen w-full overflow-hidden">
      <section className="absolute inset-0 z-0 flex justify-center items-center overflow-hidden">
        <Globe
          key={windowSize}
          ref={globeRef}
          globeImageUrl={globeImage}
          labelsData={destinations}
          labelText="name"
          labelSize={0.75}
          labelColor={() => 'yellow'}
          labelDotRadius={0.25}
          onLabelClick={(label) => handleLabelClick(label as GlobeCountry)}
          arcsData={arcsData}
          arcColor="color"
          arcStroke={0.7}
          arcAltitudeAutoScale={0.5}
          arcDashLength={1}
          arcDashGap={0}
          arcDashInitialGap={0}
          arcDashAnimateTime={4000}
          arcAltitude={(arc) => arcAltitude(arc as ArcData)}
          backgroundImageUrl={globeBackgroundDark}
        />
      </section>

      <aside className="container relative h-screen flex flex-col pointer-events-none">
        <section className="z-50 flex flex-col lg:flex-row justify-between items-center lg:items-start w-full h-full my-40 mx-1">
          <section className="pointer-events-auto">
            <Card className="w-fit max-w-xs">
              <CardHeader className="text-lg font-bold">See how far it is to your favorite destinations</CardHeader>
              <CardContent className="flex flex-col gap-1">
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
                  <SelectTrigger className="max-w-xs min-w-xs">
                    {selectedCountry ? selectedCountry.name : 'Select a city'}
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reset">{'Select a city'}</SelectItem>
                    <SelectItem key={'Oslo'} value={'Oslo'} disabled>
                      🏠Oslo
                    </SelectItem>
                    {destinations
                      .filter((dest) => dest.name !== 'Oslo')
                      .map((city) => (
                        <SelectItem key={city.name} value={city.name}>
                          {city.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
          </section>
          {selectedCountry && flightTime && (
            <Card className="w-fit max-w-xs mr-4 pointer-events-auto">
              <CardHeader className="text-lg font-bold">Oslo to {selectedCountry.name}</CardHeader>
              <CardContent className="flex flex-col gap-1">
                <span>Flight time from Oslo: {flightTime}</span>
                <span>Latitude: {selectedCountry.lat}</span>
                <span>Longitude: {selectedCountry.lng}</span>
                <Link to={`/project2/${selectedCountry.name}`}>
                  <Button variant="default">Read more</Button>
                </Link>
              </CardContent>
            </Card>
          )}
        </section>
      </aside>
    </article>
  );
};

export default GlobePage;
