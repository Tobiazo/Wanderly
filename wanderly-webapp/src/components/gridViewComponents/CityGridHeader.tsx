import { useEffect } from 'react';
import { CityGridHeaderDesktop } from './CityGridHeaderDesktop';
import { CityGridHeaderMobile } from './CityGridHeaderMobile';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchContinents,
  selectAllContinents,
  selectContinentStatus,
} from '@/redux/features/continents/continentSlice';

interface CityGridHeaderProps {
  setSortOrder: (value: 'asc' | 'desc' | 'population-desc' | 'population-asc') => void;
  sortOrder: 'asc' | 'desc' | 'population-desc' | 'population-asc';
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  toggleView: boolean;
  setSearchTerm: (value: string) => void;
  applyFilter: () => void;
}
const CityGridHeader: React.FC<CityGridHeaderProps> = ({
  setSortOrder,
  sortOrder,
  setContinentFilter,
  continentFilter,
  setToggleView,
  toggleView,
  setSearchTerm,
  applyFilter,
}) => {
  const dispatch = useAppDispatch();
  const continentStatus = useAppSelector(selectContinentStatus);
  const continents = useAppSelector(selectAllContinents);

  useEffect(() => {
    if (continentStatus === 'idle') {
      dispatch(fetchContinents());
    }
  }, [dispatch, continentStatus]);

  return (
    <>
      <CityGridHeaderMobile
        setSortOrder={setSortOrder}
        sortOrder={sortOrder}
        setContinentFilter={setContinentFilter}
        continentFilter={continentFilter}
       
        setSearchTerm={setSearchTerm}
        applyFilter={applyFilter}
        continents={continents}
      />
      <CityGridHeaderDesktop
        setSortOrder={setSortOrder}
        sortOrder={sortOrder}
        setContinentFilter={setContinentFilter}
        continentFilter={continentFilter}
        setToggleView={setToggleView}
        toggleView={toggleView}
        setSearchTerm={setSearchTerm}
        applyFilter={applyFilter}
        continents={continents}
      />
    </>
  );
};

export { CityGridHeader };
