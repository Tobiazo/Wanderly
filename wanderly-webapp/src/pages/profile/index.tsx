import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'; // Adjust the import as per your actual path
import { selectCurrentUser } from '@/redux/features/auth/authSlice';
import { useAppSelector } from '@/redux/hooks';

interface Country {
  isocode: string;
  name: string;
  continent: string;
}

export interface DisplayCountry {
  country: string;
  value: number;
}

const Profile: React.FC = () => {
  const [stats, setStats] = useState({
    total: 0,
    byContinent: {} as Record<string, number>,
    percentage: 0,
  });

  const user = useAppSelector(selectCurrentUser);

  const visitedCities = user?.visitedCity;
  const countriesVisited = user?.visitedCity.map((city) => city.country);
  console.log(visitedCities);

  const displayVisited: DisplayCountry[] = countriesVisited?.map((element) => {
    return { country: element.isocode, value: ' - Visited' };
  });

  console.log(displayVisited);

  useEffect(() => {
    if (!user) return;
    if (!visitedCities) return;

    const total = displayVisited.length;

    const byContinent = countriesVisited?.reduce((acc: Record<string, number>, country: Country) => {
      acc[country.continent] = acc[country.continent] ? acc[country.continent] + 1 : 1;
      return acc;
    }, {});

    const totalCountriesInWorld = 195;
    const percentage = ((total / totalCountriesInWorld) * 100).toFixed(2);

    setStats({
      total,
      byContinent,
      percentage: parseFloat(percentage),
    });
  }, [user]);

  return (
    <div className="min-h-screen relative text-center mx-auto ">
      <Navbar isBlack />

      <h1 className="mt-10 font-bold text-xl font-outfit">Welcome back, {user?.username}!</h1>

      {/* Stats Card */}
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
      {/* Profile Map */}
      <div className="flex flex-col lg:flex-row align-center justify-center mt-4">
        <div className="overflow-x-auto w-full flex justify-center">
          {' '}
          {/* Allow horizontal scrolling */}
          <div className="whitespace-nowrap w-screen lg:w-auto">
            {' '}
            {/* Prevent wrapping */}
            {<ProfileMap countries={displayVisited} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
