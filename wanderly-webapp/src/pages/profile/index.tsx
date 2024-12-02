import { useState, useEffect, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { CityCard } from '@/components/gridViewComponents/cityCard';
import { ContinentChart } from './continentChart';
import { Button } from '@/components/ui/button.tsx';
import { useSession } from '@/hooks/useSession';
import { Link, useNavigate } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import ProfileMap from './ProfileMap';
import { useTheme } from '@/components/themeProvider';
import { useAppDispatch } from '@/redux/hooks';
import { userLoggedOut } from '@/redux/features/auth/authSlice';
import { useMediaQuery } from '@/hooks/useMediaQuery';

const LIGHT_COLORS = ['#FF1493', '#FF69B4', '#FF4500', '#FF6347', '#FFA07A', '#FF8C00', '#FFD700'];
const DARK_COLORS = ['#00008B', '#003366', '#2F4F4F', '#006400', '#228B22', '#4B0082', '#191970'];

const Profile = () => {
  const { user, userStatus } = useSession();
  const dispatch = useAppDispatch();
  const isMobile = useMediaQuery();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    byContinent: {} as Record<string, number>,
    percentage: 0,
  });

  const colors = theme === 'dark' ? LIGHT_COLORS : DARK_COLORS;

  const countriesVisited = useMemo(() => user?.visitedCity?.map((city) => city.country) || [], [user?.visitedCity]);

  const continentData = useMemo(
    () =>
      Object.keys(stats.byContinent).map((continent, idx) => ({
        continent,
        visited: stats.byContinent[continent],
        fill: colors[idx % colors.length],
      })),
    [stats.byContinent, colors],
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (userStatus === 'pending') return;
    if (!user && userStatus === 'failed') {
      navigate(pathUrl('/login'));
      return;
    }
  }, [user, userStatus, navigate]);

  useEffect(() => {
    if (!user || !countriesVisited.length) return;

    const total = countriesVisited.length;

    const byContinent = countriesVisited.reduce(
      (acc, country) => {
        const continent = country.continentId;
        acc[continent] = (acc[continent] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const totalCountriesInWorld = 195;
    const percentage = ((total / totalCountriesInWorld) * 100).toFixed(2);

    setStats((prevStats) => {
      const newStats = {
        total,
        byContinent,
        percentage: parseFloat(percentage),
      };

      if (
        prevStats.total !== newStats.total ||
        JSON.stringify(prevStats.byContinent) !== JSON.stringify(newStats.byContinent) ||
        prevStats.percentage !== newStats.percentage
      ) {
        return newStats;
      }

      return prevStats;
    });
  }, [user, countriesVisited]);

  return (
    <article className="min-h-screen text-center pt-24 md:pt-40 pb-10">
      <section className="md:flex md:flex-row md:justify-between mx-4">
        <h1 className="md:text-3xl text-2xl ">
          Welcome back, <span className="font-semibold">{user?.username}</span>!
        </h1>
        {!isMobile && (
          <Button
            asChild
            className="w-40"
            variant="destructive"
            onClick={async () => {
              dispatch(userLoggedOut());
            }}
          >
            <Link to={pathUrl('/')}>Logout</Link>
          </Button>
        )}
      </section>
      <article className="text-center pt-4 md:pt-10 flex flex-col md:flex-row gap-4">
        <Card className="bg-slate-200 dark:bg-gray-900 flex-1">
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
            <CardDescription>Your personal stats</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="my-2">You have visited {stats.total} cities.</p>
            <p className="my-2">Countries Visited: {stats.total}.</p>
            <p className="my-2">Continents visited: {continentData.length}.</p>
            <p className="my-2">Percentage of Countries Visited: {stats.percentage}%.</p>
          </CardContent>
        </Card>

        <ContinentChart className="bg-slate-200 dark:bg-gray-900 flex-1" chartData={continentData} />
      </article>
      <ProfileMap countries={countriesVisited} />
      <Card className="bg-slate-200 dark:bg-gray-900 mt-4 p-4">
        <CardHeader>
          <CardTitle>Want to visit</CardTitle>
          <CardDescription>
            {user?.wantToVisitCity && user.wantToVisitCity.length > 0
              ? 'These are all the cities you want to visit.'
              : 'You have not added any cities to your wishlist yet!'}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {user?.wantToVisitCity.map((city) => city.country && <CityCard city={city} key={city.name} />)}
        </CardContent>
      </Card>

      <Card className="bg-slate-200 dark:bg-gray-900 my-4 p-4">
        <CardHeader>
          <CardTitle>Visited cities</CardTitle>
          <CardDescription>
            {user?.visitedCity && user.visitedCity.length > 0
              ? 'These are all the cities you want to visit.'
              : 'You have not visited any cities yet!'}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {user?.visitedCity.map((city) => city.country && <CityCard city={city} key={city.name} />)}
        </CardContent>
      </Card>
    </article>
  );
};

export default Profile;
