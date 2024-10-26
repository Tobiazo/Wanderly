import { useEffect, useState } from 'react';
import { CityGridHeaderDesktop } from './CityGridHeaderDesktop';
import { CityGridHeaderMobile } from './CityGridHeaderMobile';
import windowResizeThreshold from '@/lib/windowResizeThreshold';
import { Continent } from '@/types/continent';
import { getContinents } from '@/dataAccess/getContinents';

interface CityGridHeaderProps {
  setSortOrder: (value: string) => void;
  sortOrder: string;
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  populationRange: number[];
  setPopulationRange: (value: number[]) => void;
  toggleView: boolean;
  setSearchTerm: (value: string) => void;
  applyFilter: () => void;
}
const CityGridHeader: React.FC<CityGridHeaderProps> = ({
  setSortOrder,
  sortOrder,
  setContinentFilter,
  continentFilter,
  populationRange,
  setPopulationRange,
  setToggleView,
  toggleView,
  setSearchTerm,
  applyFilter,
}) => {
  const isMobileSize = windowResizeThreshold(1000);
  const [continents, setContinents] = useState<Continent[]>([]);

  useEffect(() => {
    const query = `{
      continents {
        name
    }
  }
  `;
    getContinents(query).then((fetchedContinents) => {
      setContinents(fetchedContinents);
    });
    console.log('Continents:', continents);
  }, []);

  return (
    <>
      {isMobileSize ? (
        <CityGridHeaderMobile
          setSortOrder={setSortOrder}
          sortOrder={sortOrder}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          setSearchTerm={setSearchTerm}
          applyFilter={applyFilter}
          continents={continents}
        />
      ) : (
        <CityGridHeaderDesktop
          setSortOrder={setSortOrder}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          setToggleView={setToggleView}
          toggleView={toggleView}
          setSearchTerm={setSearchTerm}
          applyFilter={applyFilter}
          continents={continents}
        />
      )}
    </>
  );
};

export { CityGridHeader };
