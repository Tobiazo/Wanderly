import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { useState, useEffect, useCallback, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchCities,
  filterCities,
  selectAllCities,
  selectCityStatus,
  selectMoreCityPages,
} from '@/redux/features/city/citySlice';
import BeatLoader from 'react-spinners/BeatLoader';

const PAGE_SIZE = 8;

const CityGrid = () => {
  const [populationRange, setPopulationRange] = useState([0, 50000000]);
  const [continentFilter, setContinentFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [, setCurrentPage] = useState(0);
  const [toggleView, setToggleView] = useState(true);

  const morePages = useAppSelector(selectMoreCityPages);
  const cities = useAppSelector(selectAllCities);
  const cityStatus = useAppSelector(selectCityStatus);
  const dispatch = useAppDispatch();

  const loadingRef = useRef(false);

  const loading = cityStatus === 'pending';

  const loadCities = useCallback(
    async (page: number) => {
      if (loadingRef.current) return;
      loadingRef.current = true;

      await dispatch(
        fetchCities({
          pageSize: PAGE_SIZE,
          currentPage: page,
          continent: continentFilter === 'none' ? '' : continentFilter,
          minInhabitants: populationRange[0],
          maxInhabitants: populationRange[1],
          sortOrder,
          searchTerm: '',
        }),
      );

      loadingRef.current = false;
    },
    [dispatch, continentFilter, populationRange, sortOrder],
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const currentHeight = document.documentElement.scrollTop + window.innerHeight;

      if (currentHeight >= scrollHeight - 10 && morePages && !loadingRef.current) {
        setCurrentPage((prev) => {
          const nextPage = prev + 1;
          loadCities(nextPage);
          return nextPage;
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [morePages, loadCities]);

  const applyFilter = useCallback(() => {
    setCurrentPage(1);
    dispatch(
      filterCities({
        pageSize: PAGE_SIZE,
        currentPage: 1,
        continent: continentFilter === 'none' ? '' : continentFilter,
        minInhabitants: populationRange[0],
        maxInhabitants: populationRange[1],
        sortOrder,
        searchTerm,
      }),
    );
  }, [continentFilter, dispatch, populationRange, searchTerm, sortOrder]);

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
        <div className="flex flex-col w-4/5">
          {cities.map((city) => (
            <CityListItem city={city} key={city.name} />
          ))}
        </div>
      )}
      {cities.length === 0 && !loading && (
        <div className="text-2xl mt-8">No cities found for the search "{searchTerm}"</div>
      )}
      {loading && (
        <div className="my-4">
          <BeatLoader color="#000000" />
        </div>
      )}
      {!loading && cities.length > 0 && <div className="text-2xl mt-8">No more cities to show</div>}
    </div>
  );
};

export { CityGrid };
