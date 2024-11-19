import { CityCard } from './cityCard';
import { CityListItem } from './cityListItem';
import { CityGridHeader } from './cityGridHeader';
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
import { getNumberOfCities } from '@/dataAccess/cities';
import CityCardSkeleton from './skeleton/cityCardSkeleton';
import CityListItemSkeleton from './skeleton/cityListItemSkeleton';
import { useDebouncedCallback } from 'use-debounce';
const PAGE_SIZE = 12;

const CityGrid = () => {
  const [continentFilter, setContinentFilter] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc' | 'population-asc' | 'population-desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [, setCurrentPage] = useState(0);
  const [toggleView, setToggleView] = useState(true);
  const [cityAmount, setCityAmount] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(false);

  const morePages = useAppSelector(selectMoreCityPages);
  const cities = useAppSelector(selectAllCities);
  const cityStatus = useAppSelector(selectCityStatus);
  const dispatch = useAppDispatch();

  const loadingRef = useRef(false);

  const loading = cityStatus === 'pending';

  const fetchCityAmount = useCallback(async () => {
    try {
      const cityAmount = await getNumberOfCities(continentFilter, searchTerm);
      setCityAmount(cityAmount);
    } catch (error) {
      console.error('Error fetching city amount:', error);
    }
  }, [continentFilter, searchTerm]);

  const loadCities = useCallback(
    async (page: number) => {
      if (loadingRef.current) return;
      loadingRef.current = true;

      await dispatch(
        fetchCities({
          pageSize: PAGE_SIZE,
          currentPage: page,
          continent: continentFilter === 'none' ? '' : continentFilter,
          sortOrder,
          searchTerm: '',
        }),
      );

      loadingRef.current = false;
    },
    [dispatch, continentFilter, sortOrder],
  );

  //Only show skeletons if the page has been loading for 250 ms, to avoid flickering when searching or filtering (with a good connection).
  const debouncedSetShowSkeleton = useDebouncedCallback((isLoading) => {
    if (isLoading) {
      setShowSkeleton(true);
    } else {
      setShowSkeleton(false);
    }
  }, 150);
  useEffect(() => {
    debouncedSetShowSkeleton(loading);

    return () => {
      debouncedSetShowSkeleton.cancel();
    };
  }, [loading, debouncedSetShowSkeleton]);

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
    fetchCityAmount();
    dispatch(
      filterCities({
        pageSize: PAGE_SIZE,
        currentPage: 1,
        continent: continentFilter === 'none' ? '' : continentFilter,
        sortOrder,
        searchTerm,
      }),
    );
  }, [continentFilter, dispatch, fetchCityAmount, searchTerm, sortOrder]);

  return (
    <article className="flex flex-col w-full items-center min-h-screen">
      <section className="flex flex-col my-4 w-full items-center">
        <CityGridHeader
          setSortOrder={setSortOrder}
          sortOrder={sortOrder}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          toggleView={toggleView}
          setToggleView={setToggleView}
          setSearchTerm={setSearchTerm}
          applyFilter={applyFilter}
        />
      </section>
      <p className="mb-2"> Showing {cityAmount} results </p>

      {toggleView ? (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {cities.map((city) => (
            <CityCard city={city} key={city.name} />
          ))}
          {showSkeleton && loading && Array.from({ length: PAGE_SIZE }).map((_, i) => <CityCardSkeleton key={i} />)}
        </section>
      ) : (
        <section className="flex flex-col gap-4 z-20">
          {cities.map((city) => (
            <CityListItem city={city} key={city.name} />
          ))}
          {showSkeleton && loading && Array.from({ length: PAGE_SIZE }).map((_, i) => <CityListItemSkeleton key={i} />)}
        </section>
      )}
      {cities.length === 0 && !loading && (
        <span className="text-2xl mt-8">No cities found for the search "{searchTerm}"</span>
      )}
      {showSkeleton && loading && <BeatLoader color="#000000" className="my-4" />}
    </article>
  );
};

export { CityGrid };
