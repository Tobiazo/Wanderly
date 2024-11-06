import { useState, useEffect } from 'react';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useSession } from '@/lib/hooks/useSession';

const Profile = () => {
  const { user } = useSession();
  const [stats, setStats] = useState({
    total: 0,
    byContinent: {} as Record<string, number>,
    percentage: 0,
  });

  const countriesVisited = user?.visitedCity.map((city) => city.country);

  useEffect(() => {
    if (!user || !countriesVisited) return;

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

    setStats({
      total,
      byContinent,
      percentage: parseFloat(percentage),
    });
  }, [user, countriesVisited]);

  // if (!user) return <>You are not logged in</>;
  return (
    <div className="min-h-screen text-center mx-auto pt-32 bg-slate-200 dark:bg-black">
      <h1 className="font-bold text-xl">Welcome back, {user?.username}!</h1>
      <div className="text-center px-20 pt-10">
        <Card className="dark:bg-gray-900">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Your Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Total Countries Visited: {stats.total}</p>
            <p className="mt-2">Percentage of Countries Visited: {stats.percentage}%</p>
          </CardContent>
        </Card>
      </div>
      <div className="w-full mt-4 container mx-auto">
        <ProfileMap countries={countriesVisited} />
      </div>
    </div>
  );
};

export default Profile;
