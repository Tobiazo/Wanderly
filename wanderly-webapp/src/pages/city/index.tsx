import { Navigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { Pin, Flag, FlagOff, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { selectCityStatus, fetchCity, selectCityByName } from '@/redux/features/city/citySlice';
import { userUpdateVisited, userUpdateWantToVisit } from '@/redux/features/auth/authSlice';
import { useSession } from '@/hooks/useSession';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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

  const [visited, setVisited] = useState<boolean | undefined>(undefined);
  const [wantsToVisit, setWantsToVisit] = useState<boolean | undefined>(undefined);

  const cityStatus = useAppSelector(selectCityStatus);
  const commentsStatus = useAppSelector((state) => selectCityCommentsStatus(state, cityName ?? ''));
  const dispatch = useAppDispatch();
  const city = useAppSelector((state) => selectCityByName(state, cityName ?? ''));

  const comments = useAppSelector((state) => selectCommentByCity(state, cityName ?? ''));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (user && cityName) {
      if (user.visitedCity) {
        setVisited(user.visitedCity.some((city) => city.name === cityName));
      }
      if (user.wantToVisitCity) {
        setWantsToVisit(user.wantToVisitCity.some((city) => city.name === cityName));
      }
    }
  }, [user, cityName]);

  const handleWantToVisitButton = () => {
    dispatch(userUpdateWantToVisit(cityName ?? ''));
    setWantsToVisit((prev) => !prev);
  };

  const handleVisitedButton = () => {
    dispatch(userUpdateVisited(cityName ?? ''));
    setVisited((prev) => !prev);
  };

  useEffect(() => {
    if (!city && cityName) {
      dispatch(fetchCity(cityName));
    }
  }, [dispatch, cityStatus, cityName, city]);

  useEffect(() => {
    if (cityName) {
      dispatch(fetchCommentsbyCity(cityName));
    }
  }, [dispatch, commentsStatus, cityName]);

  if (cityStatus === 'failed') {
    return <Navigate to="/project2/404/404" replace />;
  }

  return (
    city && (
      <article className="min-h-screen flex flex-col gap-8">
        <section className="absolute inset-0 w-full h-[300px] bg-black/30">
          <img
            src={city?.image}
            alt={'The scenery of' + cityName}
            className="w-full relative -z-10 h-[300px] object-cover"
          />
        </section>

        <section className="flex flex-col items-center gap-2 mt-80">
          <h1 className="font-bold text-3xl">{cityName}</h1>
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

        <Separator className="w-11/12 mx-auto my-4 bg-gray-200 dark:bg-white" />

        <Card className="border-none shadow-none w-11/12 mx-auto">
          <CardHeader>
            <CardTitle>Facts</CardTitle>
            <CardDescription className="sr-only">Different fun facts about {cityName}</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-4">
              <li className="flex gap-2">
                <Pin />
                Latitude: {city?.latitude}
              </li>
              <li className="flex gap-2">
                <Pin />
                Longitude: {city?.longitude}
              </li>
              <li className="flex gap-2">
                <Pin />
                Country: {city?.country.name}
              </li>
            </ul>
          </CardContent>
        </Card>

        <Separator className="w-11/12 mx-auto my-4 bg-gray-200 dark:bg-white" />

        <Card className="border-none shadow-none w-11/12 mx-auto">
          <CardHeader>
            <CardTitle>About {cityName}</CardTitle>
            <CardDescription className="sr-only">A short description of {cityName}.</CardDescription>
          </CardHeader>
          <CardContent>{city.description}</CardContent>
        </Card>

        <Separator className="w-11/12 mx-auto my-4 bg-gray-200 dark:bg-white" />

        <section className="flex flex-col gap-4 mx-auto w-4/5 mb-4">
          {!user ? (
            <p className="text-center text-gray-500">You need to be logged in to leave a review!</p>
          ) : (
            !comments.some((c) => c.user.username === user?.username) && <CommentInput cityName={cityName ?? ''} />
          )}

          {comments.length === 0 && cityStatus === 'success' ? (
            <>
              <Separator className="w-11/12 mx-auto my-4" />
              <p className="text-center text-gray-500">No comments to show</p>
            </>
          ) : (
            comments.map((comment) => <CommentDisplay key={comment.id} comment={comment} />)
          )}
          {commentsStatus === 'pending' && Array.from({ length: 2 }).map((_, i) => <CommentDisplaySkeleton key={i} />)}
        </section>
      </article>
    )
  );
};

export default DestinationPage;
