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
import { PAGE_SIZE } from '@/components/gridViewComponents/cityGrid';
import BeatLoader from 'react-spinners/BeatLoader';
import { Drawer, DrawerContent, DrawerOverlay } from '@/components/ui/drawer';
import { Link } from 'react-router-dom';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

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
  const [distance, setDistance] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1024);
  const [windowSize, setWindowSize] = useState<number>(window.innerWidth);
  const [showWantToVisit, setShowWantToVisit] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { user, isLoggedIn, userStatus } = useSession();
  const dispatch = useAppDispatch();
  const allCities = useAppSelector(selectAllCities);

  //Set destinations based on radio button if logged in, or show as many as page_size otherwise.
  const destinations = useMemo(() => {
    const userDestinations =
      isLoggedIn && user?.wantToVisitCity && showWantToVisit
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
  }, [isLoggedIn, user, allCities, showWantToVisit]);

  //Only dispatch if the state does not have enough cities already.
  useEffect(() => {
    if (allCities?.length < PAGE_SIZE) {
      dispatch(fetchAllCities());
    }
  }, [dispatch, isLoggedIn, allCities]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  //Update window size due to canvas having to dirty resize
  const handleResize = useDebouncedCallback(() => {
    setWindowSize(window.innerWidth);
    setIsMobile(window.innerWidth < 1024);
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

  //Handle clicks on the globe the same as an update to the select menu.
  const handleLabelClick = (label: GlobeCountry) => {
    if (!label) return;

    if (globeRef.current) {
      globeRef.current.controls().autoRotate = false;
      globeRef.current.pointOfView({ lat: label.lat, lng: label.lng, altitude: 2 }, 700);
    }

    setSelectedCountry(label);

    const distance = haversineDistance(59.9139, 10.7522, label.lat, label.lng);
    setDistance(distance);
    const flightTimeEstimate = distance / 900;
    const hours = Math.floor(flightTimeEstimate);
    const minutes = Math.round((flightTimeEstimate - hours) * 60);
    setFlightTime(`${hours}h ${minutes}m`);
  };

  const resetSelection = () => {
    setSelectedCountry(null);
    setFlightTime(null);
    setDistance(null);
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

  //Avoid arcs clipping through the globe.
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

      {/*We want to show different overlays to avoid covering the globe on mobile due to small viewport*/}
      {isMobile ? (
        <>
          <div className="w-full flex flex-col absolute z-50  bottom-4">
            {selectedCountry && flightTime && (
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary" className=" w-4/5 mx-auto">
                    Read More
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-4/5 rounded-lg p-4">
                  <DialogHeader>
                    <DialogTitle className="text-lg font-bold w-full">Oslo to {selectedCountry.name}</DialogTitle>
                    <DialogDescription className="flex flex-col gap-1 w-full">
                      <span>Flight time from Oslo: {flightTime}</span>
                      <span>Distance from Oslo: {distance?.toFixed(0)}km</span>
                      <span>Latitude: {selectedCountry.lat}</span>
                      <span>Longitude: {selectedCountry.lng}</span>
                      <Link to={`/project2/${selectedCountry.name}`}>
                        <Button variant="default" className="mt-4">
                          Explore {selectedCountry.name}
                        </Button>
                      </Link>
                    </DialogDescription>
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            )}
            <Button onClick={() => setIsDrawerOpen(true)} className="mx-auto mt-2 w-4/5">
              Select Destination
            </Button>
          </div>

          <Drawer open={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
            <DrawerOverlay />
            <DrawerContent>
              <section className="p-4 flex flex-col items-center justify-center">
                <Card className="w-full">
                  <CardHeader className="text-lg font-bold">See how far it is to your next destination!</CardHeader>
                  <CardContent className="flex flex-col gap-1">
                    <Select
                      onValueChange={(value) => {
                        if (value === 'reset') {
                          resetSelection();
                        } else {
                          const selectedCity = destinations.find((city) => city.name === value);
                          handleLabelClick(selectedCity as GlobeCountry);
                        }
                        setIsDrawerOpen(false);
                      }}
                    >
                      <SelectTrigger>{selectedCountry ? selectedCountry.name : 'Select a city'}</SelectTrigger>
                      <SelectContent>
                        <SelectItem value="reset">{'Select a city'}</SelectItem>
                        <SelectItem key={'Oslo'} value={'Oslo'} disabled>
                          🏠Oslo
                        </SelectItem>
                        {destinations
                          .filter((dest) => dest.name !== 'Oslo')
                          .map((city) => (
                            <SelectItem key={city.name} value={city.name} aria-label={city.name}>
                              {city.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                    {isLoggedIn && (
                      <section className="flex flex-row mt-2">
                        <RadioGroup
                          value={showWantToVisit ? 'wantToVisit' : 'allCities'}
                          onValueChange={(value) => {
                            setShowWantToVisit(value === 'wantToVisit');
                            setSelectedCountry(null);
                          }}
                          className="flex gap-4 items-center"
                        >
                          <div className="flex items-center gap-2">
                            <RadioGroupItem
                              id="allCities"
                              value="allCities"
                              className="text-sm"
                              aria-label="Show All Cities"
                            />
                            <label htmlFor="allCities">All Cities</label>
                          </div>
                          <div className="flex items-center gap-2">
                            <RadioGroupItem
                              id="wantToVisit"
                              value="wantToVisit"
                              className="text-sm"
                              aria-label="Show Want To Visit"
                            />
                            <label htmlFor="wantToVisit">Want To Visit</label>
                          </div>
                        </RadioGroup>
                      </section>
                    )}
                  </CardContent>
                </Card>
              </section>
            </DrawerContent>
          </Drawer>
        </>
      ) : (
        <aside className="container relative h-screen flex flex-col pointer-events-none">
          <section className="z-50 flex flex-row justify-between items-start w-full h-full my-40 mx-1">
            <section className="pointer-events-auto">
              <Card className="w-fit max-w-xs">
                <CardHeader className="text-lg font-bold">See how far it is to your next destination!</CardHeader>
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
                    <SelectTrigger>{selectedCountry ? selectedCountry.name : 'Select a city'}</SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reset">{'Select a city'}</SelectItem>
                      <SelectItem key={'Oslo'} value={'Oslo'} disabled>
                        🏠Oslo
                      </SelectItem>
                      {destinations
                        .filter((dest) => dest.name !== 'Oslo')
                        .map((city) => (
                          <SelectItem key={city.name} value={city.name} aria-label={city.name}>
                            {city.name}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                  {isLoggedIn && (
                    <section className="flex flex-row mt-2">
                      <RadioGroup
                        value={showWantToVisit ? 'wantToVisit' : 'allCities'}
                        onValueChange={(value) => {
                          setShowWantToVisit(value === 'wantToVisit');
                          setSelectedCountry(null);
                        }}
                        className="flex gap-4 items-center"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem
                            id="allCities"
                            value="allCities"
                            className="text-sm"
                            aria-label="Show All Cities"
                          />
                          <label htmlFor="allCities">All Cities</label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem
                            id="wantToVisit"
                            value="wantToVisit"
                            className="text-sm"
                            aria-label="Show Want To Visit"
                          />
                          <label htmlFor="wantToVisit">Want To Visit</label>
                        </div>
                      </RadioGroup>
                    </section>
                  )}
                </CardContent>
              </Card>
            </section>
            {selectedCountry && flightTime && (
              <Card className="w-fit max-w-xs mr-4 pointer-events-auto">
                <CardHeader className="text-lg font-bold">Oslo to {selectedCountry.name}</CardHeader>
                <CardContent className="flex flex-col gap-1">
                  <span>Flight time from Oslo: {flightTime}</span>
                  <span>Distance from Oslo: {distance?.toFixed(0)}km</span>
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
      )}
    </article>
  );
};

export default GlobePage;
