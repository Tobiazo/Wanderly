import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchCities, filterCities, selectAllCities, selectCityStatus } from '@/redux/features/city/citySlice';
import { City } from '@/types/city';

const CityGrid = () => {
  const [toggleView, setToggleView] = useState(true);
  const [populationRange, setPopulationRange] = useState([0, 50000000]);
  const [continentFilter, setContinentFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const cities = useAppSelector(selectAllCities) as City[];
  const cityStatus = useAppSelector(selectCityStatus);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (cityStatus === 'idle') {
      dispatch(fetchCities());
    }
  }, [dispatch, cityStatus]);

  const applyFilter = () => {
    dispatch(
      filterCities({
        continent: continentFilter === 'none' ? '' : continentFilter,
        minInhabitants: populationRange[0],
        maxInhabitants: populationRange[1],
        sortOrder,
        searchTerm,
      }),
    );
  };

  return (
    <div className="flex flex-col w-full items-center">
      <div className="flex flex-col my-4 w-full items-center">
        <CityGridHeader
          setSortOrder={setSortOrder}
          sortOrder={sortOrder}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          toggleView={toggleView}
          setToggleView={setToggleView}
          setSearchTerm={setSearchTerm}
          applyFilter={applyFilter}
        />
      </div>

      {toggleView ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {cities.map((city) => (
            <CityCard city={city} key={city.name} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col w-3/5">
          {cities.map((city) => (
            <CityListItem city={city} key={city.name} />
          ))}
        </div>
      )}
    </div>
  );
};

export { CityGrid };
