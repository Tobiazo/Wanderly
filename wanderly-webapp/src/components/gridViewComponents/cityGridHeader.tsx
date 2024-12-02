import { useEffect } from 'react';
import { CityGridHeaderDesktop } from './cityGridHeaderDesktop';
import { CityGridHeaderMobile } from './cityGridHeaderMobile';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { Input } from '@/components/ui/input';
import {
  fetchContinents,
  selectAllContinents,
  selectContinentStatus,
} from '@/redux/features/continents/continentSlice';
import { useDebouncedCallback } from 'use-debounce';
import { Button } from '@/components/ui/button';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface CityGridHeaderProps {
  setSortOrder: (value: 'asc' | 'desc' | 'population-desc' | 'population-asc') => void;
  sortOrder: 'asc' | 'desc' | 'population-desc' | 'population-asc';
  setToggleView: (value: boolean) => void;
  setContinentFilter: (value: string) => void;
  continentFilter: string;
  toggleView: boolean;
  setSearchTerm: (value: string) => void;
  searchTerm: string;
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
  searchTerm,
  applyFilter,
}) => {
  const dispatch = useAppDispatch();
  const continentStatus = useAppSelector(selectContinentStatus);
  const continents = useAppSelector(selectAllContinents);

  const isMobile = useMediaQuery();

  useEffect(() => {
    if (continentStatus === 'idle') {
      dispatch(fetchContinents());
    }
  }, [dispatch, continentStatus]);

  const debounce = useDebouncedCallback((value: string) => {
    setSearchTerm(value);
    sessionStorage.setItem('searchTerm', value);
    applyFilter();
  }, 200);

  return (
    <section className="flex items-center gap-4 w-full z-20">
      <Input
        defaultValue={searchTerm}
        name="Search field"
        placeholder="Search"
        className="flex-grow"
        onChange={(e) => {
          debounce(e.target.value);
        }}
        data-cy="search-input"
      />
      <section className="flex gap-2 items-center">
        {isMobile ? (
          <CityGridHeaderMobile
            setSortOrder={setSortOrder}
            sortOrder={sortOrder}
            setContinentFilter={setContinentFilter}
            continentFilter={continentFilter}
            applyFilter={applyFilter}
            continents={continents}
          />
        ) : (
          <CityGridHeaderDesktop
            applyFilter={applyFilter}
            setSortOrder={setSortOrder}
            sortOrder={sortOrder}
            setContinentFilter={setContinentFilter}
            continentFilter={continentFilter}
            continents={continents}
          />
        )}
        <Button onClick={() => setToggleView(!toggleView)} data-testid="tw-button">
          Toggle View
        </Button>
      </section>
    </section>
  );
};

export { CityGridHeader };
