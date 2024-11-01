import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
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
  const displayVisited = countriesVisited?.map((element) => {
    return { country: element.isocode, value: ' - Visited' };
  });

  useEffect(() => {
    if (!user || !countriesVisited || !displayVisited) return;

    const total = displayVisited.length;

    const byContinent = countriesVisited.reduce(
      (acc, country) => {
        const continent = country.continent.name;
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
  }, [user, countriesVisited, displayVisited]);

  if (!user) return <>You are not logged in</>;
  return (
    <div className="min-h-screen relative text-center mx-auto ">
      <Navbar isBlack />
      <h1 className="mt-10 font-bold text-xl font-outfit">Welcome back, {user?.username}!</h1>
      <div className="justify-center text-center px-20 pt-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold"> Your Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Total Countries Visited: {stats.total}</p>
            <p className="mt-2">Percentage of Countries Visited: {stats.percentage}%</p>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col lg:flex-row align-center justify-center mt-4">
        <div className="overflow-x-auto w-full flex justify-center">
          <div className="whitespace-nowrap w-screen lg:w-auto">
            <ProfileMap countries={displayVisited} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
