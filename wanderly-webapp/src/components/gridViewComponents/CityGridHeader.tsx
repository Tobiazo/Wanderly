import { useState } from 'react';
import { useAppDispatch } from '@/redux/hooks';
import { fetchCities } from '@/redux/features/city/citySlice';
import { CityGridHeaderDesktop } from './CityGridHeaderDesktop';
import { CityGridHeaderMobile } from './CityGridHeaderMobile';

interface CityGridHeaderProps {
  setToggleView: (value: boolean) => void;
  toggleView: boolean;
}
const CityGridHeader: React.FC<CityGridHeaderProps> = ({ setToggleView, toggleView }) => {
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [continent, setContinent] = useState<string | null>(null);
  const [populationRange, setPopulationRange] = useState([0, 50000000]);

  const applyFilter = () => {
    dispatch(
      fetchCities({
        minInhabitants: populationRange[0],
        maxInhabitants: populationRange[1],
        sortOrder,
        continent,
        searchTerm,
      }),
    );
  };

  return (
    <>
      <section className="block md:hidden">
        <CityGridHeaderMobile
          applyFilter={applyFilter}
          setContinentFilter={setContinent}
          continentFilter={continent}
          setPopulationRange={setPopulationRange}
          populationRange={populationRange}
          setSortOrder={setSortOrder}
          sortOrder={sortOrder}
          setSearchTerm={setSearchTerm}
        />
      </section>
      <section className="hidden md:block">
        <CityGridHeaderDesktop
          applyFilter={applyFilter}
          setSearchTerm={setSearchTerm}
          setPopulationRange={setPopulationRange}
          populationRange={populationRange}
          setSortOrder={setSortOrder}
          setContinentFilter={setContinent}
          continentFilter={continent}
          setToggleView={setToggleView}
          toggleView={toggleView}
        />
      </section>
    </>
  );
};

export { CityGridHeader };
