import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { ArrowLeft, Pin, Flag, FlagOff, Heart } from 'lucide-react';
import Footer from '@/components/Footer';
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

  const navigate = useNavigate();
  const handleButtonClick = () => {
    navigate(`/project2/`);
  };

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
    <>
      <article className="min-h-screen relative bg-black/85">
        <div className="z-30 relative">
          <Button
            className="m-2 shadow-md relative z-30 bg-white/90 font-outfit cursor-pointer hover:bg-accent2"
            variant="ghost"
            onClick={handleButtonClick}
          >
            <ArrowLeft className="mr-2" />
            Back to homepage
          </Button>
        </div>
        <img src={city?.image} alt={cityName} className="absolute top-0 left-0 z-20 w-full h-[300px] object-cover" />
        <div className="mt-[250px] flex flex-col items-center max-w-screen-md mx-auto border-b border-white pb-1">
          <p className=" font-outfit font-bold text-3xl text-white ">{cityName}</p>
          {isLoggedIn && (
            <div className="flex flex-row items-center">
              <Button
                className="m-2 shadow-md relative z-30 bg-white/80 font-outfit cursor-pointer hover:bg-accent2"
                variant="ghost"
                onClick={handleVisitedButton}
              >
                {visited ? <FlagOff className="mr-4" /> : <Flag className="mr-2" />}
                Visited
              </Button>
              <Button
                className="m-2 shadow-md relative z-30 bg-white/80 font-outfit cursor-pointer hover:bg-accent2"
                variant="ghost"
                onClick={handleWantToVisitButton}
              >
                <Heart className={cn('mr-4', wantsToVisit && 'fill-black')} />
                Want to visit
              </Button>
            </div>
          )}{' '}
        </div>
        <div className="mt-5 max-w-screen-md mx-auto px-2">
          <section className="flex flex-col space-y-5 ">
            <p className="text-xl font-outfit font-bold text-white border-b border-white pb-1 w-max">Facts:</p>
            <div className="flex flex-row">
              <Pin className="mr-2 text-white" />
              <p className="text-lg font-outfit text-white">
                Latitude: {city?.latitude} <br />
              </p>
            </div>
            <div className="flex flex-row">
              <Pin className="mr-2 text-white" />
              <p className="text-lg font-outfit text-white">
                Longitude: {city?.longitude} <br />
              </p>
            </div>

            <p className="text-xl font-outfit font-bold text-white  border-b border-white pb-1 w-max">
              About {cityName}:
            </p>
            <p className="text-lg font-outfit text-white">{city?.description}</p>
          </section>
        </div>
      </article>

      <Footer className="bg-slate-200 text-black"></Footer>
    </>
  );
};

export default DestinationPage;
