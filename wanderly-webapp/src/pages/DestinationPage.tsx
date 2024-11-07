import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { Pin, Flag, FlagOff, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCityStatus, fetchCity, selectCityByName } from '@/redux/features/city/citySlice';
import { userUpdateVisited, userUpdateWantToVisit } from '@/redux/features/auth/authSlice';
import { useSession } from '@/lib/hooks/useSession';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const DestinationPage = () => {
  const { user, isLoggedIn } = useSession();

  const { cityName } = useParams();
  const [visited, setVisited] = useState(user?.visitedCity.some((city) => city.name === cityName));
  const [wantsToVisit, setWantsToVisit] = useState(user?.wantToVisitCity.some((city) => city.name === cityName));

  const dispatch = useAppDispatch();
  const cityStatus = useAppSelector(selectCityStatus);
  const city = useAppSelector((state) => selectCityByName(state, cityName ?? ''));

  const handleWantToVisitButton = () => {
    dispatch(userUpdateWantToVisit(cityName ?? ''));
    setWantsToVisit((prev) => !prev);
  };

  const handleVisitedButton = () => {
    dispatch(userUpdateVisited(cityName ?? ''));
    setVisited((prev) => !prev);
  };

  useEffect(() => {
    if (cityStatus === 'idle') {
      if (cityName) {
        dispatch(fetchCity(cityName));
      }
    }
  }, [dispatch, cityStatus, cityName]);

  return (
    <article className="min-h-screen flex flex-col gap-8">
      <div className="absolute inset-0 w-full h-[300px] bg-black/30">
        <img src={city?.image} alt={cityName} className="w-full relative -z-10 h-[300px] object-cover" />
      </div>

      <Card className="mt-80 border-none shadow-none">
        <div className="flex flex-col items-center gap-2 my-4">
          <CardTitle className="font-bold text-3xl">{cityName}</CardTitle>
          {isLoggedIn && (
            <div className="flex gap-2">
              <Button className="w-40" onClick={handleVisitedButton}>
                {visited ? <FlagOff className="mr-4" /> : <Flag className="mr-2" />}
                Visited
              </Button>
              <Button className="w-40" onClick={handleWantToVisitButton}>
                <Heart className={cn('mr-4', wantsToVisit && 'fill-black')} />
                Want to visit
              </Button>
            </div>
          )}
        </div>

        <Separator className="w-11/12 mx-auto my-4" />

        <CardHeader className="text-xl font-bold w-max">Facts:</CardHeader>
        <CardContent className="text-lg space-y-2">
          <span className="flex gap-2">
            <Pin />
            Latitude: {city?.latitude} <br />
          </span>
          <span className="flex gap-2">
            <Pin />
            Longitude: {city?.longitude} <br />
          </span>
        </CardContent>

        <Separator className="w-11/12 mx-auto my-4" />

        <CardHeader className="text-xl font-bold">About {cityName}:</CardHeader>
        <CardContent className="text-lg">{city?.description}</CardContent>
      </Card>
    </article>
  );
};

export default DestinationPage;
