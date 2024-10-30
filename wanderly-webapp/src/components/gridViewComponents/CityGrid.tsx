import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { getCities } from '../../dataAccess/getCities';
import { useEffect, useState } from 'react';
import { City } from '@/types/city';
import BeatLoader from "react-spinners/BeatLoader";

const CityGrid = () => {
  const [cities, setCities] = useState<City[]>([]);
  const [populationRange, setPopulationRange] = useState([0, 50000000]);
  const [continentFilter, setContinentFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('none');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(8);
  const [morePages, setMorePages] = useState(true);
  const [loading, setLoading] = useState(false);
  const [toggleView, setToggleView] = useState(true);

  function timeout(delay : number) {
    return new Promise((res) => setTimeout(res, delay));
  }

  const fetchCities = async (page = 1) => {
    if (!morePages && page !== 1) return;

    setLoading(true);
    if (page !== 1 && searchTerm === "") await timeout(1000); // Simulate loading time

    const skip = (page - 1) * pageSize;
    const query = `{cities(
      skip: ${skip},
      take: ${pageSize},
      continentId: "${continentFilter}",
      minInhabitants: ${populationRange[0]}, 
      maxInhabitants: ${populationRange[1]}, 
      orderBy: "${sortOrder || ''}", 
      searchTerm: "${searchTerm || ''}"
    ){
      name
      latitude
      longitude
      inhabitants
      description
      image
      country { name }
      continent { name }
    }}`;

    const fetchedCities = await getCities(query);

    if (page === 1) {
      setCities(fetchedCities);
    } else {
      setCities((prevCities) => [...prevCities, ...fetchedCities]);
    }

    setMorePages(fetchedCities.length === pageSize);
    setLoading(false);
  };

  const applyFilter = () => {
    setCities([]);
    setCurrentPage(1);
    setMorePages(true);
    fetchCities(1); // Fetch cities with updated filters
  };

  // Infinite scroll detector
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const currentHeight = document.documentElement.scrollTop + window.innerHeight;

      if (currentHeight >= scrollHeight - 10 && morePages && !loading) {
        setCurrentPage((prev) => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [morePages, loading]);

  // Fetch cities when currentPage changes
  useEffect(() => {
    fetchCities(currentPage);
  }, [currentPage]);

  // Apply filter when sortOrder, searchTerm, or populationRange changes
  useEffect(() => {
    applyFilter();
  }, [sortOrder, searchTerm]);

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
        <div className='my-4'>
          <BeatLoader color="#000000" />
        </div>
      )}
      {!morePages && !loading && cities.length > 0 && <div className="text-2xl mt-8">No more cities to show</div>}
    </div>
  );
};

export { CityGrid };

