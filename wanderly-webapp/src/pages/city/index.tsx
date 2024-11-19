import { Navigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { Pin, Flag, FlagOff, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCityStatus, fetchCity, selectCityByName } from '@/redux/features/city/citySlice';
import { userUpdateVisited, userUpdateWantToVisit } from '@/redux/features/auth/authSlice';
import { useSession } from '@/hooks/useSession';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CommentInput } from '@/components/comments/commentField';
import { CommentDisplay } from '@/components/comments/comment';
import {
  fetchCommentsbyCity,
  selectCommentByCity,
  selectCityCommentsStatus,
} from '@/redux/features/comment/commentSlice';
import CommentDisplaySkeleton from '@/components/comments/skeleton/commentSkeleton';

const DestinationPage = () => {
  const { user, isLoggedIn } = useSession();
  const { cityName } = useParams();

  const [visited, setVisited] = useState<boolean | undefined>(user?.visitedCity.some((city) => city.name === cityName));
  const [wantsToVisit, setWantsToVisit] = useState<boolean | undefined>(
    user?.wantToVisitCity.some((city) => city.name === cityName),
  );

  const cityStatus = useAppSelector(selectCityStatus);
  const commentsStatus = useAppSelector((state) => selectCityCommentsStatus(state, cityName ?? ''));
  const dispatch = useAppDispatch();
  const city = useAppSelector((state) => selectCityByName(state, cityName ?? ''));

  const comments = useAppSelector((state) => selectCommentByCity(state, cityName ?? ''));

  const handleWantToVisitButton = () => {
    dispatch(userUpdateWantToVisit(cityName ?? ''));
    setWantsToVisit((prev) => !prev);
  };

  const handleVisitedButton = () => {
    dispatch(userUpdateVisited(cityName ?? ''));
    setVisited((prev) => !prev);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (cityName) {
      dispatch(fetchCity(cityName));
    }
  }, [dispatch, cityStatus, cityName]);

  useEffect(() => {
    if (cityName) {
      dispatch(fetchCommentsbyCity(cityName));
    }
  }, [dispatch, commentsStatus, cityName]);

  if (!city && cityStatus === 'failed') {
    return <Navigate to="/project2/404/404" replace />;
  }

  return (
    <article className="min-h-screen flex flex-col gap-8">
      <section className="absolute inset-0 w-full h-[300px] bg-black/30">
        <img
          src={city?.image}
          alt={'The scenery of' + cityName}
          className="w-full relative -z-10 h-[300px] object-cover"
        />
      </section>

      <Card className="mt-80 border-none shadow-none">
        <section className="flex flex-col items-center gap-2 my-4">
          <CardTitle className="font-bold text-3xl">{cityName}</CardTitle>
          {isLoggedIn && (
            <section className="flex gap-2">
              <Button className="w-40" onClick={handleVisitedButton}>
                {visited ? <FlagOff className="mr-4" /> : <Flag className="mr-2" />}
                Visited
              </Button>
              <Button className="w-40" onClick={handleWantToVisitButton}>
                <Heart className={cn('mr-4', wantsToVisit && 'fill-white dark:fill-black')} />
                Want to visit
              </Button>
            </section>
          )}
        </section>

        <Separator className="w-11/12 mx-auto my-4 border-t border-gray-200 dark:border-t-2 dark:border-white" />

        <CardHeader className="text-xl font-bold w-max lg:mx-12">Facts:</CardHeader>
        <CardContent className="text-lg space-y-2 lg:mx-12">
          <span className="flex gap-2">
            <Pin />
            Latitude: {city?.latitude} <br />
          </span>
          <span className="flex gap-2">
            <Pin />
            Longitude: {city?.longitude} <br />
          </span>
          <span className="flex gap-2">
            <Pin />
            Country: {city?.country.name} <br />
          </span>
        </CardContent>

        <Separator className="w-11/12 mx-auto my-4 border-t border-gray-200 dark:border-t-2 dark:border-white" />

        <CardHeader className="text-xl font-bold lg:mx-12">About {cityName}:</CardHeader>
        <CardContent className="text-lg lg:mx-12">{city?.description}</CardContent>
        <Separator className="w-11/12 mx-auto my-4 border-t border-gray-200 dark:border-t-2 dark:border-white" />
      </Card>
      <section className="space-y-6 flex flex-col justify-center items-center w-full mt-8 mb-16">
        {isLoggedIn && !comments.some((c) => c.user.username === user?.username) && (
          <CommentInput cityName={cityName ?? ''} />
        )}
        {!user && <p className="text-center text-gray-500">You need to be logged in to leave a review!</p>}

        <section className="space-y-4 flex flex-col w-4/5 lg:w-1/2 justify-center">
          {comments.map((comment) => (
            <CommentDisplay key={comment.id} comment={comment} />
          ))}
          {commentsStatus === 'pending' && Array.from({ length: 4 }).map((_, i) => <CommentDisplaySkeleton key={i} />)}
          {comments.length === 0 && cityStatus === 'success' && (
            <>
              <Separator className="w-11/12 mx-auto my-4" />
              <p className="text-center text-gray-500">No comments to show</p>
            </>
          )}
        </section>
      </section>
    </article>
  );
};

export default DestinationPage;
