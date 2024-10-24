import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchCities, selectAllCities, selectCityStatus } from '@/redux/features/city/citySlice';

export const CityGrid = () => {
  const [toggleView, setToggleView] = useState(true);
  const dispatch = useAppDispatch();
  const cities = useAppSelector(selectAllCities);
  const status = useAppSelector(selectCityStatus);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(
        fetchCities({
          continent: '',
          searchTerm: '',
          sortOrder: 'asc',
          minInhabitants: 0,
          maxInhabitants: 50000000,
        }),
      );
    }
  }, [dispatch, status]);

  return (
    <div className="flex flex-col w-full items-center">
      <div className="flex flex-col my-4 w-full items-center">
        <CityGridHeader setToggleView={setToggleView} />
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
      {cities.length === 0 && <div className="text-2xl mt-8">No cities found</div>}
    </div>
  );
};
