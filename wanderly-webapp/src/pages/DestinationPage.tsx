import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { Pin, Flag, FlagOff, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCityStatus, fetchCity, selectCityByName } from '@/redux/features/city/citySlice';
import { userUpdateVisited, userUpdateWantToVisit } from '@/redux/features/auth/authSlice';
import { useSession } from '@/lib/hooks/useSession';

const DestinationPage = () => {
  const { user, isLoggedIn } = useSession();

  const { cityName } = useParams();
  const [visited, setVisited] = useState(user?.visitedCity.some((city) => city.name === cityName));
  const [wantsToVisit, setWantsToVisit] = useState(user?.wantToVisitCity.some((city) => city.name === cityName));

  const cityStatus = useAppSelector(selectCityStatus);
  const dispatch = useAppDispatch();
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
    <article className="min-h-screen flex flex-col gap-8 bg-slate-200">
      <div className="absolute inset-0 w-full h-[300px] bg-black/30" />
      <img src={city?.image} alt={cityName} className="w-full h-[300px] object-cover" />
      <div className="flex flex-col items-center max-w-screen-md mx-auto pb-1">
        <h1 className="font-bold text-3xl">{cityName}</h1>
        {isLoggedIn && (
          <div className="flex flex-row items-center">
            <Button
              className="m-2 shadow-md relative z-30 cursor-pointer hover:bg-accent2"
              onClick={handleVisitedButton}
            >
              {visited ? <FlagOff className="mr-4" /> : <Flag className="mr-2" />}
              Visited
            </Button>
            <Button
              className="m-2 shadow-md relative z-30 cursor-pointer hover:bg-accent2"
              onClick={handleWantToVisitButton}
            >
              <Heart className={cn('mr-4', wantsToVisit && 'fill-black')} />
              Want to visit
            </Button>
          </div>
        )}
      </div>
      <div className="max-w-screen-md mx-auto px-2">
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold w-max">Facts:</h2>
            <div className="flex flex-row">
              <Pin className="mr-2" />
              <p className="text-lg">
                Latitude: {city?.latitude} <br />
              </p>
            </div>
            <div className="flex flex-row">
              <Pin className="mr-2" />
              <p className="text-lg">
                Longitude: {city?.longitude} <br />
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-bold w-max">About {cityName}:</h2>
            <p className="text-lg">{city?.description}</p>
          </div>
        </section>
      </div>
    </article>
  );
};

export default DestinationPage;
