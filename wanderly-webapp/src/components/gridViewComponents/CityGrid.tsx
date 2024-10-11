import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { getCities } from '../../dataAccess/getCities';
import { useState, useEffect } from 'react';
import { City } from '@/types/city';

const CityGrid = () => {
  const [toggleView, setToggleView] = useState(true);
  const [cities, setCities] = useState<City[]>([]); // Store cities data
  const [populationRange, setPopulationRange] = useState([0, 50000000]); // Store population range
  const [continentFilter, setContinentFilter] = useState('none'); // Store continent filter
  const [query, setQuery] = useState(`{
          cities{
            name
            latitude
            longitude
            inhabitants
            description
            image
            country{name}
            continent{name}}
        }`);

  // Fetch cities on component mount
  useEffect(() => {
    getCities(query).then((fetchedCities) => {
      setCities(fetchedCities); // Set the cities state with the fetched data
    });
  }, [query]); // Empty dependency array to run only on mount

  const handleSort = (value: string) => {
    //TODO: Replace with backend API call
    if (value === 'asc') {
      // Sort cities alphabetically in ascending order
    } else if (value === 'desc') {
      // Sort cities alphabetically in descending order
    }
  };

  const applyFilter = () => {
    if (continentFilter === 'none') {
      const query = `{cities (minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
            name
            latitude
            longitude
            inhabitants
            description
            image
            country{name}
            continent{name}}
        }`;
      setQuery(query);
    } else {
      const query = `{cities(continentId: "${continentFilter}", minInhabitants: ${populationRange[0]}, maxInhabitants: ${populationRange[1]}){
            name
            latitude
            longitude
            inhabitants
            description
            image
            country{name}
            continent{name}}
        }`;
      setQuery(query);
    }
  };

  return (
    <div className="flex flex-col w-full items-center">
      <div className="flex flex-col my-4 w-full items-center">
        <CityGridHeader
          handleSort={handleSort}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          toggleView={toggleView}
          setToggleView={setToggleView}
          applyFilter={applyFilter}
        />
      </div>

      {toggleView ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {cities.map((element) => (
            <CityCard
              key={element.name}
              cityName={element.name}
              countryName={element.country.name}
              cityImage={element.image}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col w-3/5">
          {cities.map((element) => (
            <CityListItem city={element} key={element.name} />
          ))}
        </div>
      )}
    </div>
  );
};

export { CityGrid };
