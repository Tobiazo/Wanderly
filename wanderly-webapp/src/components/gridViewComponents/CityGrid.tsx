import { CityCard } from './CityCard';
import { CityListItem } from './CityListItem';
import { CityGridHeader } from './CityGridHeader';
import { getCities } from '../../dataAccess/getCities';
import { useEffect, useState} from 'react';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { City } from '@/types/city';


const CityGrid = () => {
  const [toggleView, setToggleView] = useState(true);
  const [cities, setCities] = useState<City[]>([]);
  const [populationRange, setPopulationRange] = useState([0, 50000000]);
  const [continentFilter, setContinentFilter] = useState('none');
  const [sortOrder, setSortOrder] = useState('none');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(8);
  const [morePages, setMorePages] = useState(true);

  const fetchCities = async () => {
    const skip = (currentPage - 1) * pageSize;
    const query = `{cities(
      skip: ${skip},
      take: ${pageSize},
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
          country{name}
          continent{name}}
      }`;
      const fetchedCities = await getCities(query);
      setMorePages(fetchedCities.length === pageSize);
      setCities(fetchedCities);
  }

  const applyFilter = () => {
    setCurrentPage(1);
    fetchCities();
  }

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1)}
    window.scrollTo(0, window.innerHeight);
  const handlePreviousPage = () => {
    setCurrentPage((prev) => prev - 1)};
    window.scrollTo(0, window.innerHeight);

    // Fetch cities on component mount
    useEffect(() => {
      fetchCities();
    }, [currentPage, sortOrder, searchTerm, populationRange, continentFilter]);

    const pagination = (
        <Pagination className='my-2'>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious onClick={handlePreviousPage} className={currentPage <= 1 ? "invisible" : ""}/>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink> {currentPage} </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext onClick={handleNextPage} className={!morePages ? "invisible" : ""} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
    )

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
      <div className='w-full'> 
        {pagination}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 w-full">
          {cities.map((city) => (
            <CityCard city={city} key={city.name} />
          ))}
        </div>
        </div>
      ) : (
        <div className="flex flex-col w-4/5">
          {cities.map((city) => (
            <CityListItem city={city} key={city.name} />
          ))}
          {pagination}
        </div>
      )}
      {cities.length === 0 && <div className="text-2xl mt-8">No cities found for the search "{searchTerm}" </div>}
      
    </div>
  );
};

export { CityGrid };
