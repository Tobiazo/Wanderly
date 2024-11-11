import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardContent } from '@/components/ui/card';
import { useSession } from '@/lib/hooks/useSession';
import { PieChart, Pie, Tooltip, Cell, Legend } from 'recharts';

const Profile = () => {
  const { user } = useSession();
  const [stats, setStats] = useState({
    total: 0,
    byContinent: {} as Record<string, number>,
    percentage: 0,
  });

  const colors = ['#0000FF', '#1E90FF', '#4169E1', '#00BFFF', '#87CEEB', '#4682B4', '#ADD8E6'];

  const countriesVisited = user?.visitedCity.map((city) => city.country);

  const continentData = Object.keys(stats.byContinent).map((continent, index) => ({
    name: continent,
    value: stats.byContinent[continent],
    fill: colors[index % colors.length],
  }));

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

  return (
    <div className="min-h-screen relative text-center mx-auto">
      <Navbar isBlack />
      <h1 className="py-10 font-bold text-2xl font-outfit">Welcome back, {user?.username}!</h1>
      
      <div className='flex flex-col lg:flex-row justify-center items-start lg:items-stretch space-y-4 lg:space-y-0 lg:space-x-4 px-4'>
        <Card className='w-full lg:w-1/2 p-4 '>
          <CardContent>
            <div className="">
              <p className="font-bold mb-2">Statistics</p>
              <p className="my-2">You have visited {stats.total} cities</p>
              <p className="my-2">Countries Visited: {stats.total}</p>
              <p className="my-2">Continents visited: </p>
              <p className="my-2">Percentage of Countries Visited: {stats.percentage}%</p>
            </div>
          </CardContent>
        </Card>

        <Card className="w-full lg:w-1/2 p-4">
          <CardContent className="">
                <p className="font-bold mb-4">Amount of countries visited in each continent</p>
                <PieChart width={400} height={200}>
                  <Pie
                    dataKey="value"
                    isAnimationActive={false}
                    data={continentData}
                    cx="50%"
                    cy="50%"
                    outerRadius={60}
                    fill="#a87026"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {continentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
          </CardContent>
        </Card>

        </div>

      <div className="flex flex-col lg:flex-row align-center justify-center mt-4">
        <div className="overflow-x-auto w-full flex justify-center">
          <div className="whitespace-nowrap w-screen lg:w-auto">
            <ProfileMap countries={countriesVisited} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
