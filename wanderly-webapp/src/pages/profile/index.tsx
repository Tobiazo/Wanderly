import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import ProfileMap from '@/components/profileMap/ProfileMap';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'; // Adjust the import as per your actual path

interface Country {
  isocode: string;
  name: string;
  continent: string;
}

const Profile: React.FC = () => {
  const countriesVisited: Country[] = [
    { isocode: 'cn', name: 'China', continent: 'Asia' },
    { isocode: 'no', name: 'Norway', continent: 'Europe' },
  ];

  // State to track the calculated stats
  const [stats, setStats] = useState({
    total: 0,
    byContinent: {} as Record<string, number>,
    percentage: 0,
  });

  useEffect(() => {
    // Calculate the total number of countries visited
    const total = countriesVisited.length;

    // Calculate number of countries visited per continent
    const byContinent = countriesVisited.reduce((acc: Record<string, number>, country: Country) => {
      acc[country.continent] = acc[country.continent] ? acc[country.continent] + 1 : 1;
      return acc;
    }, {});

    // Assuming the user can visit 195 countries in total
    const totalCountriesInWorld = 195;
    const percentage = ((total / totalCountriesInWorld) * 100).toFixed(2);

    // Update stats
    setStats({
      total,
      byContinent,
      percentage: parseFloat(percentage),
    });
  }, [countriesVisited]);

  return (
    <div className="flex flex-col items-center justify-center w-full text-center">
      <div className="w-full">
        <Navbar isBlack />
      </div>
      <h1>Welcome back, User</h1>

      <section className="flex flex-col lg:flex-row align-center justify-center w-full mt-4">
        {/* Profile Map */}
        <div className="w-full lg:w-3/4 p-4">
          <ProfileMap countries={countriesVisited} />
        </div>

        {/* Stats Card */}
        <div className="w-full lg:w-1/4 p-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-bold">Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Total Visited: {stats.total}</p>
              <div className="mt-2">
                <p>Visited by Continent:</p>
                <ul>
                  {Object.entries(stats.byContinent).map(([continent, count]) => (
                    <li key={continent}>
                      {continent}: {count}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-2">Percentage Visited: {stats.percentage}%</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Profile;
