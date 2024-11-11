import { useState, useEffect } from 'react';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { useSession } from '@/hooks/useSession';
import { useNavigate } from 'react-router-dom';
import { pathUrl } from '@/lib/utils';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';

const Profile = () => {
  const { user, isLoading } = useSession();
  const navigate = useNavigate();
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
    if (isLoading) return;
    if (!user) {
      navigate(pathUrl('/login'));
      return;
    }
  }, [user, isLoading, navigate]);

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
    <div className="min-h-screen text-center pt-44">
      <h1 className="font-bold text-xl">Welcome back, {user?.username}!</h1>
      <div className="text-center pt-10">
        <Card className="bg-slate-200 dark:bg-gray-900">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Your Statistics</CardTitle>
          </CardHeader>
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
                {continentData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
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
