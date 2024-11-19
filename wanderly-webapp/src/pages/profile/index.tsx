import { useState, useEffect, useMemo } from 'react';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { useSession } from '@/hooks/useSession';
import { useNavigate } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import { ContinentChart } from './continentChart';
import { useTheme } from '@/components/themeProvider';
import { CityCard } from '@/components/gridViewComponents/CityCard';
import CityCardSkeleton from '@/components/gridViewComponents/skeleton/CityCardSkeleton';

const LIGHT_COLORS = ['#FF1493', '#FF69B4', '#FF4500', '#FF6347', '#FFA07A', '#FF8C00', '#FFD700'];
const DARK_COLORS = ['#00008B', '#003366', '#2F4F4F', '#006400', '#228B22', '#4B0082', '#191970'];

const Profile = () => {
  const { user, userStatus } = useSession();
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
    <article className="min-h-screen text-center pt-44 pb-10">
      <h1 className="font-bold text-xl">Welcome back, {user?.username}!</h1>
      <article className="text-center pt-10 flex flex-col md:flex-row gap-4">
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
          <CardTitle>Want to visit:</CardTitle>
          <CardDescription>
            {user?.wantToVisitCity && user.wantToVisitCity.length > 0
              ? 'These are all the countries you want to visit'
              : 'You have not added any cities to wishlist yet!'}
          </CardDescription>
        </CardHeader>
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {user?.wantToVisitCity.map((city) => city.country && <CityCard city={city} key={city.name} />)}
          {!user && Array.from({ length: 3 }).map((_, i) => <CityCardSkeleton key={i} />)}
        </section>
      </Card>

      <Card className="bg-slate-200 dark:bg-gray-900 my-4 p-4">
        <CardHeader>
          <CardTitle>Visited countries:</CardTitle>
          <CardDescription>
            {user?.visitedCity && user.visitedCity.length > 0
              ? 'These are all the countries you want to visit'
              : 'You have not visited any cities yet!'}
          </CardDescription>
        </CardHeader>
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {user?.visitedCity.map((city) => city.country && <CityCard city={city} key={city.name} />)}
          {!user && Array.from({ length: 3 }).map((_, i) => <CityCardSkeleton key={i} />)}
        </section>
      </Card>
    </article>
  );
};

export default Profile;
