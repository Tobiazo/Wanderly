import { CityGridHeaderDesktop } from './CityGridHeaderDesktop';
import { CityGridHeaderMobile } from './CityGridHeaderMobile';
import windowResizeThreshold from '@/lib/windowResizeThreshold';

interface CityGridHeaderProps {
  handleSort: (value: string) => void;
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  populationRange: number[];
  setPopulationRange: (value: number[]) => void;
  toggleView: boolean;
  applyFilter: () => void;
}
const CityGridHeader: React.FC<CityGridHeaderProps> = ({
  handleSort,
  setContinentFilter,
  continentFilter,
  populationRange,
  setPopulationRange,
  setToggleView,
  toggleView,
  applyFilter,
}) => {
  const isMobileSize = windowResizeThreshold(1000);

  return (
    <>
      {isMobileSize ? (
        <CityGridHeaderMobile
          handleSort={handleSort}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          applyFilter={applyFilter}
        />
      ) : (
        <CityGridHeaderDesktop
          handleSort={handleSort}
          setContinentFilter={setContinentFilter}
          continentFilter={continentFilter}
          populationRange={populationRange}
          setPopulationRange={setPopulationRange}
          setToggleView={setToggleView}
          toggleView={toggleView}
          applyFilter={applyFilter}
        />
      )}
    </>
  );
};

export { CityGridHeader };
